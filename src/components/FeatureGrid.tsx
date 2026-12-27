"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { features } from "@/lib/content";

export function FeatureGrid() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const active = features[index];

  const show = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = (by: number) =>
    setIndex((index + by + features.length) % features.length);

  return (
    <>
      <ul className="features">
        {features.map((f, i) => (
          <li key={f.title}>
            <button type="button" className="feature" aria-haspopup="dialog" onClick={() => show(i)}>
              <span className="feature__photo">
                <Image
                  src={f.image}
                  alt=""
                  fill
                  loading={i < 3 ? "eager" : "lazy"}
                  sizes="(max-width: 800px) 50vw, 420px"
                  style={{ objectPosition: f.focus }}
                />
              </span>
              <span className="feature__title">
                <span className="long">{f.title}</span>
                <span className="short">{f.short}</span>
                <b aria-hidden="true">+</b>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="dialog"
        aria-labelledby="feature-title"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <div className="dialog__inner">
          <div className="dialog__photo">
            <Image
              key={active.title}
              src={active.image}
              alt={active.alt}
              fill
              sizes="(max-width: 800px) 92vw, 460px"
              style={{ objectPosition: active.focus }}
            />
          </div>
          <div className="dialog__body">
            <div aria-live="polite">
              <h2 id="feature-title">{active.title}</h2>
              <p>{active.text}</p>
              <dl>
                <dt>What students learn</dt>
                <dd>{active.learn}</dd>
                <dt>What comes first</dt>
                <dd>{active.first}</dd>
              </dl>
              <p className="small">Concept visualisation of the proposed programme.</p>
            </div>
            <div className="dialog__actions">
              <button type="button" className="button button--ghost" onClick={() => step(-1)}>Previous</button>
              <button type="button" className="button button--ghost" onClick={() => step(1)}>Next</button>
              <button type="button" className="button" onClick={() => dialog.current?.close()}>Close</button>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
