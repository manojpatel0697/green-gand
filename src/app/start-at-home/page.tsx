import type { Metadata } from "next";
import Image from "next/image";
import { Cta } from "@/components/Cta";
import { compostFixes, compostSteps, easyPlants, week } from "@/lib/more-content";
import compost from "@/images/compost.jpg";
import water from "@/images/water.jpg";

export const metadata: Metadata = {
  title: "Start at home",
  description:
    "A simple seven-day plan, a home composting guide and five easy plants to grow. No garden or experience needed.",
  alternates: { canonical: "/start-at-home" },
};

export default function StartAtHome() {
  return (
    <>
      <section className="section section--top section--tint">
        <div className="wrap split">
          <div>
            <h1 className="page-title">Start at home</h1>
            <p className="lead">
              You do not have to wait for a school project. A kitchen, a
              windowsill and one week are enough to begin.
            </p>
            <p>
              Everything here can be done with things most homes already have.
              Younger children should work with an adult, especially when
              cutting, lifting or handling compost.
            </p>
          </div>
          <div className="photo photo--wide">
            <Image src={water} alt="A student watering plants" fill preload sizes="(max-width: 800px) 92vw, 640px" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="intro">
            <h2>Seven days, seven small changes</h2>
            <p className="lead">Try one each day. Keep the ones that work for your family.</p>
          </div>
          <ol className="week">
            {week.map((d) => (
              <li key={d.day}>
                <b>{d.day}</b>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap split split--steps">
          <div>
            <h2 className="statement">Make compost from your kitchen scraps</h2>
            <p className="lead">
              Peels and leaves are not rubbish. Given air, moisture and time,
              they become food for plants.
            </p>
            <div className="photo photo--wide">
              <Image src={compost} alt="Two students holding mature compost" fill sizes="(max-width: 800px) 92vw, 640px" />
            </div>
            <h3 className="gap-top">Leave these out</h3>
            <p>
              Meat, fish, dairy, oily or cooked food, pet waste and anything
              plastic. They smell, attract pests or do not break down safely in
              a small bin.
            </p>
            <p className="small">Wash your hands with soap after handling compost or soil.</p>
          </div>
          <div>
            <ol className="steps">
              {compostSteps.map((x) => (
                <li key={x.title}>
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </li>
              ))}
            </ol>
            <h3 className="gap-top">If something goes wrong</h3>
            <dl className="fixes">
              {compostFixes.map((x) => (
                <div key={x.problem}>
                  <dt>{x.problem}</dt>
                  <dd>{x.fix}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="intro">
            <h2>Five easy plants for a sunny window</h2>
            <p>
              Harvest times are approximate. They change with the season, the
              seed and the amount of sun.
            </p>
          </div>
          <table className="records">
            <thead>
              <tr><th scope="col">Plant</th><th scope="col">How to start</th><th scope="col">First harvest</th></tr>
            </thead>
            <tbody>
              {easyPlants.map((x) => (
                <tr key={x.name}><th scope="row">{x.name}</th><td data-label="How to start">{x.sow}</td><td data-label="First harvest">{x.ready}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Cta
        title="Tell us how your week went."
        text="Join the Green Gang and share your first result, whether it worked or not."
      />
    </>
  );
}
