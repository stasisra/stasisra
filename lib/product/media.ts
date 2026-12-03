import text from "../../public/workspace/mentions.js";

const rasterTypes = new Set([
  "image/png",
  "image/jpeg",
  "image/gif",
  "image/webp",
  "image/bmp",
  "image/avif",
]);

export function isRasterImage(type: string) {
  return rasterTypes.has(type.toLowerCase());
}

export function inlineImageIds(description: string): Set<string> {
  return new Set(
    text.images(description).map((image: { id: string }) => image.id),
  );
}
