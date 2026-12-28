#!/usr/bin/env bash
# Looks after the website on its server. deploy/setup.sh installs it as the command "greengang".
#   sudo greengang update     fetch the latest version, build it and put it live
#   sudo greengang rollback   go back to the version before this one
#   sudo greengang logs       show what the website has reported lately
set -euo pipefail

ROOT=/srv/greengang
SETTINGS=/etc/greengang.env
DOMAIN=thegreengang.life
SITE_FILE=/etc/caddy/sites/greengang.caddy

[ "$(id -u)" = 0 ] || { echo "Please run this with sudo." >&2; exit 1; }

setting() { sed -n "s/^$1=//p" "$SETTINGS" | tail -n 1 | tr -d "\"' \r"; }

lock() {
  exec 9> /run/greengang-update.lock
  flock -n 9 || { echo "Another update is already running." >&2; exit 1; }
}

# The build runs as its own user, which cannot read the settings. It gives way to the live websites,
# and if memory runs out the system stops the build, not them.
as_builder() {
  systemd-run --quiet --wait --pipe --collect --uid=greengang-build --gid=greengang-build \
    --working-directory="$ROOT/repo" --setenv=HOME="$ROOT/build-home" --setenv=NEXT_TELEMETRY_DISABLED=1 \
    -p Nice=15 -p IOSchedulingClass=idle -p OOMScoreAdjust=900 "$@"
}

# Waits until the version in this release is the one that answers.
healthy() {
  local version; version=$(sed -n 's/^APP_VERSION=//p' "$1/release.env")
  for _ in $(seq 30); do
    if curl -fs -m 5 http://127.0.0.1:3002/api/health | grep -q "\"$version\"" &&
      curl -fs -m 10 -o /dev/null http://127.0.0.1:3002/; then return 0; fi
    sleep 1
  done
  return 1
}

switch_to() {
  ln -sfn "$1" "$ROOT/current.new"
  mv -T "$ROOT/current.new" "$ROOT/current"
  systemctl restart greengang
}

write_site_file() {
  local before=""
  [ -f "$SITE_FILE" ] && before=$(cat "$SITE_FILE")
  sed "s/__SITE__/$DOMAIN/g" "$ROOT/repo/deploy/greengang.caddy" > "$SITE_FILE"
  printf '\nwww.%s {\n\tredir https://%s{uri} permanent\n}\n' "$DOMAIN" "$DOMAIN" >> "$SITE_FILE"
  if ! caddy validate --adapter caddyfile --config /etc/caddy/all.caddyfile > /dev/null 2>&1; then
    if [ -n "$before" ]; then printf '%s\n' "$before" > "$SITE_FILE"; else rm -f "$SITE_FILE"; fi
    echo "Caddy does not accept the new web address settings. The earlier ones stay in use." >&2; exit 1
  fi
  systemctl reload caddy
}

update() {
  lock
  # A full disk would stop the other websites too.
  if [ "$(df --output=avail -k "$ROOT" | tail -n 1)" -lt 3000000 ]; then
    echo "Less than 3 GB of disk is free. Free some space, then try again." >&2; exit 1
  fi

  as_builder git fetch --quiet --prune
  as_builder git reset --quiet --hard '@{upstream}'
  as_builder npm ci --no-audit --no-fund
  as_builder npm run build

  local release previous
  release="$ROOT/releases/$(date +%Y%m%d-%H%M%S)"
  previous=$(readlink "$ROOT/current" || true)
  cp -r "$ROOT/repo/.next/standalone" "$release"
  rm -rf "$release/.next/cache"
  ln -s /var/cache/greengang "$release/.next/cache" # resized pictures, the only thing the website writes
  echo "APP_VERSION=$(as_builder git rev-parse --short=12 HEAD)" > "$release/release.env"
  chown -R -h root:root "$release"
  install -m 644 "$ROOT/repo/deploy/greengang.service" /etc/systemd/system/greengang.service
  systemctl daemon-reload

  switch_to "$release"
  if ! healthy "$release"; then
    echo "The new version did not start. See: sudo greengang logs" >&2
    if [ -n "$previous" ]; then switch_to "$previous"; echo "The earlier version is live again." >&2; fi
    rm -rf "$release"
    exit 1
  fi
  write_site_file

  # Keep this version and the two before it.
  find "$ROOT/releases" -mindepth 1 -maxdepth 1 -type d | sort -r | tail -n +4 | xargs -r rm -rf
  if [ -z "$(setting AWS_ACCESS_KEY_ID)" ]; then echo "Note: AWS_ACCESS_KEY_ID is empty, so the form cannot send email yet."; fi
  echo "Live: $(as_builder git log -1 --format='%h %s')"
  install -m 755 "$ROOT/repo/deploy/greengang.sh" /usr/local/bin/greengang.new
  mv /usr/local/bin/greengang.new /usr/local/bin/greengang
}

rollback() {
  lock
  local current previous
  current=$(readlink "$ROOT/current")
  previous=$(find "$ROOT/releases" -mindepth 1 -maxdepth 1 -type d | sort | awk -v c="$current" '$0 < c' | tail -n 1)
  [ -n "$previous" ] || { echo "There is no earlier version to go back to." >&2; exit 1; }
  switch_to "$previous"
  healthy "$previous" || { switch_to "$current"; echo "The earlier version did not start, so nothing changed." >&2; exit 1; }
  echo "Back on the version from $(basename "$previous"). The next update moves forward again."
}

case "${1:-}" in
  update) update ;;
  rollback) rollback ;;
  logs) journalctl -u greengang --since '7 days ago' --no-pager ;;
  *) sed -n '2,5s/^# \{0,1\}//p' "$0"; exit 1 ;;
esac
