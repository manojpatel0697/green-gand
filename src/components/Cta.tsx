import Link from "next/link";

export function Cta({ title, text }: { title: string; text: string }) {
  return (
    <section className="cta">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link href="/join" className="button">Join the Green Gang</Link>
      </div>
    </section>
  );
}
