import { editorial, scene } from "@/content/cinematic";

function SceneLayer({ image, className }: { image: typeof scene.background; className: string }) {
  return (
    <picture className={className}>
      <source media="(min-width: 768px)" srcSet={image.src} />
      {/* The mobile layout only displays the chapter heading. */}
      <img
        src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
        width={image.width}
        height={image.height}
        alt=""
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}

export function CinematicScene() {
  return (
    <div className="cinematic-scene" data-cinematic-scene>
      <div className="scene-layers" aria-hidden="true">
        <SceneLayer image={scene.background} className="scene-foreground" />
      </div>
      <div className="page-shell scene-copy">
        <p data-reveal>{scene.heading}</p>
      </div>
    </div>
  );
}

export function EditorialStatement() {
  return (
    <div className="editorial-statement">
      <div className="page-shell">
        <p data-reveal>
          <span className="sr-only">{editorial.join(" ")}</span>
          {editorial.map(line => (
            <span className="editorial-mask" key={line} aria-hidden="true">
              <span>{line}</span>
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
