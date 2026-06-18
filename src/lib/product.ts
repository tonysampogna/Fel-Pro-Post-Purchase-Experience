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

export const VIDEOS: Video[] = [
  { title: "Install & Torque Sequence", duration: "8:24" },
  { title: "Removing the Old Gasket", duration: "4:10" },
  { title: "Sealant Application Tips", duration: "3:45" },
  { title: "Final Inspection Checklist", duration: "5:12" },
];

export const ARTICLES: string[] = [
  "Detailed Install Walkthrough",
  "Technical Tips & FAQs",
  "Engine Compatibility Guide",
  "Warranty Registration",
];

export const FEEDBACK_TYPES = [
  "Question",
  "Compliment",
  "Complaint",
  "Suggestion",
];
