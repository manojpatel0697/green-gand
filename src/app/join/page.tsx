import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RegistrationForm } from "@/components/RegistrationForm";
import { faqs, nextSteps } from "@/lib/content";
import { moreFaqs, pledge, ways } from "@/lib/more-content";
import join from "@/images/join-wide.jpg";

export const metadata: Metadata = {
  title: "Become a Green Warrior",
  description:
    "Join the Green Gang. Students, teachers, parents and school staff all have a part to play.",
  alternates: { canonical: "/join" },
};

export default function Join() {
  return (
    <>
      <section className="join">
        <div className="join__photo">
          <Image
            src={join}
            alt="Four students holding potted saplings, with parents and a farmer behind them"
            fill
            sizes="(max-width: 1100px) 1px, 100vw"
            style={{ objectPosition: "0% 40%" }}
          />
        </div>
        <div className="wrap">
          <div className="join__card">
            <h1>Become a Green Warrior</h1>
            <p>
              Take the first step towards a greener tomorrow. Tell us a little
              about yourself and the change you want to create.
            </p>
            <RegistrationForm />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="intro">
            <h2>How much time do you have?</h2>
            <p className="lead">There is something useful to do whether you have ten minutes or a whole year.</p>
          </div>
          <ul className="ways">
            {ways.map((x) => (
              <li key={x.time}>
                <h3>{x.time}</h3>
                <ul className="ticks">
                  {x.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </li>
            ))}
          </ul>
          <Link href="/start-at-home" className="text-link">Follow the seven-day home guide</Link>
        </div>
      </section>

      <section className="section section--fresh">
        <div className="wrap split split--steps">
          <div>
            <h2 className="statement">The Green Warrior’s promise</h2>
            <p className="lead">
              Read it aloud with your class or your family. Then choose the line
              you find hardest, and start there.
            </p>
          </div>
          <ol className="pledge">
            {pledge.map((x) => <li key={x}>{x}</li>)}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap split split--steps">
          <div>
            <h2>What happens next</h2>
            <ol className="steps">
              {nextSteps.map((x) => (
                <li key={x.title}>
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2>Questions people ask</h2>
            <div className="faq">
              {[...faqs, ...moreFaqs].map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
