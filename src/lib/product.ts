/* Shared product content for the Fel-Pro post-purchase page. Both the
   traditional and agentic experiences read from this single source. */

export type Doc = { name: string; meta: string; size: string };
export type Video = { title: string; duration: string };

export const PRODUCT = {
  title: "Intake Manifold Gasket Set",
  partNo: "PART NO. MS 96033",
  sku: "MS96033",
  blurb:
    "PermaDryPlus® molded rubber gaskets engineered for select GM 4.8 / 5.3 / 6.0L V8 engines. Reusable, torque-to-spec seal — no RTV required.",
};

export const DOCUMENTS: Doc[] = [
  { name: "Installation Guide", meta: "Step-by-step", size: "1.2 MB" },
  { name: "Product Spec Sheet", meta: "Dimensions, torque", size: "210 KB" },
  { name: "Warranty Information", meta: "Limited warranty", size: "320 KB" },
  { name: "Safety Data Sheet (SDS)", meta: "Material safety", size: "480 KB" },
];

/* Mechanic/lifestyle photos used as how-to video posters (cycled across the
   cards, rotated per brand so all five appear). Drop real photos at these
   paths in /public/videos. */
export const VIDEO_THUMBS = [
  "/videos/v1.jpg",
  "/videos/v2.jpg",
  "/videos/v3.jpg",
  "/videos/v4.jpg",
  "/videos/v5.jpg",
];

/* Photos for the Tech Tips / technical-article card thumbnails (cycled across
   the cards, rotated per brand). Drop real photos at these paths in
   /public/tech. */
export const TECH_THUMBS = [
  "/tech/t1.jpg",
  "/tech/t2.jpg",
  "/tech/t3.jpg",
  "/tech/t4.jpg",
  "/tech/t5.jpg",
];

export const VIDEOS: Video[] = [
  { title: "Install & Torque Sequence", duration: "8:24" },
  { title: "Removing the Old Gasket", duration: "4:10" },
  { title: "Sealant Application Tips", duration: "3:45" },
  { title: "Final Inspection Checklist", duration: "5:12" },
];

/* Tech tips / articles — now sourced from multiple sites. `brand` marks
   content hosted on Fel-Pro's own site (rendered with the logo source tag). */
export type TipSource = { name: string; url: string; brand?: boolean };
export type TechTip = { title: string; type: string; source: TipSource };

export const TECH_TIPS: TechTip[] = [
  {
    title: "Detailed Intake Manifold Install Walkthrough",
    type: "GUIDE",
    source: { name: "Fel-Pro", url: "https://www.felpro.com", brand: true },
  },
  {
    title: "Torque Specs for GM LS Intake Bolts",
    type: "TECH TIP",
    source: { name: "OnAllCylinders", url: "https://www.onallcylinders.com" },
  },
  {
    title: "Diagnosing Intake Manifold Coolant Leaks",
    type: "ARTICLE",
    source: { name: "MotorTrend", url: "https://www.motortrend.com" },
  },
  {
    title: "Why PermaDryPlus® Needs No RTV",
    type: "GUIDE",
    source: { name: "Fel-Pro", url: "https://www.felpro.com", brand: true },
  },
];

/* Post-purchase cross-sell — "because you purchased this" companion parts.
   A DRiV multi-category cross-sell, each with its own product render. */
export type RelatedPart = {
  name: string;
  partNo: string;
  tag: string;
  image: { src: string; width: number; height: number };
};

export const RELATED_PARTS: RelatedPart[] = [
  { name: "PermaDryPlus® Gasket Set", partNo: "MS 96033", tag: "GASKET", image: { src: "/parts/gasket.png", width: 900, height: 367 } },
  { name: "Iridium Spark Plug Set", partNo: "9405", tag: "IGNITION", image: { src: "/parts/plug.png", width: 305, height: 900 } },
  { name: "Wheel Hub Assembly", partNo: "513276", tag: "CHASSIS", image: { src: "/parts/hub.png", width: 900, height: 738 } },
  { name: "OEX™ Brake Pad Set", partNo: "OEX1414", tag: "BRAKING", image: { src: "/parts/pads.png", width: 900, height: 641 } },
];

export const FEEDBACK_TYPES = [
  "Question",
  "Compliment",
  "Complaint",
  "Suggestion",
];
