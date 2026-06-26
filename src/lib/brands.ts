/* Brand registry for the multi-brand theming system.
 *
 * Visual theming (colors + fonts + surfaces) lives in CSS — see the
 * `[data-brand="…"]` blocks in globals.css. This file holds the brand list
 * for the switcher UI plus each brand's logo (extracted from the DRiV brand
 * library, DRiV brand elements.fig).
 *
 * To add a brand: add an entry here AND a matching `[data-brand]` block in
 * globals.css, and drop its logo in /public/brands.
 */

export type BrandId = "moog" | "wagner" | "felpro" | "walker" | "monroe";

export type LogoAsset = { src: string; width: number; height: number };
export type BrandProduct = {
  title: string;
  partNo: string;
  blurb: string;
  image: { src: string; width: number; height: number };
};
export type Brand = {
  id: BrandId;
  label: string;
  /** Recognizable brand color, used for the switcher swatch dot. */
  swatch: string;
  logo: LogoAsset;
  /** Optional reversed/white logo for dark backgrounds. */
  logoDark?: LogoAsset;
  /** Featured product (hero) — swaps with the brand. */
  product: BrandProduct;
  /** Lifestyle/install photo used for video + tech-tip card posters. */
  lifestyle: string;
};

export const BRANDS: Brand[] = [
  {
    id: "moog",
    label: "MOOG",
    swatch: "#0060aa",
    logo: { src: "/brands/moog.png", width: 905, height: 199 },
    product: {
      title: "Problem Solver® Ball Joint",
      partNo: "PART NO. K500011",
      blurb:
        "Premium MOOG Problem Solver® joint engineered for steering precision — greaseable, with a powdered-metal gusher bearing for long, quiet service life.",
      image: { src: "/products/moog.png", width: 1922, height: 406 },
    },
    lifestyle: "/lifestyle/moog.jpg",
  },
  {
    id: "wagner",
    label: "Wagner",
    swatch: "#203a70",
    logo: { src: "/brands/wagner.png", width: 1182, height: 173 },
    logoDark: { src: "/brands/wagner-dark.png", width: 1182, height: 173 },
    product: {
      title: "OEX™ Brake Pads",
      partNo: "PART NO. OEX1414",
      blurb:
        "Wagner OEX™ brake pads deliver OE-exceeding stopping power with low dust and quiet, confident braking — track-tested for real-world performance.",
      image: { src: "/products/wagner.png", width: 2321, height: 1654 },
    },
    lifestyle: "/lifestyle/wagner.jpg",
  },
  {
    id: "felpro",
    label: "Fel-Pro",
    swatch: "#e2231a",
    logo: { src: "/brands/felpro.png", width: 569, height: 129 },
    logoDark: { src: "/brands/felpro-dark.png", width: 569, height: 129 },
    product: {
      title: "Intake Manifold Gasket Set",
      partNo: "PART NO. MS 96033",
      blurb:
        "PermaDryPlus® molded rubber gaskets engineered for select GM 4.8 / 5.3 / 6.0L V8 engines. Reusable, torque-to-spec seal — no RTV required.",
      image: { src: "/products/felpro.png", width: 2703, height: 1102 },
    },
    lifestyle: "/lifestyle/felpro.jpg",
  },
  {
    id: "walker",
    label: "Walker",
    swatch: "#0060aa",
    logo: { src: "/brands/walker.png", width: 814, height: 194 },
    logoDark: { src: "/brands/walker-dark.png", width: 814, height: 194 },
    product: {
      title: "Quiet-Flow® SS Muffler",
      partNo: "PART NO. 21573",
      blurb:
        "Stainless-steel Quiet-Flow® muffler tuned for optimal exhaust flow and a refined sound — corrosion-resistant build for long service life.",
      image: { src: "/products/walker.png", width: 3600, height: 3600 },
    },
    lifestyle: "/lifestyle/walker.jpg",
  },
  {
    id: "monroe",
    label: "Monroe",
    swatch: "#ffd100",
    logo: { src: "/brands/monroe.png", width: 3466, height: 613 },
    product: {
      title: "Quick-Strut® Assembly",
      partNo: "PART NO. 171573",
      blurb:
        "Monroe Quick-Strut® complete assembly — strut, coil spring, and mount in one ready-to-install unit for fast, confident ride restoration.",
      image: { src: "/products/monroe.png", width: 2337, height: 698 },
    },
    lifestyle: "/lifestyle/monroe.jpg",
  },
];

export const DEFAULT_BRAND: BrandId = "felpro";

export const getBrand = (id: BrandId): Brand =>
  BRANDS.find((b) => b.id === id) ?? BRANDS[2];
