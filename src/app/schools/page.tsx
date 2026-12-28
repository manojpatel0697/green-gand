import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { invitation, pilotDays, schoolRoles, toolkit } from "@/lib/more-content";
import { TEAM_EMAIL } from "@/lib/site";
import ambassador from "@/images/ambassador.jpg";
import hero from "@/images/hero.jpg";
import foodWaste from "@/images/food-waste.jpg";

export const metadata: Metadata = {
  title: "For schools",
  description:
    "Start a Green Gang at your school: a supervised 12 to 15 day food-waste pilot, clear roles, a simple toolkit and a school that stays in control.",
  alternates: { canonical: "/schools" },
};

export default function Schools() {
  return (
    <>
      <section className="section">
        <div className="wrap split">
          <div>
            <h1>Every school, a Green&nbsp;Gang</h1>
            <p className="lead lead--strong">Let us begin together, with one modest step.</p>
            <p>
              We invite your school to explore The Green Gang. Start with a
              supervised food-waste study of 12 to 15 school days, a student team
              and a teacher coordinator. Then we look at the results together and
              decide what suits your campus.
            </p>
            <p>Taking part is voluntary, and the school stays in control throughout.</p>
            <a className="button" href={`mailto:${TEAM_EMAIL}?subject=A%20Green%20Gang%20at%20our%20school`}>Email us about your school</a>
          </div>
          <div className="photo photo--wide">
            <Image src={hero} alt="Four students in Green Gang shirts planting a mango sapling" fill preload sizes="(max-width: 800px) 92vw, 640px" />
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap split split--steps">
          <div>
            <h2 className="statement">The first 12 to 15 school days</h2>
            <p className="lead">Measure first. Decisions about equipment come later, and follow the evidence.</p>
            <div className="photo photo--wide">
              <Image src={foodWaste} alt="Students weighing leftover food in the school canteen" fill sizes="(max-width: 800px) 92vw, 540px" />
            </div>
          </div>
          <div>
            <ol className="steps">
              {pilotDays.map((x) => (
                <li key={x.title}>
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </li>
              ))}
            </ol>
            <div className="safety">
              <h3>Safety is not negotiable</h3>
              <p>
                No child handles gas, digesters, presses, chemicals or
                unsupervised waste. Trained adults run every treatment system, and
                food waste stays away from classrooms and play areas.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="intro">
            <h2>Who does what</h2>
            <p className="lead">Children, teachers, support staff, parents and farmers are equally valued.</p>
          </div>
          <ul className="principles">
            {schoolRoles.map((x) => (
              <li key={x.title}>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--fresh">
        <div className="wrap split split--steps">
          <div>
            <h2>The toolkit for every chapter</h2>
            <p className="lead">
              Seven simple tools, so that what works in one school can work in the
              next.
            </p>
            <p>If schools cannot come to the farm, let us take the farm to the school.</p>
          </div>
          <ul className="ticks sheet">
            {toolkit.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="intro">
            <h2>An invitation to school leaders</h2>
            <p className="lead">Here is what we ask, what we bring and what we would measure together.</p>
          </div>
          <ul className="ways ways--three">
            {invitation.map((x) => (
              <li key={x.title}>
                <h3>{x.title}</h3>
                <ul className="ticks">
                  {x.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </li>
            ))}
          </ul>
          <Link href="/impact" className="text-link">See everything we plan to measure</Link>
        </div>
      </section>

      <section className="section section--tint">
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
            <h2 className="statement">Led by students, guided by adults.</h2>
            <p className="lead">
              AB, our Youth Ambassador, will lead student engagement and learning.
            </p>
            <p>
              Teachers and other adults guide the work, and local farmers and
              skilled professionals join as partners. The aim is a student team
              that can keep going year after year.
            </p>
            <Link href="/about" className="text-link">Meet AB</Link>
          </div>
        </div>
      </section>

      <Cta
        title="My school. My street. My planet."
        text="Environmental learning should travel from the classroom to the neighbourhood, the city and the nation. Help it take the first step."
      />
    </>
  );
}
