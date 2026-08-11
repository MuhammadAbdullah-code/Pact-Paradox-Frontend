type ImageInput = string | { src: string; height: number; width: number; blurDataURL?: string };

/** Resolves a Next.js static image import or a plain URL string to a string src. */
export function imgSrc(img: ImageInput): string {
  return typeof img === "string" ? img : img.src;
}
