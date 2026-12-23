import { gallery, story } from "./landing";

const assetRoot = "/images/experience/phase01-1";

function concept(file: string, width: number, height: number, alt = "") {
  return { src: `${assetRoot}/${file}.webp`, width, height, alt };
}

export const scene = {
  heading: "Every detail matters.",
  background: concept("hero-background", 2098, 749),
  vehicle: concept("vehicle-foreground", 1774, 887, "Side profile of an illustrative dark sports coupe"),
};

export const editorial = ["Luxury is not just what you drive.", "It’s how you choose."];

const lighting = concept("detail-headlight", 1536, 1024, "Close-up of a circular headlight");
const wheel = gallery[2];
const leather = concept("detail-material", 1672, 941, "Warm brown leather with a stitched seam");

export const verificationImages = [lighting, wheel, leather, story.image];

// Hotspot centres as percentages of the uncropped studio photograph.
export const details = [
  {
    id: "exterior",
    label: "Exterior",
    point: [47, 58],
    description: "The roofline, door surfaces and rear haunches shape the car’s silhouette.",
    image: concept("detail-rear", 1672, 941, "Rear bodywork and a slim red tail lamp"),
  },
  {
    id: "wheel",
    label: "Wheel",
    point: [80, 65],
    description: "The wheel’s spoke pattern leaves the brake hardware visible while giving the side profile its rhythm.",
    image: wheel,
  },
  {
    id: "lighting",
    label: "Lighting",
    point: [10, 48],
    description: "A circular lens and sculpted housing define the front light signature.",
    image: lighting,
  },
  {
    id: "interior",
    label: "Interior",
    point: [53, 34],
    description: "Warm leather, visible stitching and a driver-focused cabin bring texture and contrast to the interior.",
    image: gallery[1],
  },
] as const;
