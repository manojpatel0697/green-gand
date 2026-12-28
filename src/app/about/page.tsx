import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { StagePhoto } from "@/components/StagePhoto";
import { beliefs, pilotSteps, principles } from "@/lib/content";
import { objectives, people } from "@/lib/more-content";
import aboutWide from "@/images/about-wide.jpg";
import ambassador from "@/images/ambassador.jpg";
import campus from "@/images/campus.jpg";
import foodWaste from "@/images/food-waste.jpg";
import impact from "@/images/impact.jpg";

export const metadata: Metadata = {
  title: "About and pilot",
  description:
    "How The Green Gang began, what we stand for, and the first pilot proposed at Vidyaniketan School, Bengaluru.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <section className="stage">
        <StagePhoto src={aboutWide} alt="Students and their teacher walking along a green school path" />
        <div className="wrap stage__content">
          <div className="stage__copy">
            <h1>The birth of The&nbsp;Green&nbsp;Gang</h1>
            <p className="lead lead--strong">Change begins when people come together.</p>
            <p>
              Hasire Usiru is the environmental philosophy behind The Green
              Gang, a youth-led initiative by CURLY GURLY. It brings students,
              teachers, parents and school support staff together to protect the
              environment through small, consistent actions.
            </p>
            <blockquote>“Only when people come together can we bring about change.”</blockquote>
          </div>
          <div className="beliefs">
            {beliefs.map((b) => (
              <details key={b.title} className="card belief">
                <summary>
                  <h2>{b.title}</h2>
                  <span>{b.text}</span>
                </summary>
                <ul>
                  {b.more.map((m) => <li key={m}>{m}</li>)}
                </ul>
              </details>
            ))}
            <section id="pilot" className="card pilot" aria-labelledby="pilot-title">
              <p className="pilot__where">Where we begin</p>
              <h2 id="pilot-title">Vidyaniketan School (VNS), Bengaluru</h2>
              <p className="tag">Proposed · Subject to approval</p>
              <p>
                The first pilot is proposed under the mentorship of Mrs. Hansa
                Vithani, subject to the school’s approval and her agreement. AB,
                Youth Ambassador of Vanaprastha Eco Village, proposes to bring
                students, teachers, families and support staff together.
              </p>
            </section>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="photo photo--wide">
            <Image
              src={impact}
              alt="Two students holding a basket of vegetables from the school garden"
              fill
              sizes="(max-width: 800px) 92vw, 640px"
              style={{ objectPosition: "50% 25%" }}
            />
          </div>
          <div>
            <h2>What Hasire Usiru means</h2>
            <p className="lead">
              In Kannada, <span lang="kn">ಹಸಿರೇ ಉಸಿರು</span> says that green
              itself is breath.
            </p>
            <p>
              It is a simple truth. The air we breathe, the food we eat and the
              shade we rest in all come from living things. When they thrive, so
              do we.
            </p>
            <p>
              Hasire Usiru is the belief. The Green Gang is the young people who
              act on it. CURLY GURLY started both, so that caring for the
              environment could move out of the textbook and into everyday life.
            </p>
            <p>
              When enough people make that change together, it stops being a
              project and becomes a revolution.
            </p>
          </div>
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
            <h2>Meet AB, our Youth Ambassador</h2>
            <p className="lead">One team. One purpose. One Green Revolution.</p>
            <p>
              The Green Gang began with a student who believed that caring for the
              environment should be a way of life. AB is Youth Ambassador of
              Vanaprastha Eco Village, and wants to inspire young environmental
              leaders through practical action.
            </p>
            <p>
              AB will lead student engagement and learning, with teachers and other
              adults to guide the work. Local farmers and skilled professionals
              join as partners, so students learn from people who do this every
              day.
            </p>
            <Link href="/schools" className="text-link">Start a Green Gang at your school</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap beside">
          <h2 className="statement">What we believe</h2>
          <ul className="principles">
            {principles.map((x) => (
              <li key={x.title}>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--fresh">
        <div className="wrap">
          <div className="intro">
            <h2>Seven things we set out to do</h2>
            <p className="lead">Our objectives are practical, so that anyone can check whether we are meeting them.</p>
          </div>
          <ol className="numbered">
            {objectives.map((x) => (
              <li key={x.title}>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="intro">
            <h2>Who is involved</h2>
            <p className="lead">A youth-led movement still needs people who open doors, share knowledge and keep everyone safe.</p>
          </div>
          <ul className="principles">
            {people.map((x) => (
              <li key={x.title}>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap split split--steps">
          <div>
            <h2 className="statement">How the pilot would work</h2>
            <p className="lead">
              Seven steps, from weighing the first lunchbox leftovers to a food
              forest children can harvest for years.
            </p>
            <div className="photo photo--wide">
              <Image src={foodWaste} alt="Students weighing leftover food in the school canteen" fill sizes="(max-width: 800px) 92vw, 560px" />
            </div>
          </div>
          <ol className="steps">
            {pilotSteps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2 className="statement">One Nation. One Community. One Green Revolution.</h2>
            <p className="lead">
              From one school to an entire city, and from one city to a nation,
              we want to inspire a revolution built on participation,
              responsibility and measurable action.
            </p>
            <p>
              Change begins with a person. It grows when people come together.
              When it becomes something we all do without being asked, we call
              it a revolution.
            </p>
          </div>
          <div className="photo photo--wide">
            <Image src={campus} alt="Four students reading together under a mango tree" fill sizes="(max-width: 800px) 92vw, 640px" />
          </div>
        </div>
      </section>

      <Cta
        title="Be there from the beginning."
        text="Every movement has its first few members. Tell us what you care about, and help shape what comes next."
      />
    </>
  );
}
