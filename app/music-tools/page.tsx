import type { Metadata } from "next";
import Link from "next/link";
const url = "https://convertimagenow.com/music-tools";
export const metadata: Metadata = {
  title: "Free Music Tools: Metronome, BPM & Delay Calculator | ConvertImageNow",
  description: "Explore four free browser-based music tools: online metronome, tap tempo BPM counter, BPM-to-milliseconds delay calculator and music timing calculator.",
  alternates: { canonical: url },
  openGraph: {
    title: "Free Online Music Tools | ConvertImageNow",
    description: "Set a practice tempo, tap a song's BPM, calculate tempo-synced delay and work out beat or bar duration.",
    url, siteName: "ConvertImageNow", type: "website",
  },
  twitter: {
    card: "summary",
    title: "Free Online Music Tools | ConvertImageNow",
    description: "Set a practice tempo, tap a song's BPM, calculate tempo-synced delay and work out beat or bar duration.",
  },
};
const tools = [
 {href:"/online-metronome",title:"Online Metronome",desc:"Set BPM, time signatures and beat subdivisions with an accented metronome."},
 {href:"/delay-time-calculator",title:"Delay Time Calculator",desc:"Convert BPM into millisecond delay times for quarter, dotted, eighth and triplet notes."},
 {href:"/bpm-counter",title:"BPM Counter / Tap Tempo",desc:"Tap along to a song and estimate its beats per minute from recent intervals."},
 {href:"/bpm-calculator",title:"BPM Calculator",desc:"Calculate beat duration, note timing, bar length and total music duration."}
];
const schema={"@context":"https://schema.org","@type":"CollectionPage","name":"Free Online Music Tools","url":url,"description":"Browser-based music timing and tempo utilities.","mainEntity":{"@type":"ItemList","itemListElement":tools.map((t,i)=>({"@type":"ListItem",position:i+1,name:t.title,url:"https://convertimagenow.com"+t.href,description:t.desc}))}};
export default function MusicToolsPage(){return <main className="container-page py-12 sm:py-16"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><div className="mx-auto max-w-3xl text-center"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#70aaff]">ConvertImageNow · Music Tools</p><h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Free Online Music Tools</h1><p className="mt-4 leading-7 text-slate-300">A practical set of browser-based tools for musicians, producers, DJs and audio editors. Tap a tempo, keep time, calculate beat lengths and find tempo-synced delay settings.</p></div><div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">{tools.map((tool,i)=><Link key={tool.href} href={tool.href} className="group rounded-2xl border border-[#314969] bg-[#172642] p-6 transition hover:-translate-y-1 hover:border-[#398BFF]"><span className="text-xs font-semibold text-[#70aaff]">MUSIC TOOL 0{i+1}</span><h2 className="mt-3 text-xl font-bold text-white group-hover:text-[#9cc5ff]">{tool.title}</h2><p className="mt-2 text-sm leading-6 text-slate-300">{tool.desc}</p><span className="mt-5 inline-block text-sm font-semibold text-[#70aaff]">Open tool →</span></Link>)}</div><section className="mx-auto mt-12 max-w-3xl space-y-4 text-sm leading-7 text-slate-300"><h2 className="text-xl font-bold text-white">Music timing tools in one place</h2><p>Tempo is commonly measured in beats per minute (BPM). A reliable tempo reference helps musicians practise consistently, producers synchronize delay effects and editors estimate the duration of a musical passage.</p><p>These utilities use the tempo and rhythmic values you provide. They run in your browser without an account. Actual audio timing can vary with performance, swing, tempo automation, device scheduling and browser background limitations.</p><h2 className="pt-3 text-xl font-bold text-white">Which tool should I use?</h2><p>Use the metronome to practise to a steady pulse, the BPM counter to estimate a track's tempo by tapping, the delay calculator to convert tempo into milliseconds, and the BPM calculator to work out beat and bar durations.</p></section></main>}
