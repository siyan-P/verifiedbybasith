import { Maximize2 } from "lucide-react";
import { gallery } from "@/content/landing";
import { GalleryViewer } from "./gallery-viewer";
import { LocalImage } from "./local-image";

export function Gallery() {
  return (
    <GalleryViewer items={gallery}>
      <div className="gallery-grid">
        {gallery.map((item, position) => (
          <button type="button" className="gallery-tile media" key={item.src} data-gallery-index={position} data-reveal
            aria-label={`Enlarge image: ${item.alt}`} aria-haspopup="dialog">
            <span className="gallery-depth">
              <LocalImage {...item} alt={item.alt} sizes={position === 0
                ? "(min-width: 1600px) 790px, (min-width: 768px) 50vw, 90vw"
                : "(min-width: 1600px) 640px, (min-width: 768px) 42vw, 45vw"} />
            </span>
            <span className="zoom-icon"><Maximize2 size={17} aria-hidden /></span>
          </button>
        ))}
      </div>
    </GalleryViewer>
  );
}
