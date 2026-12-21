import type { Metadata } from "next";
import Link from "next/link";
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from "@/lib/metadata";
import { faqPageSchema } from "@/lib/schema";
import SVGToSTLConverter from "@/components/SVGToSTLConverter";

const SITE_URL = "https://convertimagenow.com";
const PAGE_URL = `${SITE_URL}/svg-to-stl`;

export const metadata: Metadata = {
  title: "SVG to STL Converter – Free Online SVG to 3D STL",
  description: "Extrude supported SVG shapes into 3D STL models. Set width in millimeters and extrusion height, then export locally in your browser.",
  alternates: { canonical: PAGE_URL },
  openGraph: { title: "SVG to STL Converter – Free Online SVG to 3D STL", description: "Extrude supported SVG shapes into printable STL models with millimeter sizing. Browser-based conversion.", url: PAGE_URL, siteName: "ConvertImageNow", type: "website", images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title: "SVG to STL Converter", description: "Turn supported SVG vector shapes into 3D STL models in your browser.", images: [DEFAULT_TWITTER_IMAGE] },
};

const SOFTWARE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "SVG to STL Converter",
  applicationCategory: "DesignApplication",
  operatingSystem: "Any modern web browser",
  url: PAGE_URL,
  description: "Browser-based tool that extrudes supported closed SVG shapes into binary STL models.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  featureList: ["SVG polygon and basic shape input", "Millimeter sizing", "Extrusion height control", "Binary STL export", "Local browser processing"],
};

const FAQS = [
  {
    q: "Which SVG shapes can this converter turn into an STL?",
    a: "It supports simple closed shapes: polygons, rectangles, circles, ellipses, and closed paths built from straight move, line, horizontal, vertical, and close commands. Each supported outline is extruded to the height you set, producing a flat-topped 3D model with straight sides.",
  },
  {
    q: "Why are curves, text, and holes in my SVG rejected?",
    a: "This converter extrudes straight-edged outlines only. Curved path commands, text elements, holes, strokes, clipping paths, masks, and transforms need geometry handling the tool does not perform, so files containing them are rejected with an explanation instead of producing a broken or incomplete model.",
  },
  {
    q: "How do I simplify an SVG so it will convert?",
    a: "Open the file in a vector editor, convert text to outlines, remove strokes, masks, and transforms, and flatten curves into many small straight segments. Keep each shape as a separate closed outline without holes, then export a plain SVG and try again.",
  },
  {
    q: "What units and scale does the exported STL use?",
    a: "You set the finished model width in millimeters, and the height scales proportionally from the SVG viewBox or dimensions. The extrusion height and Z offset are also in millimeters. STL files store no unit metadata, so confirm your slicer interprets the model as millimeters.",
  },
  {
    q: "How do I print the exported STL file?",
    a: "Open the STL in your slicer, check the dimensions and orientation, and repair any non-manifold warnings before slicing. Overlapping or self-intersecting outlines can create geometry that needs repair. Then slice with your printer profile and print as usual.",
  },
];

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
    { "@type": "ListItem", position: 2, name: "Tools", item: SITE_URL + "/tools" },
    { "@type": "ListItem", position: 3, name: "SVG to STL Converter", item: PAGE_URL },
  ],
};

export default function SVGToSTLPage() {
  return <div className="container-page py-10 sm:py-14">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_SCHEMA) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema(FAQS, PAGE_URL)) }} />
    <div className="mx-auto max-w-5xl">
    <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-400"><Link href="/" className="hover:text-white">Home</Link><span className="mx-2">/</span><Link href="/tools" className="hover:text-white">Tools</Link><span className="mx-2">/</span><span className="text-slate-200">SVG to STL Converter</span></nav>
    <header className="mb-8"><p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">Free online vector converter</p><h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">SVG to STL Converter</h1><p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">Convert simple 2D SVG shapes into extruded 3D STL models for 3D printing. This tool is built for basic closed outlines — polygons, rectangles, circles, ellipses, and straight-line paths — not complex artwork with curves or text. Set a precise width in millimeters, choose the extrusion height, and export a binary STL file without uploading your design.</p><div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-300"><span className="rounded-full border border-[#405777] px-3 py-1">Millimeter sizing</span><span className="rounded-full border border-[#405777] px-3 py-1">Extrusion depth</span><span className="rounded-full border border-[#405777] px-3 py-1">Local processing</span></div></header>
    <SVGToSTLConverter />
    <section className="prose prose-invert mt-12 max-w-none prose-headings:text-white prose-p:text-slate-300 prose-li:text-slate-300"><h2>How to convert SVG to STL</h2><ol><li>Upload an SVG file containing supported vector shapes.</li><li>Set the model width in millimeters. The height is scaled proportionally from the SVG viewBox or dimensions.</li><li>Choose the extrusion height to control the model thickness.</li><li>Export the binary STL and open it in your slicer or 3D modeling software.</li></ol><h2>How to extrude an SVG into a 3D STL model</h2><p>SVG to STL extrusion turns a supported closed 2D outline into a model with depth. Choose the finished width in millimeters to set its footprint, then set the extrusion height to control thickness. A simple logo, badge, label outline, or flat icon can work well when its geometry uses supported closed shapes. Preview the result and inspect the exported mesh in a slicer before printing.</p>\n          <h2>What does SVG to STL conversion do?</h2><p>SVG stores two-dimensional vector geometry, while STL stores a triangulated three-dimensional surface. This converter creates a simple extrusion from supported closed SVG outlines, turning flat shapes into solid-depth models.</p><h2>Which SVG elements are supported?</h2><p>The current converter supports polygons, rectangles, circles, ellipses, and closed paths made from straight move, line, horizontal, vertical, and close commands. Complex paths with curves, holes, text, clipping paths, masks, strokes, and transforms are not supported in this initial release.</p><h2>Will every exported STL be ready to print?</h2><p>Not necessarily. Intersecting outlines, self-intersections, and overlapping shapes can produce non-manifold geometry. Check the STL in your slicer, repair mesh warnings if needed, and verify dimensions before printing.</p><h2>Need to convert an STL model into a 2D section drawing?</h2><p>Use our <a href="/stl-to-svg">STL to SVG Converter</a> to slice a 3D mesh with a top, front, or side plane and export the section contours as SVG paths.</p></section>
    <section id="faq" className="mt-12">
      <h2 className="text-2xl font-bold text-white">Frequently asked questions</h2>
      <div className="mt-4 space-y-3">
        {FAQS.map((faq) => <details key={faq.q} className="group rounded-xl border border-[#314969] bg-[#172642] p-4">
          <summary className="cursor-pointer list-none font-semibold text-white">{faq.q}<span className="float-right text-blue-300 group-open:rotate-45">+</span></summary>
          <p className="mt-3 text-sm leading-7 text-slate-300">{faq.a}</p>
        </details>)}
      </div>
    </section>
  </div></div>;
}
