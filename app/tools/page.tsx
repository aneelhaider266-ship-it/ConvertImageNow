import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from "@/lib/metadata";
import Link from "next/link";
import { CheckCircle2, Clock } from "lucide-react";

const SITE_URL = "https://convertimagenow.com";
const PAGE_URL = `${SITE_URL}/tools`;

export const metadata: Metadata = {
  title: "Free Online Tools & Converters | ConvertImageNow",
  description:
    "Explore free browser-based converters, image utilities, and specialized tools including STL to SVG and SVG to STL.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Free Online Tools & Converters | ConvertImageNow",
    description:
      "Explore browser-based image converters, 3D file tools, calculators, compressors, and resizers.",
    url: PAGE_URL,
    siteName: "ConvertImageNow",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Online Tools & Converters | ConvertImageNow",
    description:
      "Convert, compress, and resize supported images in your browser. Selected image files are processed locally.",
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

const LIVE_TOOLS = [
  {
    title: "Image Converter",
    desc: "Convert JPG, PNG, WebP, and supported AVIF inputs to JPG, PNG, or WebP",
    href: "/converter",
  },
  {
    title: "AVIF to JPG Converter",
    desc: "Convert modern AVIF images to JPG",
    href: "/avif-to-jpg",
  },
  {
    title: "PNG to JPG Converter",
    desc: "Convert PNG images to JPG",
    href: "/png-to-jpg",
  },
  {
    title: "JPG to PNG Converter",
    desc: "Convert JPG images to PNG",
    href: "/jpg-to-png",
  },
  {
    title: "JPG to WebP Converter",
    desc: "Convert JPG images to WebP",
    href: "/jpg-to-webp",
  },
  {
    title: "Image Compressor",
    desc: "Adjust output quality for JPG and WebP; compare results before downloading",
    href: "/image-compressor",
  },
  {
    title: "WebP to JPG Converter",
    desc: "Convert WebP images to JPG for forms, apps, and older software",
    href: "/webp-to-jpg",
  },
  {
    title: "WebP to PNG Converter",
    desc: "Convert WebP images to PNG while preserving transparency",
    href: "/webp-to-png",
  },
  {
    title: "AVIF to PNG Converter",
    desc: "Convert supported AVIF images to PNG in the universal converter",
    href: "/converter",
  },
  {
    title: "Image Resizer",
    desc: "Resize images by exact pixels or percentage",
    href: "/image-resizer",
  },
];

const SPECIALIZED_TOOLS = [
  {
    title: "Knitting Gauge Calculator",
    desc: "Measure stitch and row gauge, compare your pattern tension, and calculate adjusted stitch counts.",
    href: "/knitting-gauge-calculator",
  },
  {
    title: "FMLA Calculator",
    desc: "Estimate federal FMLA eligibility, leave entitlement, and remaining hours.",
    href: "/fmla-calculator",
  },
  {
    title: "SVG to STL Converter",
    desc: "Extrude supported SVG vector shapes into millimeter-sized STL models in your browser.",
    href: "/svg-to-stl",
  },
  {
    title: "STL to SVG Converter",
    desc: "Create 2D section contours from binary or ASCII STL models and export SVG paths in your browser.",
    href: "/stl-to-svg",
  },
];

const MUSIC_TOOLS = [
  { title: "Music Tools", desc: "Open the music timing suite: online metronome, BPM counter, delay time calculator and BPM calculator.", href: "/music-tools" },
  { title: "Online Metronome", desc: "Adjust BPM, time signatures and beat subdivisions.", href: "/online-metronome" },
  { title: "Delay Time Calculator", desc: "Convert BPM into tempo-synced delay milliseconds.", href: "/delay-time-calculator" },
  { title: "BPM Counter / Tap Tempo", desc: "Tap along to estimate a song’s beats per minute.", href: "/bpm-counter" },
  { title: "BPM Calculator", desc: "Calculate beat, note, bar and music duration.", href: "/bpm-calculator" },
];

const UPCOMING = ["Crop Image", "Rotate Image", "Image Optimizer"];

const TOOLS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "ConvertImageNow Image Tools Suite",
  url: PAGE_URL,
  description:
    "Directory of free browser-based converters, specialized utilities and calculators.",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: [...LIVE_TOOLS, ...SPECIALIZED_TOOLS, ...MUSIC_TOOLS]
      .filter((tool, index, tools) => tools.findIndex((item) => item.href === tool.href) === index)
      .map((tool, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: tool.title,
      url: `${SITE_URL}${tool.href}`,
      description: tool.desc,
    })),
  },
};

export default function ToolsPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(TOOLS_SCHEMA),
        }}
      />

      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Free Online Tools &amp; Converters
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          Browse our browser-based image converters, 3D file tools, and specialized calculators. Supported files are processed locally in your browser.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-3xl">
        <div className="space-y-3">
          {LIVE_TOOLS.map((tool) => (
            <div
              key={tool.title}
              className="flex items-center justify-between rounded-2xl border border-brand-accent/30 bg-brand-accent/5 p-5 transition-shadow hover:shadow-sm"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-brand-accent shrink-0" size={22} />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">{tool.title}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {tool.desc}
                  </p>
                </div>
              </div>
              <Link
                href={tool.href}
                className="inline-flex min-h-11 items-center rounded-full bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Open
              </Link>
            </div>
          ))}
        </div>

        <h2 className="mt-12 text-xl font-semibold text-slate-900 dark:text-white">Specialized Tools &amp; Calculators</h2>
        <div className="mt-4 space-y-3">
          {SPECIALIZED_TOOLS.map((tool) => (
            <div key={tool.href} className="flex items-center justify-between rounded-2xl border border-blue-400/30 bg-blue-400/5 p-5">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="shrink-0 text-blue-400" size={22} />
                <div><p className="font-semibold text-slate-900 dark:text-white">{tool.title}</p><p className="text-sm text-slate-600 dark:text-slate-400">{tool.desc}</p></div>
              </div>
              <Link href={tool.href} className="inline-flex min-h-11 items-center rounded-full bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90">Open</Link>
            </div>
          ))}
        </div>

        <h2 className="mt-12 text-xl font-semibold text-slate-900 dark:text-white">Music Tools</h2>
        <div className="mt-4 space-y-3">
          {MUSIC_TOOLS.map((tool) => (
            <div key={tool.href} className="flex items-center justify-between rounded-2xl border border-[#398BFF]/30 bg-[#398BFF]/5 p-5">
              <div className="flex items-center gap-3"><CheckCircle2 className="shrink-0 text-[#70aaff]" size={22} /><div><p className="font-semibold text-slate-900 dark:text-white">{tool.title}</p><p className="text-sm text-slate-600 dark:text-slate-400">{tool.desc}</p></div></div>
              <Link href={tool.href} className="inline-flex min-h-11 items-center rounded-full bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90">Open</Link>
            </div>
          ))}
        </div>

        <h2 className="mt-12 text-xl font-semibold text-slate-900 dark:text-white">Upcoming Tools & Roadmap</h2>
        <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {UPCOMING.map((tool) => (
            <li
              key={tool}
              className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400"
            >
              <Clock size={16} className="flex-shrink-0 text-slate-400" />
              {tool}
            </li>
          ))}
        </ul>

        <div className="mt-14 space-y-6 text-left text-slate-700 dark:text-slate-300">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">One Universal Converter Suite, Built to Scale</h2>
          <p>
            ConvertImageNow offers a complete browser-based workstation for
            developers, web designers, content creators, and photographers. Our
            tools eliminate common headaches like email attachment size limits,
            government upload caps, and slow-loading websites.
          </p>
          <p>
            Supported conversions use your browser’s image decoding and Canvas APIs. The exact formats and controls available depend on the selected tool.
          </p>
          <p>
            Whether you are converting a supported image to another format, adjusting output quality, or changing pixel dimensions, check the result before using it. Batch tools provide individual downloads and ZIP export where available.
          </p>
          <p>
            Have a feature request or need a specialized conversion preset? Feel
            free to{" "}
            <Link href="/contact" className="text-brand-primary hover:underline">
              contact our support team
            </Link>{" "}
            anytime.
          </p>
        </div>
      </div>
    </div>
  );
}
