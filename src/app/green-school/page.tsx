import type { Metadata } from "next";
import Image from "next/image";
import { Cta } from "@/components/Cta";
import { FeatureGrid } from "@/components/FeatureGrid";
import { Film } from "@/components/Film";
import { campusIdeas, films, loop, safety, schoolDay } from "@/lib/content";
import { seasons, sizes, subjects } from "@/lib/more-content";
import garden from "@/images/garden-wide.jpg";
import laboratory from "@/images/laboratory.jpg";

export const metadata: Metadata = {
  title: "Green School 2030",
  description:
    "A circular, zero-discharge school: solar GrowBoxes, hydroponic balconies, biogas, compost, clean energy and water reuse.",
  alternates: { canonical: "/green-school" },
};

export default function GreenSchool() {
  return (
    <>
      <section className="section section--top section--tint school">
        <div className="school__photo">
          <Image src={garden} alt="" fill sizes="(max-width: 800px) 1px, 100vw" />
        </div>
        <div className="wrap">
          <h1 className="page-title">Green School 2030</h1>
          <p className="lead lead--wide">
            A school that gives back. Our aim is a circular, zero-discharge
            school, moving towards net zero by 2030, subject to feasibility and
            checks.
          </p>
          <FeatureGrid />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="photo photo--wide">
            <Image
              src={laboratory}
              alt="A teacher and students studying lettuce in a school greenhouse"
              fill
              sizes="(max-width: 800px) 92vw, 760px"
            />
          </div>
          <div>
            <h2>The whole school becomes a living agricultural laboratory</h2>
            <ul className="ticks">
              {campusIdeas.map((c) => <li key={c}>{c}</li>)}
            </ul>
            <p className="small">
              Starting with the proposed pilot at Vidyaniketan School (VNS),
              subject to school approval.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <div className="intro">
            <h2>Nothing leaves without being useful</h2>
            <p className="lead">
              In many schools, leftovers go into a bin and disappear. In a Green
              School, they would help to grow the next meal.
            </p>
          </div>
          <ol className="loop">
            {loop.map((x) => (
              <li key={x.title}>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap split split--steps">
          <div>
            <h2>A day in the Green School</h2>
            <p>
              Caring for the campus would not be an extra subject. It would run
              quietly through an ordinary school day.
            </p>
            <div className="safety">
              <h3>Safety comes first</h3>
              <ul className="ticks">
                {safety.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </div>
          </div>
          <ul className="day">
            {schoolDay.map((x) => (
              <li key={x.time}>
                <strong>{x.time}</strong>
                <span>{x.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <div className="intro">
            <h2>Every subject has a place in the garden</h2>
            <p className="lead">The Green School would not compete with the syllabus. It would bring it to life.</p>
          </div>
          <ul className="roles">
            {subjects.map((x) => (
              <li key={x.title}>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="intro">
            <h2>What could grow through the year</h2>
            <p className="lead">Bengaluru’s mild weather gives a school garden something to do in every season.</p>
          </div>
          <table className="records">
            <thead>
              <tr><th scope="col">Season</th><th scope="col">When</th><th scope="col">What to try</th><th scope="col">What it teaches</th></tr>
            </thead>
            <tbody>
              {seasons.map((x) => (
                <tr key={x.season}>
                  <th scope="row">{x.season}</th>
                  <td data-label="When">{x.months}</td>
                  <td data-label="What to try">{x.crops}</td>
                  <td data-label="What it teaches">{x.lesson}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="small gap-top">
            A general guide. Local farmers and the weather each year should
            decide what is planted and when.
          </p>
        </div>
      </section>

      <section className="section section--fresh">
        <div className="wrap">
          <div className="intro">
            <h2>Three ways to begin</h2>
            <p className="lead">No school has to do everything at once. Start at the size that fits, and move up when you are ready.</p>
          </div>
          <ol className="sizes">
            {sizes.map((x) => (
              <li key={x.title}>
                <h3>{x.title}</h3>
                <p>{x.need}</p>
                <ul className="ticks">
                  {x.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>See the idea in motion</h2>
          <div className="films">
            {films.map((f) => <Film key={f.file} {...f} />)}
          </div>
        </div>
      </section>

      <Cta
        title="Could your school be next?"
        text="Tell us where you study, teach or work. One corner, one wall or one roof is enough to begin."
      />
    </>
  );
}
