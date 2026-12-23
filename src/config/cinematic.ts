// Read on the server so a deployment can roll back individual effects.
export const cinematic = {
  scrollMotion: process.env.CINEMATIC_SCROLL_MOTION !== "false",
  heroDepth: process.env.CINEMATIC_HERO_DEPTH !== "false",
  verification: process.env.CINEMATIC_VERIFICATION !== "false",
  collection: process.env.CINEMATIC_COLLECTION !== "false",
  hotspots: process.env.CINEMATIC_HOTSPOTS !== "false",
  journeyProgress: process.env.CINEMATIC_JOURNEY_PROGRESS !== "false",
  imageSequence: false,
  webgl: false,
} as const;
