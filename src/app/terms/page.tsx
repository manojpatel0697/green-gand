import type { Metadata } from "next";
import Link from "next/link";
import { TEAM_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description:
    "The terms for using The Green Gang website: a proposed programme, AI-made pictures, general guidance and respectful use.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <section className="section section--top">
      <article className="wrap legal">
        <h1 className="page-title">Terms of use</h1>
        <p className="small">Last updated: 28 December 2026</p>
        <p className="lead">By using this website, you agree to these terms.</p>

        <h2>A proposed programme</h2>
        <p>
          The Green School, the pilot at Vidyaniketan School and the goals for
          2030, 2035 and 2047 are proposals and aims. They depend on approval,
          funding and technical checks. Nothing here is a promise that a project
          will take place, or that any school or person has endorsed it.
        </p>

        <h2>Images and films</h2>
        <p>
          The portrait of AB, our Youth Ambassador, is a real photograph. It also
          appears in one of the films. The other pictures on this website were
          created with artificial intelligence. They, and the films, illustrate
          ideas. They do not show other real students, or real schools or
          installations.
        </p>

        <h2>Guidance on growing and composting</h2>
        <p>
          Our tips are general information. Children should work with an adult.
          Get professional advice before installing biogas, solar, electrical or
          water-treatment equipment, and before planting large trees near
          buildings or wires.
        </p>

        <h2>Registering</h2>
        <p>
          Registration is free. It tells us you are interested. It does not
          guarantee a place in any activity. Please give true details, and only
          register a child if you are their parent or guardian. Our{" "}
          <Link href="/privacy">privacy page</Link> explains how we use your details.
        </p>

        <h2>Payments and refunds</h2>
        <p>
          We do not sell anything or take payments or donations through this
          website, so there is nothing to refund, cancel or deliver.
        </p>

        <h2>Using our content</h2>
        <p>
          You may share links to this website and use the home guide with your
          family or class. Please ask before using our name, logos, images or
          films elsewhere. Do not misuse the form, try to break the website or
          use it to harm anyone.
        </p>

        <h2>Our responsibility</h2>
        <p>
          We try to keep this website correct and available, but cannot
          guarantee that it always will be. Nothing in these terms limits any
          right you have under the law.
        </p>

        <h2>Law and contact</h2>
        <p>
          The laws of India apply. Questions? Write to{" "}
          <a href={`mailto:${TEAM_EMAIL}`}>{TEAM_EMAIL}</a>.
        </p>
      </article>
    </section>
  );
}
