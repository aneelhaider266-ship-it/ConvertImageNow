import type { Metadata } from "next";
import Link from "next/link";
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from "@/lib/metadata";
import ToolBreadcrumbs from "@/components/ToolBreadcrumbs";
import ImageConverter from "@/components/ImageConverter";
import {
  ShieldCheck,
  WifiOff,
  Gauge,
  Zap,
  Layers,
  Info,
} from "lucide-react";

import { faqPageSchema, toolEntityLinks } from "@/lib/schema";

const SITE_URL = "https://convertimagenow.com";
const PAGE_URL = `${SITE_URL}/webp-to-png`;

export const metadata: Metadata = {
  title: "WebP to PNG Converter – Convert WebP to PNG Online Free",
  description:
    "Convert WebP images to PNG in your browser while preserving transparency. Batch convert files and download individually or as a ZIP, with no server upload.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "WebP to PNG Converter – Convert WebP to PNG Online Free",
    description:
      "Convert WebP images to PNG in your browser and keep the transparent background intact for design and editing work.",
    url: PAGE_URL,
    siteName: "ConvertImageNow",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "WebP to PNG Converter – Browser-Based",
    description:
      "Batch convert WebP images to PNG in your browser, preserving transparency, with ZIP downloads.",
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

const POINTS = [
  {
    icon: ShieldCheck,
    title: "Browser-Based Conversion",
    desc: "The selected WebP image is decoded and re-encoded in your browser using Canvas APIs rather than uploaded to a conversion server.",
  },
  {
    icon: WifiOff,
    title: "Transparency Preserved",
    desc: "PNG keeps the alpha channel, so transparent backgrounds in logos and graphics stay transparent after conversion.",
  },
  {
    icon: Layers,
    title: "Batch ZIP Downloads",
    desc: "Add multiple WebP files and download PNG results individually or as a ZIP. Practical capacity depends on your device and browser memory.",
  },
];

const FAQS = [
  {
    q: "Why convert WebP to PNG instead of JPG?",
    a: "Choose PNG when the image has transparency you need to keep, or when you plan to edit it further. PNG uses lossless compression, so no additional quality is lost during conversion. For photographs without transparency, JPG usually gives a much smaller file.",
  },
  {
    q: "Does WebP to PNG conversion preserve transparency?",
    a: "Yes. Both WebP and PNG support an alpha channel, and this converter carries the transparency through, so logos, icons, and cut-out graphics keep their transparent backgrounds.",
  },
  {
    q: "Will the PNG file be larger than the WebP original?",
    a: "Usually, yes — often noticeably. Lossless WebP graphics are typically roughly 20–30% smaller than equivalent PNG files, and lossy WebP photographs can be far smaller than PNG. That larger size is the trade-off for lossless quality and wide software support.",
  },
  {
    q: "Does converting WebP to PNG improve image quality?",
    a: "No. PNG conversion preserves the pixels exactly as decoded from the WebP file, but it cannot restore detail that lossy WebP compression already discarded. What it does prevent is any further quality loss from that point on.",
  },
  {
    q: "Can I batch convert multiple WebP files to PNG at once?",
    a: "Yes. Select multiple WebP images, convert them together in one action, and download the PNG results individually or grouped as a ZIP archive. Practical batch size depends on your device and browser memory.",
  },
  {
    q: "Are my images uploaded to a server?",
    a: "The selected image data is processed locally in your browser rather than uploaded to a conversion server. Normal website requests may still contact the site.",
  },
];

const SOFTWARE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  ...toolEntityLinks(PAGE_URL),
  name: "WebP to PNG Converter",
  operatingSystem: "All",
  applicationCategory: "MultimediaApplication",
  browserRequirements:
    "Requires a modern web browser with HTML5 Canvas and JavaScript support.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "Free, browser-based utility to convert WebP images to PNG locally without server uploads, preserving transparency for design and editing workflows.",
  url: PAGE_URL,
  featureList: [
    "WebP to PNG conversion in the browser",
    "Transparency preserved",
    "Batch processing with ZIP download",
    "Lossless PNG output",
    "No server upload, account or watermark",
  ],
};

const RELATED_TOOLS = [
  { href: "/webp-to-jpg", label: "WebP to JPG converter" },
  { href: "/jpg-to-webp", label: "JPG to WebP converter" },
  { href: "/jpg-to-png", label: "JPG to PNG converter" },
  { href: "/converter", label: "Universal image converter" },
  { href: "/image-compressor", label: "Image compressor" },
  { href: "/image-resizer", label: "Image resizer" },
];

export default function WebpToPngPage() {
  return (
    <div className="container-page relative overflow-hidden pb-24 pt-16 sm:pb-32 sm:pt-24">
      <ToolBreadcrumbs label="WebP to PNG Converter" href="/webp-to-png" />
      {/* Background Decorators */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:linear-gradient(to_bottom,white_5%,transparent_90%)] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        aria-hidden="true"
      >
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-brand-primary/20 to-emerald-500/20 opacity-40 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem] dark:from-brand-primary/30 dark:to-emerald-500/30" />
      </div>

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPageSchema(FAQS, PAGE_URL)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_SCHEMA) }}
      />

      {/* Hero Section */}
      <section className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mb-6 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-50/80 px-4 py-1.5 text-sm font-semibold text-emerald-700 shadow-sm backdrop-blur-sm dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
            <Gauge className="h-4 w-4" aria-hidden="true" />
            Transparency Preserved
          </span>
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
          WebP to PNG Converter
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300 sm:text-xl">
          Convert WebP images to PNG in your browser and keep the transparent
          background intact — ideal for logos, graphics, and editing work.
          Batch convert and download individually or as a ZIP.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-sm font-medium text-slate-600 dark:text-slate-400">
          <span className="flex items-center gap-1.5">
            <Zap className="h-4.5 w-4.5 text-brand-primary" /> Browser-Based
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-700 sm:block" />
          <span className="flex items-center gap-1.5">
            <Layers className="h-4.5 w-4.5 text-blue-500" /> Free Bulk/Batch
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-700 sm:block" />
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-4.5 w-4.5 text-emerald-500" /> Local Processing
          </span>
        </div>
      </section>

      {/* Converter Component Area */}
      <section
        className="relative z-10 mx-auto mt-12 max-w-4xl px-4 sm:mt-16 sm:px-6 lg:px-8"
        aria-label="Image Converter Tool"
      >
        <div
          className="absolute inset-0 -z-10 rounded-[2.5rem] bg-gradient-to-b from-brand-primary/5 to-transparent blur-2xl dark:from-brand-primary/10"
          aria-hidden="true"
        />
        <ImageConverter initialFormat="png" />
      </section>

      {/* Main Content Layout */}
      <section className="mx-auto mt-24 max-w-4xl px-4 sm:mt-32 sm:px-6 lg:px-8">
        {/* Bento Grid */}
        <div className="mb-24 grid gap-6 sm:grid-cols-3">
          {POINTS.map(({ icon: Icon, title, desc }) => (
            <article
              key={title}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white/70 p-7 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:border-[#314969] dark:bg-[#172642]/60"
            >
              <div
                className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-slate-50 opacity-50 transition-transform duration-500 group-hover:scale-150 dark:bg-[#263956]/30"
                aria-hidden="true"
              />

              <div className="relative mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary ring-1 ring-brand-primary/20 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 dark:bg-brand-primary/20 dark:ring-brand-primary/30">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>

              <h2 className="relative text-lg font-bold text-slate-900 dark:text-white">
                {title}
              </h2>

              <p className="relative mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {desc}
              </p>
            </article>
          ))}
      </div>

        <div className="prose prose-slate prose-lg max-w-none text-slate-700 dark:prose-invert dark:text-slate-300">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Why Convert WebP to PNG?
          </h2>
          <p>
            Many websites now serve images as WebP, so saved logos, icons, and
            graphics often arrive as <strong>.webp</strong> files. Design
            tools, document editors, and older software frequently handle PNG
            more reliably, and PNG keeps the{" "}
            <strong>transparent background</strong> that JPG would destroy.
            Converting WebP to PNG gives you a lossless working file that
            opens almost everywhere. For background on the format, see{" "}
            <Link href="/blog/what-is-webp">What Is WebP?</Link> and{" "}
            <Link href="/blog/png-vs-jpg">PNG vs JPG</Link> for the underlying
            trade-offs.
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Transparency, Quality, and Animation
          </h2>
          <p>
            Both WebP and PNG support an alpha channel, and this converter
            preserves it, so transparent areas stay transparent. PNG output
            is lossless: the pixels are stored exactly as decoded from your
            WebP file, with no further quality loss — though conversion
            cannot restore detail that lossy WebP compression already
            discarded. Animated WebP files are converted as a still image
            using the frame your browser displays, because PNG does not store
            animation. If the image is a photograph with no transparency, the{" "}
            <Link href="/webp-to-jpg">WebP to JPG converter</Link> will
            usually produce a far smaller file.
          </p>

          {/* Info Callout */}
          <div className="not-prose my-10 flex flex-col gap-4 rounded-2xl border border-blue-500/20 bg-blue-50/50 p-6 shadow-sm backdrop-blur-sm sm:flex-row sm:items-start dark:border-blue-500/20 dark:bg-blue-950/30">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/50">
              <Info
                className="h-6 w-6 text-blue-600 dark:text-blue-400"
                aria-hidden="true"
              />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-blue-950 dark:text-blue-100">
                File Size: What to Expect
              </h3>
              <p className="mt-2 text-base leading-relaxed text-blue-900 dark:text-blue-200/90">
                Lossless WebP graphics are typically roughly 20–30% smaller
                than equivalent PNG files, and lossy WebP photographs can be
                much smaller still, so your PNG will usually be{" "}
                <strong>larger than the WebP original</strong> — sometimes
                several times larger for photos. That is the normal cost of
                lossless storage. If the result is too big for your purpose,
                convert photographs to JPG instead, or reduce dimensions with
                the <Link href="/image-resizer">image resizer</Link>.
              </p>
            </div>
          </div>

          <div className="grid gap-12 sm:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                How to Convert WebP to PNG
              </h2>
              <ol className="mt-6 list-none space-y-4 text-base">
                {[
                  "Drag and drop your WebP images directly into the converter box.",
                  "Ensure PNG is selected as the output format.",
                  "Click Convert to process the files locally.",
                  "Download your new PNG images (or click Download ZIP for batches).",
                ].map((step, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-700 dark:bg-[#263956] dark:text-slate-300">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Bulk Convert Multiple WebP Files
              </h2>
              <p className="mt-6">
                Converting a set of icons or product graphics? Select them
                all, <strong>batch convert them together</strong> in one
                click, and download the PNG results as a neatly packaged ZIP
                file. Because conversion runs on your machine, there is no
                server queue slowing down your bulk conversions, and your
                images are not uploaded anywhere.
              </p>
            </div>
          </div>

          <h2 className="mt-16 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            WebP vs PNG: Which Should You Use?
          </h2>
          <p>
            Keep WebP for websites, where smaller files mean faster loading.
            Choose PNG for design work, documents, screenshots, and any
            workflow that needs transparency with maximum software support.
            You can convert back later, but keep your original files as
            masters so repeated lossy re-encoding never degrades them.
          </p>

          {/* Comparison Table */}
          <div className="not-prose my-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-[#314969] dark:bg-[#172642]/50">
            <table className="w-full text-left text-sm sm:text-base">
              <thead className="border-b border-slate-200 bg-slate-50/80 backdrop-blur-sm dark:border-[#314969] dark:bg-[#172642]/80">
                <tr>
                  <th className="px-6 py-4 font-semibold text-slate-900 dark:text-slate-100">
                    Feature
                  </th>
                  <th className="px-6 py-4 font-semibold text-slate-900 dark:text-slate-100">
                    WebP
                  </th>
                  <th className="px-6 py-4 font-semibold text-slate-900 dark:text-slate-100">
                    PNG
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-[#314969]">
                <tr className="transition-colors hover:bg-slate-50 dark:hover:bg-[#263956]/40">
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-200">
                    Typical File Size
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    Typically 20–30% smaller (lossless)
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    Larger, especially for photos
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-slate-50 dark:hover:bg-[#263956]/40">
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-200">
                    Compression Type
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    Lossy &amp; Lossless
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    Lossless only
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-slate-50 dark:hover:bg-[#263956]/40">
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-200">
                    Transparency (Alpha)
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    Supported
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    Supported — preserved here
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-slate-50 dark:hover:bg-[#263956]/40">
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-200">
                    Best Used For
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    Websites, Blogs, PageSpeed
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    Design, Logos, Screenshots, Editing
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="mt-16 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Frequently Asked Questions
          </h2>

          <div className="not-prose mt-8 space-y-4">
            {FAQS.map(({ q, a }) => (
              <details
                key={q}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:border-slate-300 dark:border-[#314969] dark:bg-[#172642]/40 dark:hover:border-slate-700"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-5 text-lg font-semibold text-slate-900 outline-none dark:text-slate-100 [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-transform duration-300 group-open:rotate-45 dark:bg-[#263956] dark:text-slate-400">
                    +
                  </span>
                </summary>
                <div className="px-6 pb-6 pt-1">
                  <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
                    {a}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>

        <nav aria-label="Related image tools" className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Related image tools
          </h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {RELATED_TOOLS.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="inline-flex min-h-11 items-center rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:border-brand-primary hover:text-brand-primary dark:border-slate-700 dark:text-slate-300"
              >
                {tool.label}
              </Link>
            ))}
          </div>
        </nav>
      </section>
    </div>
  );
}
