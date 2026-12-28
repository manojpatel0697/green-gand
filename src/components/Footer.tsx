import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import logo from "@/images/logo.png";
import { nav, TEAM_EMAIL } from "@/lib/site";

// Refreshed daily, so the year changes by itself.
async function getYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getYear();
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <Image className="footer__logo" src={logo} alt="The Green Gang tree logo" sizes="120px" />
        <div>
          <p className="footer__motto"><span>One school.</span> <span>One city.</span> <span>One nation.</span></p>
          <p className="footer__note">
            Proposed programme, subject to school approval and technical
            feasibility. Apart from the portrait of AB, which also appears in one film, the
            pictures are illustrations made with AI. They and the films show the
            proposed concept, not existing installations, other real students or
            school endorsement.
          </p>
        </div>
        <nav className="footer__nav" aria-label="Footer">
          {nav.map((i) => (
            <Link key={i.href} href={i.href}>{i.label}</Link>
          ))}
          <Link href="/impact">Impact</Link>
          <Link href="/schools">For schools</Link>
          <Link href="/start-at-home">Start at home</Link>
          <Link href="/join">Join us</Link>
        </nav>
        <div className="footer__by">
          <span>An initiative by</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/curly-gurly.svg" alt="Curly Gurly" width={170} height={59} />
          <span>
            <span lang="kn">ಹಸಿರೇ ಉಸಿರು</span> | Hasire Usiru
          </span>
        </div>
      </div>
      <div className="wrap footer__legal">
        <span>© {year} The Green Gang, an initiative by CURLY GURLY</span>
        <a href={`mailto:${TEAM_EMAIL}`}>{TEAM_EMAIL}</a>
        <Link href="/privacy">Privacy and cookies</Link>
        <Link href="/terms">Terms of use</Link>
      </div>
    </footer>
  );
}
