import Image from "next/image";
import type { Brand } from "@/lib/brands";

/* Renders the active brand's real logo, scaled by height (width auto-derives
   from the intrinsic ratio so no logo is distorted). */
export function BrandLogo({ brand }: { brand: Brand }) {
  // Dark "activation" experience: prefer the reversed/white logo when provided.
  const logo = brand.logoDark ?? brand.logo;
  return (
    <Image
      src={logo.src}
      alt={brand.label}
      width={logo.width}
      height={logo.height}
      priority
      // Cap both height and width so wide logos (e.g. Wagner) don't dominate —
      // every brand mark fits the same bounding box.
      className="h-auto max-h-5 w-auto max-w-[124px] object-contain lg:max-h-7 lg:max-w-[150px]"
    />
  );
}
