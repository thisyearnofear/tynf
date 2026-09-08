"use client";

import { useScrollReveal } from "@/components/useScrollReveal";

const lines = [
  "Working beats imagined",
  "Public is the default",
  "Forks are applause",
  "Ship it while it's strange",
];

export default function Manifesto() {
  const scope = useScrollReveal<HTMLElement>();
  return (
    <section id="manifesto" className="section manifesto" ref={scope}>
      {lines.map((line) => (
        <div className="manifesto__line" key={line}>
          <span className="line-mask">
            <span data-reveal>{line}</span>
          </span>
        </div>
      ))}
    </section>
  );
}
