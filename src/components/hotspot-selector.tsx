"use client";

import { Plus } from "lucide-react";
import { useState, type CSSProperties, type ReactNode } from "react";
import { details } from "@/content/cinematic";

export function HotspotSelector({ vehicle, images }: { vehicle: ReactNode; images: ReactNode[] }) {
  const [selected, setSelected] = useState(0);
  const detail = details[selected];

  return (
    <div className="craftsmanship-grid" data-reveal>
      <div className="craftsmanship-stage">
        <div className="hotspot-canvas">
          {vehicle}
          <div className="hotspot-pins" role="group" aria-label="Vehicle detail hotspots">
            {details.map(({ id, label, point: [x, y] }, index) => (
              <button className="hotspot-pin" type="button" key={id} aria-label={label}
                aria-controls="craftsmanship-detail" aria-pressed={selected === index} onClick={() => setSelected(index)}
                style={{ "--pin-x": `${x}%`, "--pin-y": `${y}%` } as CSSProperties}>
                <Plus size={15} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <div className="hotspot-choices" role="group" aria-label="Explore vehicle details">
          {details.map(({ id, label }, index) => (
            <button type="button" key={id} aria-controls="craftsmanship-detail"
              aria-pressed={selected === index} onClick={() => setSelected(index)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="hotspot-detail" id="craftsmanship-detail" aria-labelledby="craftsmanship-detail-heading">
        <div className="media hotspot-preview">
          {images.map((image, index) => (
            <div className="hotspot-frame" key={details[index].id} data-active={selected === index}
              aria-hidden={selected !== index}>{image}</div>
          ))}
        </div>
        <div className="hotspot-copy" aria-live="polite" aria-atomic="true">
          <h3 id="craftsmanship-detail-heading">{detail.label}</h3>
          <p>{detail.description}</p>
        </div>
      </div>
      <noscript>
        <dl className="hotspot-fallback">
          {details.map(({ id, label, description }) => (
            <div key={id}><dt>{label}</dt><dd>{description}</dd></div>
          ))}
        </dl>
      </noscript>
    </div>
  );
}
