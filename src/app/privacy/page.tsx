import type { Metadata } from "next";
import { TEAM_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy and cookies",
  description:
    "What The Green Gang collects when you register, why, who sees it, how children are protected, and how to have your details deleted.",
  alternates: { canonical: "/privacy" },
};

const Mail = ({ subject }: { subject: string }) => (
  <a href={`mailto:${TEAM_EMAIL}?subject=${encodeURIComponent(subject)}`}>{TEAM_EMAIL}</a>
);

export default function Privacy() {
  return (
    <section className="section section--top">
      <article className="wrap legal">
        <h1 className="page-title">Privacy and cookies</h1>
        <p className="small">Last updated: 28 December 2026</p>
        <p className="lead">
          We ask for as little as we can, use it only to answer you, and delete
          it when you ask.
        </p>

        <h2>Who is responsible</h2>
        <p>
          The Green Gang, an initiative by CURLY GURLY, decides how your details
          are used. Write to <Mail subject="Privacy question" />.
        </p>

        <h2>What we collect, and why</h2>
        <p>We receive your details only when you send the registration form or email us.</p>
        <ul>
          <li><strong>Name, city and, if you give it, school:</strong> to know who is joining and from where.</li>
          <li><strong>Age and, if you give it, date of birth:</strong> to know when a parent or guardian must be involved.</li>
          <li><strong>Parent or guardian name:</strong> for applicants under 18.</li>
          <li><strong>An adult’s email address:</strong> to reply to you.</li>
          <li><strong>Your answers to three questions:</strong> to understand how you would like to take part.</li>
        </ul>
        <p>
          We use these details only for registration and follow-up. We do not
          sell them, use them for advertising or build profiles of you.
        </p>

        <h2>Children</h2>
        <p>
          A parent or guardian must fill in the form for anyone under 18 and
          give consent. We reply only to the adult’s email address. We do not
          track children or show them advertising. If you believe a child has
          sent us details without permission, tell us and we will delete them.
        </p>

        <h2>Who handles your details</h2>
        <p>
          The form is sent by email through Amazon Web Services to the Green
          Gang team. This website does not keep a copy. The company that hosts
          the site may keep short technical records, such as IP addresses and
          times of visits, for security. We also count recent submissions by IP
          address for a few minutes to stop spam.
        </p>

        <h2>How long we keep them</h2>
        <p>
          We keep your registration while you are taking part or waiting to hear
          from us. We delete it when it is no longer needed, or when you withdraw
          your consent, unless the law requires us to keep it.
        </p>

        <h2 id="your-rights">Your rights</h2>
        <p>
          You can ask to see, correct or delete your details, withdraw your
          consent, or name someone to act for you. A parent or guardian can do
          this for a child. Email <Mail subject="Delete or change my details" />{" "}
          from the address you registered with, and say what you would like.
        </p>
        <p>
          Withdrawing your consent is as simple as registering. It does not affect anything
          we did before you asked.
        </p>

        <h2 id="grievance">Complaints</h2>
        <p>
          Write to <Mail subject="Privacy complaint" /> with the subject
          “Privacy complaint”. If you are not satisfied with our answer, you may
          complain to the Data Protection Board of India under the Digital
          Personal Data Protection Act, 2023.
        </p>

        <h2 id="cookies">Cookies</h2>
        <p>
          This website does not set cookies, use analytics or load anything from
          social networks or advertisers. That is why you do not see a cookie
          banner. If this changes, we will update this page and ask for your
          permission first.
        </p>

        <h2>Changes</h2>
        <p>
          If we change how we use personal details, we will update this page and
          the date at the top.
        </p>
      </article>
    </section>
  );
}
