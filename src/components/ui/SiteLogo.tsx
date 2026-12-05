import Image from "next/image";

// The owner's gold "SM" monogram (public/brand/sm-monogram.webp, cropped from the source PNG to
// the glyphs; 173x120 with a transparent background). Decorative: it always sits beside the name
// or wordmark, which carries the accessible text.
const sizes = {
  md: { width: 52, height: 36 },
  sm: { width: 40, height: 28 },
};

export function SiteLogo({ size = "md" }: { size?: keyof typeof sizes }) {
  return (
    <Image
      src="/brand/sm-monogram.webp"
      alt=""
      aria-hidden="true"
      {...sizes[size]}
      loading="eager"
      className="shrink-0 select-none"
      draggable={false}
    />
  );
}
