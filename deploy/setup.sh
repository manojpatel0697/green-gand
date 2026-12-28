#!/usr/bin/env bash
# Adds this website to the Lightsail server that already runs vanaprastha.life. Safe to run again.
# See "Put it on the Lightsail server" in README.md. It changes nothing that belongs to the other two websites.
set -euo pipefail

ROOT=/srv/greengang
[ "$(id -u)" = 0 ] || { echo "Please run this with sudo." >&2; exit 1; }
[ -f "$ROOT/repo/deploy/setup.sh" ] || { echo "Clone the repository to $ROOT/repo first, see README.md." >&2; exit 1; }
for tool in node npm caddy git curl; do
  command -v "$tool" > /dev/null || { echo "$tool is missing. Is this the server that runs vanaprastha.life?" >&2; exit 1; }
done
[ -f /etc/caddy/Caddyfile ] || { echo "/etc/caddy/Caddyfile is missing, so there is no website to share this server with." >&2; exit 1; }
if ! systemctl is-active --quiet greengang && curl -s -o /dev/null http://127.0.0.1:3002; then
  echo "Another program already uses port 3002." >&2; exit 1
fi

# One user runs the website, another builds it. Neither can log in.
for user in greengang greengang-build; do
  id "$user" > /dev/null 2>&1 || useradd --system --user-group --no-create-home --shell /usr/sbin/nologin "$user"
done
install -d -o greengang-build -g greengang-build "$ROOT/build-home"
install -d "$ROOT/releases"
chown -R greengang-build:greengang-build "$ROOT/repo"

[ -f /etc/greengang.env ] || install -m 600 "$ROOT/repo/.env.example" /etc/greengang.env
install -m 644 "$ROOT/repo/deploy/greengang.service" /etc/systemd/system/greengang.service
install -m 755 "$ROOT/repo/deploy/greengang.sh" /usr/local/bin/greengang

# Hasire Usiru sets up Caddy in the same way, so these files are the same whichever comes first.
# "vanaprastha update" rewrites /etc/caddy/Caddyfile each time, so nothing of ours may live there.
# Caddy starts from this file instead, which reads that one and then every file in /etc/caddy/sites.
install -d /etc/caddy/sites /etc/systemd/system/caddy.service.d
cat > /etc/caddy/all.caddyfile <<'CADDY'
import /etc/caddy/Caddyfile
import /etc/caddy/sites/*.caddy
CADDY
caddy validate --adapter caddyfile --config /etc/caddy/all.caddyfile > /dev/null 2>&1 ||
  { echo "Caddy does not accept the combined settings. Nothing was changed for the other websites." >&2; exit 1; }
cat > /etc/systemd/system/caddy.service.d/all-sites.conf <<'UNIT'
[Service]
ExecStart=
ExecStart=/usr/bin/caddy run --environ --adapter caddyfile --config /etc/caddy/all.caddyfile
ExecReload=
ExecReload=/usr/bin/caddy reload --adapter caddyfile --config /etc/caddy/all.caddyfile --force
UNIT
systemctl daemon-reload
systemctl enable --quiet greengang
systemctl reload caddy # keeps open connections, so visitors of the other websites notice nothing

cat <<'DONE'

The server is ready. Two steps are left:
  1. sudo nano /etc/greengang.env    fill in the settings, then save
  2. sudo greengang update           build the website and put it live
DONE
