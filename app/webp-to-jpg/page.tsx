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
const PAGE_URL = `${SITE_URL}/webp-to-jpg`;

export const metadata: Metadata = {
  title: "WebP to JPG Converter – Convert WebP to JPG Online Free",
  description:
    "Convert WebP images to JPG in your browser when a form, app, or older program will not accept WebP. Batch convert files, adjust quality, and download individually or as a ZIP.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "WebP to JPG Converter – Convert WebP to JPG Online Free",
    description:
      "Convert WebP images to universally accepted JPG files in your browser. Transparent areas are flattened onto a white background.",
    url: PAGE_URL,
    siteName: "ConvertImageNow",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "WebP to JPG Converter – Browser-Based",
    description:
      "Batch convert WebP images to JPG in your browser, with adjustable quality and ZIP downloads.",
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
    title: "Works on Your Device",
    desc: "Once the page has loaded, conversion happens entirely on your device's local memory.",
  },
  {
    icon: Layers,
    title: "Batch ZIP Downloads",
    desc: "Add multiple WebP files and download JPG results individually or as a ZIP. Practical capacity depends on your device and browser memory.",
  },
];

const FAQS = [
  {
    q: "Why would I convert WebP to JPG?",
    a: "WebP is excellent for websites, but some upload forms, older desktop programs, printers, and email workflows still reject it or expect JPG. Converting to JPG gives you the most widely accepted image format for sharing, documents, and uploads outside the web.",
  },
  {
    q: "What happens to transparency when converting WebP to JPG?",
    a: "JPG does not support transparency, so transparent areas of your WebP image are flattened onto a solid white background during conversion. If you need to keep transparency, convert to PNG instead using the WebP to PNG converter.",
  },
  {
    q: "Will the JPG file be larger than the WebP original?",
    a: "Often, yes. Lossy WebP photographs are typically roughly 25–35% smaller than equivalent JPG files at comparable visual quality, so converting back to JPG usually increases file size. The actual result depends on the image and the quality setting you choose.",
  },
  {
    q: "Will converting WebP to JPG reduce image quality?",
    a: "Both formats commonly use lossy compression, so converting involves re-encoding and can introduce additional artifacts, especially at low quality settings. Use a high quality setting such as 85–95 and compare the result before replacing your original.",
  },
  {
    q: "Can I batch convert multiple WebP files to JPG at once?",
    a: "Yes. Select multiple WebP images, convert them together in one action, and download the JPG results individually or grouped as a ZIP archive. Practical batch size depends on your device and browser memory.",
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
  name: "WebP to JPG Converter",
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
    "Free, browser-based utility to convert WebP images to JPG locally without server uploads, for forms, apps, and software that do not accept WebP.",
  url: PAGE_URL,
  featureList: [
    "WebP to JPG conversion in the browser",
    "Batch processing with ZIP download",
    "Adjustable JPG quality",
    "Transparency flattened onto a white background",
    "No server upload, account or watermark",
  ],
};

const RELATED_TOOLS = [
  { href: "/webp-to-png", label: "WebP to PNG converter" },
  { href: "/jpg-to-webp", label: "JPG to WebP converter" },
  { href: "/png-to-jpg", label: "PNG to JPG converter" },
  { href: "/converter", label: "Universal image converter" },
  { href: "/image-compressor", label: "Image compressor" },
  { href: "/image-resizer", label: "Image resizer" },
];

export default function WebpToJpgPage() {
  return (
    <div className="container-page relative overflow-hidden pb-24 pt-16 sm:pb-32 sm:pt-24">
      <ToolBreadcrumbs label="WebP to JPG Converter" href="/webp-to-jpg" />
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
            Maximum Compatibility
          </span>
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
          WebP to JPG Converter
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300 sm:text-xl">
          Convert WebP images to JPG in your browser — the format every form,
          app, and older program accepts. Adjust quality, batch convert, and
          download individually or as a ZIP.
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
        <ImageConverter initialFormat="jpg" />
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
            Why Convert WebP to JPG?
          </h2>
          <p>
            WebP is now the standard image format on many websites, which is
            why so many saved images end in <strong>.webp</strong>. The
            problem starts when you try to use that file somewhere else: a
            job portal, government form, marketplace listing, or older photo
            editor may reject WebP and ask for JPG instead. Converting to JPG
            trades WebP&apos;s smaller file size for{" "}
            <strong>universal compatibility</strong> — JPG opens on
            practically every device, app, and upload form. For background on
            the format itself, see{" "}
            <Link href="/blog/what-is-webp">What Is WebP?</Link> and{" "}
            <Link href="/blog/jpg-vs-webp">JPG vs WebP compared</Link>.
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            What Happens to Transparency and Animation?
          </h2>
          <p>
            JPG has no transparency channel. If your WebP image has
            transparent areas — common for logos and product cut-outs — this
            converter flattens them onto a{" "}
            <strong>solid white background</strong>, so the result looks
            correct on white pages and documents. If you need to keep the
            transparent background, use the{" "}
            <Link href="/webp-to-png">WebP to PNG converter</Link> instead.
            Animated WebP files are converted as a still image using the
            frame your browser displays; the animation itself is not carried
            into JPG, which cannot store animation.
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
                File Size and Quality: What to Expect
              </h3>
              <p className="mt-2 text-base leading-relaxed text-blue-900 dark:text-blue-200/90">
                Lossy WebP photographs are typically roughly 25–35% smaller
                than equivalent JPG files, so your JPG will usually be{" "}
                <strong>larger than the WebP original</strong> — that is
                normal, not a fault. Because both formats use lossy
                compression, re-encoding can add minor artifacts; a quality
                setting of 85–95 keeps the change hard to see. Compare the
                output size and appearance before deleting the original.
              </p>
            </div>
          </div>

          <div className="grid gap-12 sm:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                How to Convert WebP to JPG
              </h2>
              <ol className="mt-6 list-none space-y-4 text-base">
                {[
                  "Drag and drop your WebP images directly into the converter box.",
                  "Ensure JPG is selected as the output format.",
                  "Adjust the quality slider (85–95 suits most photographs).",
                  "Click Convert to process the files locally.",
                  "Download your new JPG images (or click Download ZIP for batches).",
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
                Downloaded a whole gallery of WebP images? Select them all,{" "}
                <strong>batch convert them together</strong> in one click, and
                download the JPG results as a neatly packaged ZIP file.
                Because conversion runs on your machine, there is no server
                queue slowing down your bulk conversions, and your images are
                not uploaded anywhere.
              </p>
            </div>
          </div>

          <h2 className="mt-16 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            WebP vs JPG: Which Should You Use?
          </h2>
          <p>
            Keep WebP for websites, where smaller files mean faster loading.
            Choose JPG when the destination is an upload form, document,
            email, print workflow, or older software. Converting back to JPG
            later is always possible with the{" "}
            <Link href="/jpg-to-webp">JPG to WebP converter</Link> in reverse,
            but each lossy re-encode can soften the image slightly, so keep
            your original files as masters.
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
                    JPG (JPEG)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-[#314969]">
                <tr className="transition-colors hover:bg-slate-50 dark:hover:bg-[#263956]/40">
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-200">
                    Typical Photo File Size
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    Typically 25–35% smaller
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                    Baseline / Standard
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
                    Lossy only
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
                    Not supported — flattened to white here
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
                    Forms, Documents, Email, Print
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
