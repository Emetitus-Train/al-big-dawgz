import { galleryItems, isGalleryPlaceholder } from "../lib/content";

export default function Gallery() {
  return (
    <section id="work" className="border-t border-line bg-panel">
      <div className="mx-auto max-w-7xl px-5 py-20">
        <h2 className="heading">Our work</h2>
        <div className="mt-10 columns-2 gap-3 md:columns-3">
          {isGalleryPlaceholder
            ? Array.from({ length: 6 }, (_, i) => (
                <div
                  key={i}
                  className="mb-3 grid aspect-[4/3] place-items-center border-2 border-dashed border-line p-4 text-center text-mute"
                >
                  Add photos to src/assets/gallery
                </div>
              ))
            : galleryItems.map((item) => (
                <img key={item.src} src={item.src} alt={item.alt} loading="lazy" className="mb-3 block w-full" />
              ))}
        </div>
      </div>
    </section>
  );
}
