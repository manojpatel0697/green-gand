import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { StagePhoto } from "@/components/StagePhoto";
import { metrics } from "@/lib/content";
import { promises, sums } from "@/lib/more-content";
import { Cta } from "@/components/Cta";
import foodWaste from "@/images/food-waste.jpg";
import impact from "@/images/impact.jpg";
import impactWide from "@/images/impact-wide.jpg";

export const metadata: Metadata = {
  title: "Impact",
  description:
    "Eight things the Green Gang pilot will measure, from food waste and water to tree survival and carbon footprint.",
  alternates: { canonical: "/impact" },
};

export default function Impact() {
  return (
    <>
    <section className="stage stage--photo-after">
      <div className="wrap stage__content impact">
        <div className="stage__copy">
          <h1 className="page-title one-line">Measure what matters.</h1>
          <p className="lead">
            Real progress means measurable action. The pilot records results
            before any targets are set.
          </p>
        </div>
        <StagePhoto wide={impactWide} phone={impact} phoneFocus="50% 15%" alt="Two students holding a basket of vegetables from the school garden" />
        <ul className="metrics" aria-label="What we will measure">
          {metrics.map((m) => (
            <li key={m.title} className="card">
              <span className="long">{m.title}</span>
              <span className="short">{m.short}</span>
            </li>
          ))}
        </ul>
        <div className="card impact__join">
          <h2>Join the Green Gang.</h2>
          <p>
            Students, teachers, parents and school staff all have a part to
            play. Care for a tree, grow food or save one resource at a time.
          </p>
          <Link href="/join" className="button">Become a Green Warrior</Link>
        </div>
        <p className="impact__motto">One school. One city. One nation.</p>
      </div>
    </section>

    <section className="section">
      <div className="wrap split">
        <div>
          <h2>Why we measure first</h2>
          <p className="lead">
            It is easy to promise a greener school. It is harder, and far more
            useful, to show one.
          </p>
          <p>
            Before the pilot changes anything, it would record how things stand:
            how much food is thrown away, how much water and power are used, and
            how many trees are alive and well. That starting point is called a
            baseline.
          </p>
          <p>
            Every later result is compared with it. If an idea works, the
            numbers will show it and other schools can copy it. If it does not,
            that is worth sharing too.
          </p>
        </div>
        <div className="photo photo--wide">
          <Image
            src={foodWaste}
            alt="Students weighing and recording leftover food"
            fill
            sizes="(max-width: 800px) 92vw, 760px"
          />
        </div>
      </div>
    </section>

    <section className="section section--tint">
      <div className="wrap">
        <div className="intro">
          <h2>How each result would be recorded</h2>
          <p>
            Students keep the records and adults check them. This is the
            proposed method, to be agreed with the pilot school.
          </p>
        </div>
        <table className="records">
          <thead>
            <tr>
              <th scope="col">What we measure</th>
              <th scope="col">How</th>
              <th scope="col">How often</th>
            </tr>
          </thead>
          <tbody>
            {metrics.map((m) => (
              <tr key={m.title}>
                <th scope="row">{m.title}</th>
                <td data-label="How">{m.how}</td>
                <td data-label="How often">{m.often}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

      <section className="section section--dark">
        <div className="wrap">
          <div className="intro">
            <h2>Small numbers add up</h2>
            <p className="lead">Here is a sum any class can do. It is an example, not a result.</p>
          </div>
          <ol className="sums">
            {sums.map((x) => (
              <li key={x.figure}>
                <b>{x.figure}</b>
                <p>{x.text}</p>
              </li>
            ))}
          </ol>
          <p className="gap-top">
            Try it with your own class. Weigh one day’s leftovers, multiply by
            the school days in your year, and see what you find.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="intro">
            <h2>What you can hold us to</h2>
            <p className="lead">Trust is easier to keep than to win back. These are our rules for sharing results.</p>
          </div>
          <div className="pair">
            <div>
              <h3>We will</h3>
              <ul className="ticks">{promises.will.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div>
              <h3>We will not</h3>
              <ul className="ticks ticks--no">{promises.wont.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <Cta
        title="Be part of the first set of numbers."
        text="Every result will begin with someone who cared enough to measure it."
      />
    </>
  );
}
