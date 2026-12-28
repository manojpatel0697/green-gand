import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Roadmap } from "@/components/Roadmap";
import { StagePhoto } from "@/components/StagePhoto";
import { roles } from "@/lib/content";
import { pillars, revolutions } from "@/lib/more-content";
import water from "@/images/water.jpg";
import heroTall from "@/images/hero-tall.jpg";
import heroWide from "@/images/hero-wide.jpg";
import ambassador from "@/images/ambassador.jpg";
import laboratory from "@/images/laboratory.jpg";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="stage stage--home">
        <StagePhoto src={heroWide} tall={heroTall} alt="Four students in Green Gang shirts planting a mango sapling in a sunny school garden" />
        <div className="wrap stage__content">
          <div className="stage__copy">
            <p className="byline">An initiative by CURLY GURLY</p>
            <p className="hasire">
              <span lang="kn">ಹಸಿರೇ ಉಸಿರು</span> | Hasire Usiru
            </p>
            <h1>India needs another Green&nbsp;Revolution.</h1>
            <p className="lead">
              Green is our breath. Green is our life. One school, one city, one
              country: a youth-led movement.
            </p>
            <div className="actions">
              <Link href="/join" className="button">Join the Green Gang</Link>
              <Link href="/green-school" className="button button--ghost">Explore the Green School</Link>
            </div>
          </div>
          <Roadmap />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2 className="statement">
              One school today. Bengaluru by 2030. Across India by 2035.
            </h2>
            <p className="lead">
              One community at a time, together we can ignite a new Green
              Revolution.
            </p>
            <p>
              India’s first Green Revolution was about growing more food. The
              next one is about how we live with what we grow: wasting less,
              returning goodness to the soil, using water twice and planting
              trees that outlive us.
            </p>
            <p>
              Environmental responsibility must become a way of life, not merely
              a subject taught in classrooms. It begins with the individual,
              takes root in our schools and communities, and grows into a
              national movement.
            </p>
            <Link href="/about" className="text-link">Read how The Green Gang began</Link>
          </div>
          <div className="photo photo--wide">
            <Image
              src={laboratory}
              alt="A teacher and students tending lettuce in a school greenhouse"
              fill
              sizes="(max-width: 800px) 92vw, 760px"
            />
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
            <h2 className="statement">It started with one student.</h2>
            <p className="lead">
              AB, our Youth Ambassador, wants every school to have a Green Gang.
            </p>
            <p>
              The movement grew out of Hasire Usiru. It brings students, teachers,
              parents, support staff and communities together, whatever their
              background, to do something useful for the place they share.
            </p>
            <div className="actions">
              <Link href="/about" className="button">Meet AB</Link>
              <Link href="/schools" className="text-link">Bring it to your school</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--fresh">
        <div className="wrap">
          <div className="intro">
            <h2>Grow. Recover. Nurture.</h2>
            <p className="lead">Three ideas hold everything we do together.</p>
          </div>
          <ul className="trio">
            {pillars.map((x) => (
              <li key={x.title}>
                <div className="trio__photo">
                  <Image src={x.image} alt={x.alt} fill sizes="(max-width: 800px) 92vw, 420px" />
                </div>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ul>
          <Link href="/green-school" className="text-link">See all nine Green School projects</Link>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="intro">
            <h2>Why another Green Revolution?</h2>
            <p className="lead">The first one helped India feed itself. This one asks what kind of country we want to grow.</p>
          </div>
          <table className="records records--compare">
            <thead>
              <tr><th scope="col"><span className="sr-only">Topic</span></th><th scope="col">The first Green Revolution</th><th scope="col">The next one</th></tr>
            </thead>
            <tbody>
              {revolutions.map((x) => (
                <tr key={x.topic}>
                  <th scope="row">{x.topic}</th>
                  <td data-label="First">{x.then}</td>
                  <td data-label="Next">{x.now}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="gap-top">
            We honour what came before. The next step belongs to all of us, and
            it can start in a lunch break.
          </p>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <div className="intro">
            <h2>There is a place for you here</h2>
            <p className="lead">
              A green school is not built by one person. Everyone who walks
              through the gate has something to give.
            </p>
          </div>
          <ul className="roles">
            {roles.map((r) => (
              <li key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>You can begin tonight</h2>
            <p className="lead">
              No garden, no budget and no permission needed. We have written a
              simple seven-day plan for families.
            </p>
            <p>
              It covers sorting waste, saving water, making compost from kitchen
              scraps and growing five easy plants on a windowsill.
            </p>
            <Link href="/start-at-home" className="button">Open the home guide</Link>
          </div>
          <div className="photo photo--wide">
            <Image src={water} alt="A student watering plants beside a rainwater tank" fill sizes="(max-width: 800px) 92vw, 640px" />
          </div>
        </div>
      </section>

      <Cta
        title="Start with one small thing."
        text="Weigh your leftovers. Water a sapling. Turn off a tap. Then bring a friend, and do it again tomorrow."
      />
    </>
  );
}
