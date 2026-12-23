import { getImageProps, type ImageProps } from "next/image";

export function LocalImage(image: ImageProps) {
  const { props } = getImageProps({ quality: 85, loading: "lazy", ...image });

  // getImageProps applies Next.js responsive sizing without hydrating each image.
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} alt={image.alt} />;
}
