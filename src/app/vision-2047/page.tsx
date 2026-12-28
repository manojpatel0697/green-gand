import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { StagePhoto } from "@/components/StagePhoto";
import { horizons, plan, treeCare } from "@/lib/content";
import { pilotYear, trees } from "@/lib/more-content";
import ambassador from "@/images/ambassador.jpg";
import campus from "@/images/campus.jpg";
import vision from "@/images/vision.jpg";
import visionWide from "@/images/vision-wide.jpg";

export const metadata: Metadata = {
  title: "Vision 2047",
  description:
    "Three trees for every Indian by 2047, starting with 50–100 established nursery trees proposed for Bengaluru school campuses.",
  alternates: { canonical: "/vision-2047" },
};

export default function Vision() {
  return (
    <>
      <section className="stage stage--photo-after stage--below">
        <div className="wrap stage__content">
          <div className="stage__copy">
            <h1 className="page-title one-line">Start small. Measure. Replicate.</h1>
            <p className="vision__sub">Three trees for every Indian.</p>
            <p className="big-number">50–100</p>
            <p>
              As a first step, CURLY GURLY proposes planting 50–100 established
              nursery trees in Bengaluru school campuses, funded from AB’s
              income as Vanaprastha Youth Ambassador. The first pilot is
              proposed at VNS, subject to school approval.
            </p>
            <p className="motto">Plant with purpose. Nurture every tree.</p>
          </div>
          <StagePhoto wide={visionWide} phone={vision} phoneFocus="50% 20%" alt="Students and a gardener planting a young tree on campus" />
          <ol className="plan" aria-label="Our plan">
            {plan.map((p) => (
              <li key={p.title}>
                <div>
                  <h2>{p.title}</h2>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="intro">
            <h2>From one school to a nation</h2>
            <p className="lead">
              Big goals are reached in stages. Each one has to earn the next.
            </p>
          </div>
          <ol className="horizons">
            {horizons.map((x) => (
              <li key={x.year}>
                <b>{x.year}</b>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--dark">
        <div className="wrap split">
          <div className="photo photo--portrait">
            <Image
              src={ambassador}
              alt="AB, Youth Ambassador, in a green Hasire Usiru T-shirt on a garden path"
              fill
              sizes="(max-width: 800px) 92vw, 480px"
              style={{ objectPosition: "50% 0%" }}
            />
          </div>
          <div>
            <h2 className="statement">A personal commitment.</h2>
            <p className="lead">
              AB proposes to fund the first 50–100 trees from the income AB earns
              as Vanaprastha Youth Ambassador.
            </p>
            <p>
              It is one student’s first step towards three trees for every
              Indian, and an invitation for others to take theirs.
            </p>
            <Link href="/join" className="text-link">Join The Green Gang</Link>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap split split--steps">
          <div>
            <h2 className="statement">A tree counts when it survives.</h2>
            <p className="lead">
              Planting takes a morning. Caring for a tree takes years, and that
              is the part we want to be known for.
            </p>
            <p>
              Where appropriate, we would plant trees that already stand 6–7
              feet tall. Timber trees go along suitable compound boundaries.
              Fruit-bearing trees go in available open spaces, where children
              can watch them flower and share the harvest.
            </p>
            <p>
              Why three? Think of one tree for food, one for shade and one for
              someone you will never meet.
            </p>
            <div className="photo photo--wide">
              <Image
                src={campus}
                alt="Four students reading together under a mango tree"
                fill
                sizes="(max-width: 800px) 92vw, 640px"
              />
            </div>
          </div>
          <div>
            <h2>How to care for a young tree</h2>
            <ol className="steps">
              {treeCare.map((x) => (
                <li key={x.title}>
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </li>
              ))}
            </ol>
            <Link href="/impact" className="text-link">See what we will measure</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="intro">
            <h2>Which three will you plant?</h2>
            <p className="lead">The right tree depends on your soil, your space and who will look after it. These six are a good place to start in and around Bengaluru.</p>
          </div>
          <ul className="trees">
            {trees.map((x) => (
              <li key={x.name}>
                <h3>{x.name} <span lang="kn-Latn">{x.local}</span></h3>
                <p>{x.why}.</p>
                <p className="small">Best for: {x.place.toLowerCase()}</p>
              </li>
            ))}
          </ul>
          <p className="small gap-top">
            Keep all large trees well away from buildings, walls and overhead
            wires. Ask a local nursery or forester before planting.
          </p>
        </div>
      </section>

      <section className="section section--dark">
        <div className="wrap split split--steps">
          <div>
            <h2 className="statement">What the first year could look like</h2>
            <p className="lead">
              The pilot would move at the pace of the school calendar. Nothing
              starts until the school has said yes.
            </p>
            <p>
              Each stage ends with a simple question: is it safe, is it working
              and can the students run it themselves? If the answer is no, we
              pause and put it right.
            </p>
          </div>
          <ol className="steps">
            {pilotYear.map((x) => (
              <li key={x.title}>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Cta
        title="Plant your first of three."
        text="Join the Green Gang and help turn one sapling into a promise kept."
      />
    </>
  );
}
