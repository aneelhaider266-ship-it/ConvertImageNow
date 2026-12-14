import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

const url = "https://convertimagenow.com/music-tools";

export const metadata: Metadata = {
  title: "Free Music Tools: Metronome, BPM & Delay | ConvertImageNow",
  description: "Explore four free browser-based music tools: online metronome, tap tempo BPM counter, BPM-to-milliseconds delay calculator and music timing calculator.",
  alternates: { canonical: url },
  openGraph: {
    title: "Free Online Music Tools | ConvertImageNow",
    description: "Set a practice tempo, tap a song's BPM, calculate tempo-synced delay and work out beat or bar duration.",
    url, siteName: "ConvertImageNow", type: "website",
    images: [{ url: "/music-tools-overview.png", width: 1536, height: 1024, alt: "Overview of ConvertImageNow music tools" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Online Music Tools | ConvertImageNow",
    description: "Set a practice tempo, tap a song's BPM, calculate tempo-synced delay and work out beat or bar duration.",
    images: ["/music-tools-overview.png"],
  },
};

const tools = [
  { href: "/online-metronome", title: "Online Metronome", desc: "Set BPM, time signatures and beat subdivisions with an accented metronome.", use: "Practise timing, scales, passages and steady rhythm." },
  { href: "/delay-time-calculator", title: "Delay Time Calculator", desc: "Convert BPM into millisecond delay times for quarter, dotted, eighth and triplet notes.", use: "Find tempo-synced delay settings for audio effects." },
  { href: "/bpm-counter", title: "BPM Counter / Tap Tempo", desc: "Tap along to a song and estimate its beats per minute from recent intervals.", use: "Estimate a track's tempo without uploading or analysing audio." },
  { href: "/bpm-calculator", title: "BPM Calculator", desc: "Calculate beat duration, note timing, bar length and total music duration.", use: "Estimate section length for practice, arranging and editing." },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Free Online Music Tools",
  url,
  description: "Browser-based music timing and tempo utilities.",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: tools.map((tool, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: tool.title,
      url: "https://convertimagenow.com" + tool.href,
      description: tool.desc,
    })),
  },
};

export default function MusicToolsPage() {
  return (
    <div className="container-page py-12 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#70aaff]">ConvertImageNow · Music Tools</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Free Online Music Tools</h1>
        <p className="mt-4 leading-7 text-slate-300">Use practical browser-based tools for tempo, rhythm and music timing. Whether you are practising an instrument, producing a track, setting an audio delay or estimating a song’s duration, choose the calculator that fits the task.</p>
      </div>

      <div className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-2xl border border-[#314969] bg-[#101B33]"><Image src="/music-tools-overview.png" alt="Overview of four browser-based music tools for metronome, delay timing, BPM counting and BPM calculation" width={1536} height={1024} priority className="h-auto w-full object-cover" sizes="(max-width: 768px) 100vw, 1024px" /></div>

      <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
        {tools.map((tool, index) => (
          <Link key={tool.href} href={tool.href} className="group rounded-2xl border border-[#314969] bg-[#172642] p-6 transition hover:-translate-y-1 hover:border-[#398BFF]">
            <span className="text-xs font-semibold text-[#70aaff]">MUSIC TOOL 0{index + 1}</span>
            <h2 className="mt-3 text-xl font-bold text-white group-hover:text-[#9cc5ff]">{tool.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">{tool.desc}</p>
            <p className="mt-3 text-xs leading-5 text-slate-400">{tool.use}</p>
            <span className="mt-5 inline-block text-sm font-semibold text-[#70aaff]">Open tool →</span>
          </Link>
        ))}
      </div>

      <section className="mx-auto mt-12 max-w-3xl space-y-4 text-sm leading-7 text-slate-300">
        <h2 className="text-xl font-bold text-white">Understanding BPM and music timing</h2>
        <p>Beats per minute (BPM) describes the tempo of music. A tempo of 60 BPM means one beat per second, while 120 BPM means two beats per second. The length of a quarter-note beat in milliseconds is calculated by dividing 60,000 by the BPM. This basic relationship is useful for practice, arranging, audio editing and tempo-synchronised effects.</p>
        <p>Time signatures describe how beats are grouped into measures. A 4/4 measure contains four quarter-note beats, while 3/4 contains three. Subdivisions split a beat into smaller, evenly spaced parts: eighth notes divide a quarter-note beat in two, and sixteenth notes divide it in four. Dotted notes and triplets provide additional rhythmic durations for delay calculations.</p>
        <h2 className="pt-3 text-xl font-bold text-white">Which music tool should you use?</h2>
        <p>Choose the <Link className="font-semibold text-[#70aaff] hover:underline" href="/online-metronome">online metronome</Link> to hear a steady pulse and practise subdivisions. Use the <Link className="font-semibold text-[#70aaff] hover:underline" href="/bpm-counter">BPM counter</Link> to estimate a song’s tempo by tapping along. The <Link className="font-semibold text-[#70aaff] hover:underline" href="/delay-time-calculator">delay time calculator</Link> converts BPM into millisecond note values for audio effects. The <Link className="font-semibold text-[#70aaff] hover:underline" href="/bpm-calculator">BPM calculator</Link> estimates note, bar and multi-bar durations.</p>
        <h2 className="pt-3 text-xl font-bold text-white">Browser-based and privacy-conscious</h2>
        <p>These tools run in your browser and do not require an account or an audio upload. The BPM counter uses the taps you provide rather than listening to a recording. Results are calculations or estimates based on the values entered; actual performance timing can change with tempo automation, swing, rubato, repeats, device scheduling and browser background restrictions.</p>
      </section>

      <section className="mx-auto mt-10 max-w-3xl space-y-3">
        <h2 className="text-xl font-bold text-white">Music tools FAQs</h2>
        <details className="rounded-xl border border-[#314969] bg-[#172642]/60 p-4"><summary className="cursor-pointer font-medium text-white">Are these music tools free to use?</summary><p className="mt-2 text-sm leading-6 text-slate-300">Yes. The four tools are available in the browser without an account or payment.</p></details>
        <details className="rounded-xl border border-[#314969] bg-[#172642]/60 p-4"><summary className="cursor-pointer font-medium text-white">Do I need to upload a song?</summary><p className="mt-2 text-sm leading-6 text-slate-300">No. The BPM counter works from manual taps, and the calculators use the tempo and rhythmic values you enter.</p></details>
        <details className="rounded-xl border border-[#314969] bg-[#172642]/60 p-4"><summary className="cursor-pointer font-medium text-white">Can I use the results in music software?</summary><p className="mt-2 text-sm leading-6 text-slate-300">Yes. You can use the calculated BPM or millisecond values as references when configuring a DAW, metronome or delay effect.</p></details>
      </section>
    </div>
  );
}
