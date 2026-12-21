import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from "@/lib/metadata";
import { faqPageSchema } from "@/lib/schema";
import {
  Zap,
  Lock,
  Globe2,
  CheckCircle2,
  UserX,
  Layers,
  Smartphone,
} from "lucide-react";

const SITE_URL = "https://convertimagenow.com";
const PAGE_URL = `${SITE_URL}/features`;

export const metadata: Metadata = {
  title: "ConvertImageNow Features | Browser-Based Tools",
  description:
    "Explore browser-based image conversion, adjustable output quality, batch downloads, and supported formats.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "ConvertImageNow Features | Browser-Based Tools",
    description:
      "Discover how supported image files are processed in your browser and how the available tools work.",
    url: PAGE_URL,
    siteName: "ConvertImageNow",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "ConvertImageNow Features | Browser-Based Tools",
    description:
      "Browser-based processing, batch downloads, and no account requirement.",
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

const FEATURES = [
  {
    icon: Zap,
    title: "Browser-Based Processing",
    desc: "Selected image files are processed in your browser rather than sent to a conversion server. Processing time depends on your device and image size.",
  },
  {
    icon: Lock,
    title: "Privacy First",
    desc: "Selected image files are processed locally for supported conversions. The website still makes normal requests and may collect limited technical data as described in the Privacy Policy.",
  },
  {
    icon: Globe2,
    title: "Browser Based",
    desc: "No separate desktop software is required. Supported conversions use browser image decoding and Canvas APIs.",
  },
  {
    icon: CheckCircle2,
    title: "Free to Use",
    desc: "Use the listed tools without creating an account. Practical batch capacity depends on your device and browser memory.",
  },
  {
    icon: UserX,
    title: "No Registration",
    desc: "Skip the sign-up forms. Open the converter and start working immediately.",
  },
  {
    icon: Layers,
    title: "Batch Processing",
    desc: "Select multiple supported files. The converter processes queued images sequentially and offers individual downloads or ZIP export.",
  },
  {
    icon: Smartphone,
    title: "Cross Platform",
    desc: "The interface is responsive across desktop and mobile screen sizes. Available formats depend on browser support.",
  },
];

const FEATURES_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "ConvertImageNow Core Features",
  url: PAGE_URL,
  description:
    "Features of the ConvertImageNow browser-based image conversion tools.",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: FEATURES.map((f, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: f.title,
      description: f.desc,
    })),
  },
};

const FAQS = [
  {
    q: "Are my images uploaded to a server?",
    a: "No. For supported conversions, your browser decodes the image, draws it to a canvas, and encodes the output on your own device. The selected image data is not sent to a ConvertImageNow conversion server, so there is no uploaded copy to store or delete afterwards.",
  },
  {
    q: "Which image formats can I convert?",
    a: "The converter accepts JPG, PNG, WebP, and AVIF images as input and exports JPG, PNG, or WebP. HEIC, TIFF, and other formats are not accepted; the tool tells you clearly when a file type is unsupported instead of failing silently.",
  },
  {
    q: "Is there a file-size or batch limit?",
    a: "There is no account-based quota. Practical limits come from your device: images above 40 megapixels are rejected to protect the browser tab, and large batches depend on available memory because files are processed one at a time on your device.",
  },
  {
    q: "Do converted images have a watermark?",
    a: "No. Downloads contain only your converted image, with no added ConvertImageNow watermark, and no registration is required to use the tools or download results individually or as a ZIP archive.",
  },
];

export default function FeaturesPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FEATURES_SCHEMA),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqPageSchema(FAQS, PAGE_URL)),
        }}
      />

      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Built for speed, privacy, and simplicity
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          Every part of ConvertImageNow is designed around one idea: your
          images are yours, and converting them shouldn&apos;t cost you
          anything — money, time, or privacy.
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-slate-200 bg-white/70 p-6 transition-shadow hover:shadow-md dark:border-[#314969] dark:bg-[#172642]/70"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
              <f.icon size={20} />
            </span>
            <h2 className="mt-4 font-semibold">{f.title}</h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              {f.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-16 max-w-2xl space-y-6 text-left text-slate-700 dark:text-slate-300">
        <h2 className="text-2xl font-bold">Why speed and privacy go together</h2>
        <p>
          Some online converters upload files for remote processing. ConvertImageNow uses browser APIs for supported conversions, so selected image data does not need to be sent to a conversion server. Processing time depends on the file, browser, and device.
        </p>
        <p>
          You can add multiple supported files to the queue, but practical batch size depends on image dimensions, browser memory, and the device. The current converter processes files sequentially and does not require an account.
        </p>

        <h2 className="text-2xl font-bold">No catches, no hidden costs</h2>
        <p>
          The listed converter tools are free to use and do not require an account. Converted downloads do not include an added ConvertImageNow watermark. Browser and device limits still apply to large images and batches.
        </p>
      </div>

      <div className="mx-auto mt-16 max-w-3xl space-y-10 text-left text-slate-700 dark:text-slate-300">
        <section>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">How local conversion actually works</h2>
          <p className="mt-3 leading-relaxed">
            When you select an image, the whole pipeline runs inside your browser tab. First, the browser decodes the file using its built-in image support. Next, the decoded image is drawn onto a canvas at its original pixel dimensions. Finally, the canvas is re-encoded into the output format you chose, at the quality you set, and offered as a download. At no point in that pipeline does the selected image data travel to a conversion server.
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-6 leading-relaxed">
            <li><strong>Decode:</strong> your browser reads the JPG, PNG, WebP, or AVIF file locally. Unsupported or corrupt files are rejected with a visible error.</li>
            <li><strong>Process:</strong> the image is drawn to a canvas. For JPG output, transparent areas are flattened onto a white background because JPG has no transparency.</li>
            <li><strong>Encode:</strong> the canvas is exported as JPG, PNG, or WebP. The tool reports the actual output format and dimensions, and whether the file became smaller or larger.</li>
            <li><strong>Download:</strong> save files one by one, or export the whole batch as a single ZIP archive.</li>
          </ol>
          <p className="mt-3 leading-relaxed">
            Because the output is a freshly encoded image rather than a copy of the original file, metadata such as EXIF camera data is not carried into the converted result. A safety guard also rejects images above 40 megapixels, which protects your browser tab from crashing on exceptionally large files.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Supported formats</h2>
          <p className="mt-3 leading-relaxed">
            The converter reads four common web and camera-adjacent formats and writes the three formats most websites, apps, and upload forms accept. AVIF is input-only: you can convert an AVIF image to JPG, PNG, or WebP, but the tool does not export AVIF. HEIC and TIFF files are not accepted.
          </p>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 dark:border-[#314969]">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-100 dark:bg-[#172642]">
                  <th className="px-4 py-3 font-semibold">Format</th>
                  <th className="px-4 py-3 font-semibold">Input</th>
                  <th className="px-4 py-3 font-semibold">Output</th>
                  <th className="px-4 py-3 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-200 dark:border-[#314969]"><td className="px-4 py-3 font-semibold">JPG</td><td className="px-4 py-3">Yes</td><td className="px-4 py-3">Yes</td><td className="px-4 py-3">Adjustable quality; transparency flattened to white</td></tr>
                <tr className="border-t border-slate-200 dark:border-[#314969]"><td className="px-4 py-3 font-semibold">PNG</td><td className="px-4 py-3">Yes</td><td className="px-4 py-3">Yes</td><td className="px-4 py-3">Lossless; keeps transparency</td></tr>
                <tr className="border-t border-slate-200 dark:border-[#314969]"><td className="px-4 py-3 font-semibold">WebP</td><td className="px-4 py-3">Yes</td><td className="px-4 py-3">Yes</td><td className="px-4 py-3">Adjustable quality; keeps transparency</td></tr>
                <tr className="border-t border-slate-200 dark:border-[#314969]"><td className="px-4 py-3 font-semibold">AVIF</td><td className="px-4 py-3">Yes</td><td className="px-4 py-3">No</td><td className="px-4 py-3">Convert AVIF to JPG, PNG, or WebP</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Batch conversion and ZIP downloads</h2>
          <p className="mt-3 leading-relaxed">
            You can queue multiple supported files in one session. The converter processes them sequentially — one image at a time — which keeps memory use predictable on phones and older laptops. Each result shows its real output format, dimensions, and size change, so you can spot a file that grew instead of shrank before downloading it. When the batch finishes, download everything as one ZIP archive or save individual files. Duplicate filenames inside the ZIP are renamed automatically so nothing is overwritten.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">What privacy-first means here, specifically</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed">
            <li>Selected image files are processed in your browser and are not uploaded to a ConvertImageNow conversion server.</li>
            <li>No account or registration is required, so conversions are not tied to a user profile.</li>
            <li>Converted downloads carry no added watermark.</li>
            <li>Re-encoding means original EXIF metadata is not copied into the output file.</li>
            <li>Like any website, the pages themselves make normal requests and may collect limited technical data, as described in the Privacy Policy. That is separate from your image files, which stay on your device.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Local processing vs upload-based converters</h2>
          <p className="mt-3 leading-relaxed">
            Many online converters work by uploading your file to their servers, converting it there, and sending the result back. That model can be convenient, but it means a copy of your image exists on someone else&apos;s computer, under their retention policy. Local processing trades server power for control: your device does the work, and the file never leaves it.
          </p>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 dark:border-[#314969]">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-100 dark:bg-[#172642]">
                  <th className="px-4 py-3 font-semibold"></th>
                  <th className="px-4 py-3 font-semibold">ConvertImageNow (local)</th>
                  <th className="px-4 py-3 font-semibold">Typical upload-based converter</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-200 dark:border-[#314969]"><td className="px-4 py-3 font-semibold">Where conversion happens</td><td className="px-4 py-3">In your browser, on your device</td><td className="px-4 py-3">On the provider&apos;s servers</td></tr>
                <tr className="border-t border-slate-200 dark:border-[#314969]"><td className="px-4 py-3 font-semibold">Copy of your image elsewhere</td><td className="px-4 py-3">No conversion-server copy is created</td><td className="px-4 py-3">Uploaded copy held under the provider&apos;s policy</td></tr>
                <tr className="border-t border-slate-200 dark:border-[#314969]"><td className="px-4 py-3 font-semibold">Account required</td><td className="px-4 py-3">No</td><td className="px-4 py-3">Varies; often required for larger batches</td></tr>
                <tr className="border-t border-slate-200 dark:border-[#314969]"><td className="px-4 py-3 font-semibold">Batch limits</td><td className="px-4 py-3">Your device memory and the 40-megapixel guard</td><td className="px-4 py-3">Provider quotas and file-size caps</td></tr>
                <tr className="border-t border-slate-200 dark:border-[#314969]"><td className="px-4 py-3 font-semibold">Speed depends on</td><td className="px-4 py-3">Your device and image size</td><td className="px-4 py-3">Upload speed and server queue</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="faq">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Frequently asked questions</h2>
          <div className="mt-4 space-y-3">
            {FAQS.map((faq) => (
              <details key={faq.q} className="group rounded-xl border border-slate-200 bg-white/70 p-4 dark:border-[#314969] dark:bg-[#172642]">
                <summary className="cursor-pointer list-none font-semibold text-slate-900 dark:text-white">{faq.q}<span className="float-right text-blue-500 dark:text-blue-300 group-open:rotate-45">+</span></summary>
                <p className="mt-3 text-sm leading-7">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
