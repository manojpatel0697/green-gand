# The Green Gang

Next.js (App Router) website for The Green Gang, an initiative by Curly Gurly.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm test         # after a build: checks pages, links, headers and form rules
```

- Page copy lists: `src/lib/content.ts`. Contact email, navigation and site URL: `src/lib/site.ts`.
- Photos: `src/images`. Films and posters: `public/films`.
- Set `NEXT_PUBLIC_SITE_URL` if the site is not served from `https://thegreengang.life`.
- Colours: the tokens at the top of `src/app/globals.css`. Gold is for shapes, or text on emerald. It is too pale for text on light backgrounds.

## Registration form (Amazon SES)

The form is sent by `src/app/join/actions.ts`. Each registration is emailed to the team; the site stores nothing.

1. In Amazon SES, in Mumbai (`ap-south-1`), create an identity for the domain `thegreengang.life` and add the DKIM records it shows to the DNS. Add a TXT record named `_dmarc` with the value `v=DMARC1; p=none;`. `ab@vanaprastha.life` is already covered if `vanaprastha.life` is verified in the same account.
2. In IAM, create a user without console access, for example `greengang-email`. Give it `deploy/ses-policy.json` as an inline policy, which only allows email from `hello@thegreengang.life`, and create an access key. Keep the key out of emails, chats and this repository.
3. Put the key in `/etc/greengang.env` on the server (see below).

Until this is set up, the form shows an error, keeps the visitor's answers and offers Copy responses.

## Put it on the Lightsail server

The site shares one Amazon Lightsail server with vanaprastha.life and hasireusiru.life. All three use Caddy, which handles HTTPS, and are otherwise separate: each has its own user, folder, settings and port (3000 Vanaprastha, 3001 Hasire Usiru, 3002 this one).

Do these steps once.

1. **Take a snapshot of the server** in Lightsail, so you can go back if anything goes wrong. With three sites, choose a plan with at least 2 GB of memory.
2. **Email.** Do the SES and IAM steps above.
3. **Domain.** Point two A records at the static IP address of the server: `thegreengang.life` and `www.thegreengang.life`. Remove any parking records.
4. **Server key.** If the repository is private, the server reads it with its own read-only key. Open the Lightsail browser terminal:

```
sudo useradd --system --user-group --no-create-home --shell /usr/sbin/nologin greengang-build
sudo install -d -m 700 -o greengang-build -g greengang-build /srv/greengang/build-home/.ssh
sudo runuser -u greengang-build -- ssh-keygen -t ed25519 -N "" -C greengang-lightsail -f /srv/greengang/build-home/.ssh/deploy_key
ssh-keyscan -t ed25519 github.com | sudo runuser -u greengang-build -- tee /srv/greengang/build-home/.ssh/known_hosts
sudo ssh-keygen -lf /srv/greengang/build-home/.ssh/known_hosts
sudo cat /srv/greengang/build-home/.ssh/deploy_key.pub
```

The fingerprint must be `SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU`, as GitHub publishes it. On GitHub, under this repository's Settings > Deploy keys, add the last line it printed, without write access.

5. **Website.** Then:

```
KEY="ssh -i /srv/greengang/build-home/.ssh/deploy_key -o IdentitiesOnly=yes -o UserKnownHostsFile=/srv/greengang/build-home/.ssh/known_hosts"
sudo git clone -c core.sshCommand="$KEY" git@github.com:vanaprasthalife-droid/greengang.git /srv/greengang/repo
sudo bash /srv/greengang/repo/deploy/setup.sh
sudo nano /etc/greengang.env
sudo greengang update
```

6. **Check.** Open all three websites, then send one real registration and see that it arrives.

## Look after it

| Command on the server | What it does |
| --- | --- |
| `sudo greengang update` | Puts the latest `main` branch live. If the new version does not start, the earlier one returns. |
| `sudo greengang rollback` | Goes back to the version before this one. |
| `sudo greengang logs` | Shows the last seven days. |

- **Pushing to GitHub does not change the server.** Run the update command when you want the change live. Update one website at a time.
- After changing a setting, run `sudo systemctl restart greengang`.
- To take it off the server: `sudo systemctl disable --now greengang`, delete `/etc/caddy/sites/greengang.caddy`, then `sudo systemctl reload caddy`. The other websites are not affected.

## Before going live

1. Have `/privacy` and `/terms` checked by someone who knows Indian data protection law. They are drafts.
2. Keep the code in a private Git repository. `.github/` then runs the checks on every change and proposes dependency updates.
3. Run `curl -I https://thegreengang.life` and check that `content-security-policy` and `strict-transport-security` appear.
4. Send one real registration and confirm that it arrives.
5. Point an uptime monitor at `https://thegreengang.life/api/health`.
6. Submit `https://thegreengang.life/sitemap.xml` in Google Search Console.

Logs are single JSON lines. Search for `registration_failed`, `registration_not_configured` or `server_error`. They never contain what visitors typed.
