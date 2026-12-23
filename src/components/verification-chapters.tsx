import { LocalImage } from "./local-image";
import { verificationImages } from "@/content/cinematic";
import { standards } from "@/content/landing";

const sizes = "(min-width: 1600px) 725px, (min-width: 1024px) 46vw, 88vw";

function VerificationImage({ index, decorative = false }: { index: number; decorative?: boolean }) {
  const image = verificationImages[index];
  return <LocalImage {...image} alt={decorative ? "" : image.alt} sizes={sizes} />;
}

export function VerificationChapters({ sticky }: { sticky: boolean }) {
  return (
    <>
      <div className="verification-grid" data-verification={sticky ? "" : undefined}>
        <div className="verification-visual media" aria-hidden="true">
          {verificationImages.map((image, index) => (
            <div key={image.src} className="verification-frame" data-verification-frame data-active={index === 0}>
              <VerificationImage index={index} decorative />
            </div>
          ))}
        </div>
        <ol className="verification-chapters">
          {standards.map(([title, description], index) => (
            <li key={title} data-verification-chapter data-active={index === 0}>
              <div className="media verification-inline">
                <VerificationImage index={index} />
              </div>
              <div className="verification-copy">
                <span className="eyebrow" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      {/* <p className="caption">AI-generated concept imagery.</p> */}
    </>
  );
}
