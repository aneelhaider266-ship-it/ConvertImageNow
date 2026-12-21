import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from "@/lib/metadata";
import ToolBreadcrumbs from "@/components/ToolBreadcrumbs";
import Link from "next/link";
import ImageConverter from "@/components/ImageConverter";
import { ShieldCheck, Gauge, Layers } from "lucide-react";

import { toolEntityLinks } from "@/lib/schema";

const SITE_URL = "https://convertimagenow.com";
const PAGE_URL = `${SITE_URL}/converter`;

export const metadata: Metadata = {
  title: "Free Online Image Converter | JPG, PNG, WebP & AVIF",
  description:
    "Convert JPG, PNG, WebP, and supported AVIF inputs in your browser. Export as JPG, PNG, or WebP with batch downloads.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Free Online Image Converter | ConvertImageNow",
    description:
      "Process JPG, PNG, WebP, and supported AVIF inputs in your browser. Export as JPG, PNG, or WebP.",
    url: PAGE_URL,
    siteName: "ConvertImageNow",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Online Image Converter | ConvertImageNow",
    description:
      "Browser-based conversion for JPG, PNG, WebP, and supported AVIF inputs.",
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

const POINTS = [
  {
    icon: ShieldCheck,
    title: "Private browser processing",
    desc: "Supported conversions run locally in your browser, so your files do not need to be uploaded to a conversion server.",
  },
  {
    icon: Gauge,
    title: "Quality controls",
    desc: "Choose an output format and adjust quality when available to balance visual quality and file size.",
  },
  {
    icon: Layers,
    title: "Batch conversion",
    desc: "Upload multiple supported images and download converted files individually or together as a ZIP archive.",
  },
];

const FAQS = [
  {
    q: "Is ConvertImageNow free?",
    a: "Yes. ConvertImageNow provides free browser-based image conversion for supported formats without requiring registration.",
  },
  {
    q: "Are my images uploaded to any server?",
    a: "Supported conversions are processed locally in your browser. Check the privacy policy for complete information about data handling.",
  },
  {
    q: "Can I convert multiple images at once?",
    a: "Yes. Add multiple supported images to the queue. The browser processes them sequentially, and you can download results individually or together as a ZIP archive.",
  },
  {
    q: "Does the converter work on mobile?",
    a: "The site is responsive and can be used in modern desktop and mobile browsers. Available input formats depend on browser support.",
  },
];

const WEB_APP_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  ...toolEntityLinks(PAGE_URL),
  name: "ConvertImageNow Online Image Converter",
  url: PAGE_URL,
  featureList: [
    "Batch conversion with ZIP download",
    "JPG, PNG, WebP and supported AVIF input",
    "JPG, PNG and WebP output with quality controls",
    "Files processed locally in the browser, no account or watermark",
  ],
  applicationCategory: "MultimediaApplication",
  operatingSystem: "All",
  browserRequirements: "Requires HTML5 Canvas and JavaScript support",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "Free browser-based conversion for JPG, PNG, WebP, and AVIF images without server uploads.",
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

export default function ConverterPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <ToolBreadcrumbs label="Free Online Image Converter" href="/converter" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(WEB_APP_SCHEMA),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FAQ_SCHEMA),
        }}
      />

      <section className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
          Free Online Image Converter
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          Select JPG, PNG, WebP, or supported AVIF input. Choose JPG, PNG, or WebP as
          the output format, adjust quality when available, and download your files
          directly from your browser.
        </p>
      </section>

      <section
        className="mx-auto mt-10 max-w-3xl"
        aria-label="Image conversion tool"
      >
        <ImageConverter />
      </section>

      <section className="mx-auto mt-12 max-w-4xl text-left">
        <h2 className="text-2xl font-bold">Supported Input and Output Formats</h2>
        <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 dark:border-[#314969]">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead className="bg-slate-100 dark:bg-[#172642]">
              <tr>
                <th className="px-4 py-3 font-semibold">Format</th>
                <th className="px-4 py-3 font-semibold">Input</th>
                <th className="px-4 py-3 font-semibold">Output</th>
                <th className="px-4 py-3 font-semibold">Quality control</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#314969]">
              <tr><td className="px-4 py-3 font-medium">JPG / JPEG</td><td className="px-4 py-3">Yes</td><td className="px-4 py-3">Yes</td><td className="px-4 py-3">Adjustable</td></tr>
              <tr><td className="px-4 py-3 font-medium">PNG</td><td className="px-4 py-3">Yes</td><td className="px-4 py-3">Yes</td><td className="px-4 py-3">Lossless; slider disabled</td></tr>
              <tr><td className="px-4 py-3 font-medium">WebP</td><td className="px-4 py-3">Yes</td><td className="px-4 py-3">Yes</td><td className="px-4 py-3">Adjustable</td></tr>
              <tr><td className="px-4 py-3 font-medium">AVIF</td><td className="px-4 py-3">Where browser decoding is supported</td><td className="px-4 py-3">No</td><td className="px-4 py-3">Convert to JPG, PNG or WebP</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
          AVIF input depends on your browser’s ability to decode the file. JPG and WebP use the quality control; PNG uses lossless output. Large images and large batches require more device memory, so reduce the batch size if your browser slows down or runs out of memory.
        </p>
      </section>

      <section className="mx-auto mt-16 max-w-4xl">
        <h2 className="text-2xl font-bold">
          How to Convert an Image Online
        </h2>

        <ol className="mt-5 list-decimal space-y-3 pl-6 leading-7 text-slate-700 dark:text-slate-300">
          <li>Upload one or more supported image files.</li>
          <li>Choose JPG, PNG, or WebP as the output format.</li>
          <li>Adjust the quality setting when available.</li>
          <li>Convert and download your images individually or as a ZIP file.</li>
        </ol>
      </section>

      <section className="mx-auto mt-14 max-w-4xl space-y-6 text-left text-slate-700 dark:text-slate-300">
        <h2 className="text-2xl font-bold">
          Private Browser-Based Image Conversion
        </h2>

        <p className="leading-7">
          ConvertImageNow is a browser-based image converter for common image
          conversion tasks. Supported files are processed locally in your
          browser, so they do not need to be uploaded to a remote conversion
          server.
        </p>

        <p className="leading-7">
          You can use the tool to change supported image formats, prepare files for
          websites and social media, and create smaller copies when suitable.
          Actual output size depends on the original image, dimensions, format,
          and quality setting.
        </p>

        <h2 className="text-2xl font-bold">
          Which Image Format Should You Choose?
        </h2>

        <p className="leading-7">
          JPG is commonly used for photographs, PNG is useful for transparency
          and sharp graphics, WebP is a practical choice for modern websites,
          and AVIF can provide efficient compression when it fits your
          browser and workflow requirements.
        </p>

        <p className="leading-7">
          Learn more in our{" "}
          <Link
            href="/blog/best-image-formats-explained"
            className="font-medium text-brand-primary underline underline-offset-4"
          >
            guide to image formats
          </Link>{" "}
          and{" "}
          <Link
            href="/blog/png-vs-jpg"
            className="font-medium text-brand-primary underline underline-offset-4"
          >
            PNG vs JPG comparison
          </Link>
          .
        </p>

        <h2 className="text-2xl font-bold">
          How to Make an Image File Smaller
        </h2>

        <p className="leading-7">
          To reduce an image file size, choose suitable dimensions, select an
          efficient format, and use moderate compression. Read our guide on{" "}
          <Link
            href="/blog/how-to-make-image-file-smaller"
            className="font-medium text-brand-primary underline underline-offset-4"
          >
            how to make an image file smaller
          </Link>{" "}
          for more practical advice.
        </p>

        <h2 className="text-2xl font-bold">
          Frequently Asked Questions
        </h2>

        <div className="space-y-6">
          {FAQS.map(({ q, a }) => (
            <div key={q}>
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                {q}
              </h3>
              <p className="mt-2 leading-7 text-slate-600 dark:text-slate-400">
                {a}
              </p>
            </div>
          ))}
        </div>
      </section>

      <nav aria-label="Related image tools" className="mx-auto mt-16 max-w-4xl">
        <h2 className="text-2xl font-bold">Related image tools</h2>
        <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">
          Need a specific conversion or a smaller file? These free browser-based
          tools handle the most common next steps.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {[
            { href: "/png-to-jpg", label: "PNG to JPG converter" },
            { href: "/jpg-to-png", label: "JPG to PNG converter" },
            { href: "/jpg-to-webp", label: "JPG to WebP converter" },
            { href: "/webp-to-jpg", label: "WebP to JPG converter" },
            { href: "/webp-to-png", label: "WebP to PNG converter" },
            { href: "/avif-to-jpg", label: "AVIF to JPG converter" },
            { href: "/image-compressor", label: "Image compressor" },
            { href: "/image-resizer", label: "Image resizer" },
          ].map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="inline-flex min-h-11 items-center rounded-full border border-slate-300 px-4 py-2 text-sm font-medium hover:border-brand-primary hover:text-brand-primary dark:border-slate-700"
            >
              {tool.label}
            </Link>
          ))}
        </div>
      </nav>

      <section className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-3">
        {POINTS.map((point) => (
          <div
            key={point.title}
            className="rounded-2xl border border-slate-200 p-6 dark:border-slate-800"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
              <point.icon size={20} aria-hidden="true" />
            </span>

            <h3 className="mt-4 font-semibold">{point.title}</h3>

            <p className="mt-1.5 text-sm leading-6 text-slate-600 dark:text-slate-400">
              {point.desc}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
