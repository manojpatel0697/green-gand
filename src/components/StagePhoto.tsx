import { getImageProps, type StaticImageData } from "next/image";

/** The full-screen photo behind a page's first screen. Phones get their own, squarer photo. */
export function StagePhoto({
  wide,
  phone,
  alt,
  phoneFocus = "50% 50%",
}: {
  wide: StaticImageData;
  phone: StaticImageData;
  alt: string;
  phoneFocus?: string;
}) {
  const desktop = getImageProps({ src: wide, alt, sizes: "100vw", quality: 75 }).props;
  const { srcSet, ...img } = getImageProps({ src: phone, alt, sizes: "92vw", loading: "eager" }).props;

  return (
    <div className="stage__photo">
      <picture>
        <source media="(min-width: 801px)" srcSet={desktop.srcSet} sizes="100vw" width={wide.width} height={wide.height} />
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img {...img} srcSet={srcSet} fetchPriority="high" style={{ "--phone-focus": phoneFocus } as React.CSSProperties} />
      </picture>
    </div>
  );
}
