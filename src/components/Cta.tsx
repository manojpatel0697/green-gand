import Image from "next/image";
import Link from "next/link";
import join from "@/images/join-wide.jpg";

export function Cta({ title, text }: { title: string; text: string }) {
  return (
    <section className="cta">
      <div className="cta__photo">
        <Image src={join} alt="" fill sizes="(max-width: 800px) 100vw, 50vw" />
      </div>
      <div className="wrap">
        <div className="cta__copy">
          <h2 className="statement">{title}</h2>
          <p className="lead">{text}</p>
          <Link href="/join" className="button">Join the Green Gang</Link>
        </div>
      </div>
    </section>
  );
}
