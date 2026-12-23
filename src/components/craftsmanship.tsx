import { details, scene } from "@/content/cinematic";
import { LocalImage } from "./local-image";
import { HotspotSelector } from "./hotspot-selector";

export function Craftsmanship() {
  return (
    <HotspotSelector
      vehicle={<LocalImage {...scene.vehicle} sizes="(min-width: 1600px) 998px, (min-width: 1024px) 65vw, 88vw" />}
      images={details.map(detail => (
        <LocalImage key={detail.id} {...detail.image} sizes="(min-width: 1600px) 407px, (min-width: 1024px) 27vw, (min-width: 768px) 45vw, 88vw" />
      ))}
    />
  );
}
