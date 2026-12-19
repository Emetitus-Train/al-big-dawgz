import { placeholderReviews, reviews as realReviews } from "../data/reviews";

// Every image dropped into src/assets/gallery shows up in the Work section automatically.
const modules = import.meta.glob("../assets/gallery/*.{jpg,jpeg,png,webp,avif}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

// The file name becomes the alt text: "01-suv-on-jack-stands.jpg" reads as "Suv on jack stands".
const altFromKey = (key: string) => {
  const words = (key.split("/").pop() ?? "").replace(/\.[^.]+$/, "").replace(/^\d+-/, "").replace(/[-_]+/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

export const galleryItems: { src: string; alt: string }[] = Object.keys(modules)
  .sort()
  .map((key) => ({ src: modules[key], alt: altFromKey(key) }));

export const galleryImages: string[] = galleryItems.map((item) => item.src);

const preview = import.meta.env.DEV;

export const showGallery = galleryImages.length > 0 || preview;
export const reviewList = realReviews.length > 0 ? realReviews : preview ? placeholderReviews : [];
export const showReviews = reviewList.length > 0;
export const isGalleryPlaceholder = galleryImages.length === 0;
