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

1. In Amazon SES, in Mumbai (`ap-south-1`), verify the domain `thegreengang.life` and the address `ab@vanaprastha.life`. New accounts can only email verified addresses, up to 200 a day. That is enough here, because every registration goes to that one address.
2. In IAM, create a user with no console access, attach `deploy/ses-policy.json` and create an access key. The policy only allows email from `hello@thegreengang.life`.
3. In Vercel, set the variables listed in `.env.example`, then redeploy. Mark the two AWS keys as sensitive. If they are missing, Vercel supplies placeholder keys that cannot send email.

Until this is set up, the form shows an error, keeps the visitor's answers and offers Copy responses.

## Hosting on Vercel

`vercel.json` runs the server code in Mumbai (`bom1`). Vercel detects everything else. From this folder:

```powershell
npx vercel login
npx vercel            # test address
npx vercel --prod     # the real site
```

To go back to an earlier version, use Instant Rollback in the Vercel dashboard. Logs are under the project's Logs tab.

**Domain.** In the project's Settings > Domains, add `thegreengang.life` and `www.thegreengang.life`, and set `www` to redirect to `thegreengang.life`. Add the DNS records Vercel shows at GoDaddy. Do not set the redirect the other way: page addresses, the sitemap and search settings all use the version without `www`.

## Before going live

1. Have `/privacy` and `/terms` checked by someone who knows Indian data protection law. They are drafts.
2. Keep the code in a private Git repository. `.github/` then runs the checks on every change and proposes dependency updates.
3. Run `curl -I https://thegreengang.life` and check that `content-security-policy` and `strict-transport-security` appear.
4. Send one real registration and confirm that it arrives.
5. Point an uptime monitor at `https://thegreengang.life/api/health`.
6. Submit `https://thegreengang.life/sitemap.xml` in Google Search Console.

Logs are single JSON lines. Search for `registration_failed`, `registration_not_configured` or `server_error`. They never contain what visitors typed.
