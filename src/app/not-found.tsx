import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section section--top section--tint">
      <div className="wrap">
        <h1>Nothing is growing here.</h1>
        <p className="lead">This page does not exist, or it has moved.</p>
        <Link href="/" className="button">Go to the home page</Link>
      </div>
    </section>
  );
}
