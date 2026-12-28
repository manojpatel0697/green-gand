import { getImageProps, type StaticImageData } from "next/image";

/**
 * The photo that fills a page's first screen, up to the very top, with the menu and words on it.
 * With `tall`, phones get that photo behind the whole first screen instead of the wide one above the words.
 */
export function StagePhoto({ src, tall, alt }: { src: StaticImageData; tall?: StaticImageData; alt: string }) {
  const wide = getImageProps({ src, alt, sizes: "(max-width: 800px) 130vw, 100vw", loading: "eager", fetchPriority: "high" }).props;
  const phone = tall && getImageProps({ src: tall, alt, sizes: "100vw", quality: 60 }).props;
  return (
    <div className="stage__photo">
      <picture>
        {phone && <source media="(max-width: 560px)" srcSet={phone.srcSet} sizes={phone.sizes} width={phone.width} height={phone.height} />}
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img {...wide} />
      </picture>
    </div>
  );
}
