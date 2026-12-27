import { useState } from "react";
import type { MemoryMoment } from "../data/content";
import { EightPointStar } from "./Decorative";

export function MemoryCards({ items }: { items: readonly MemoryMoment[] }) {
  const [opened, setOpened] = useState<string | null>(null);

  return (
    <section className="interlude-scene" aria-labelledby="interlude-title">
      <div className="interlude-grid" aria-hidden="true" />
      <div className="interlude-heading" data-reveal>
        <p className="interlude-kicker"><span /> FRAGMENTOS DE UN AÑO <span /></p>
        <h2 id="interlude-title">Pequeños detalles.<br /><em>Una historia enorme.</em></h2>
        <p>Algunos recuerdos merecen una pausa. Toca cada pieza para volver a descubrirlos.</p>
      </div>
      <div className="memory-cards-grid">
        {items.map((item, index) => {
          const isOpen = opened === item.id;
          return (
            <button
              className={`memory-card ${isOpen ? "is-flipped" : ""}`}
              type="button"
              key={item.id}
              aria-pressed={isOpen}
              aria-label={`${isOpen ? "Ocultar" : "Descubrir"} recuerdo: ${item.title}`}
              onClick={() => setOpened(isOpen ? null : item.id)}
              data-reveal
            >
              <span className="memory-card-inner">
                <span className="memory-card-face memory-card-front">
                  <span className="memory-card-top"><span>0{index + 1}</span><i /></span>
                  <span className="memory-card-symbol">{item.symbol}</span>
                  <span className="memory-card-eyebrow">{item.eyebrow}</span>
                  <span className="memory-card-title">{item.title}</span>
                  <span className="memory-card-hint">TOCA PARA REVELAR <b>↗</b></span>
                  <EightPointStar className="memory-card-star" />
                </span>
                <span className="memory-card-face memory-card-back" aria-hidden={!isOpen}>
                  <span className="memory-card-back-index">RECUERDO · 0{index + 1}</span>
                  <span className="memory-card-back-title">{item.title}</span>
                  <span className="memory-card-detail">{item.detail}</span>
                  <span className="memory-card-back-close">VOLVER <b>↻</b></span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="interlude-foot"><span /><i>✳</i><span /></div>
    </section>
  );
}
