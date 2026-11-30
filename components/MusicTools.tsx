"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Activity, Calculator, Clock3, Music2, Play, RotateCcw, Square, Volume2, VolumeX } from "lucide-react";

type ToolVariant = "metronome" | "delay" | "counter" | "calculator";

const panel = "rounded-2xl border border-[#314969] bg-[#172642] p-5 sm:p-7";
const field = "mt-2 w-full rounded-xl border border-[#3b5274] bg-[#101B33] px-4 py-3 text-base text-white outline-none transition focus:border-[#398BFF] focus:ring-2 focus:ring-[#398BFF]/20";
const primary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#398BFF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50";

const NOTE_VALUES: Record<string, number> = {
  "Whole note": 4, "Half note": 2, "Quarter note": 1, "Dotted quarter": 1.5,
  "Eighth note": 0.5, "Dotted eighth": 0.75, "Eighth-note triplet": 1 / 3,
  "Sixteenth note": 0.25, "Dotted sixteenth": 0.375, "Sixteenth-note triplet": 1 / 6,
};

function NumberField({ label, value, onChange, min = 1, max = 999 }: {label: string; value: number; onChange: (v: number) => void; min?: number; max?: number}) {
  return <label className="block text-sm font-medium text-slate-300">{label}<input className={field} type="number" min={min} max={max} value={value} onChange={(e) => onChange(Math.min(max, Math.max(min, Number(e.target.value) || min)))} /></label>;
}

function Metronome() {
  const [bpm, setBpm] = useState(120);
  const [beatsPerBar, setBeatsPerBar] = useState(4);
  const [subdivision, setSubdivision] = useState(1);
  const [running, setRunning] = useState(false);
  const [sound, setSound] = useState(true);
  const [beat, setBeat] = useState(0);
  const audio = useRef<AudioContext | null>(null);
  const beatRef = useRef(0);

  const click = useCallback((accent: boolean) => {
    if (!sound || !audio.current) return;
    const ctx = audio.current;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = accent ? 1150 : 780;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(accent ? 0.22 : 0.12, ctx.currentTime + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.065);
    oscillator.connect(gain); gain.connect(ctx.destination);
    oscillator.start(); oscillator.stop(ctx.currentTime + 0.07);
  }, [sound]);

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      const next = beatRef.current;
      setBeat(next);
      click(next === 0);
      beatRef.current = (next + 1) % beatsPerBar;
    }, 60000 / bpm / subdivision);
    return () => window.clearInterval(interval);
  }, [running, bpm, beatsPerBar, subdivision, click]);

  const start = async () => {
    if (running) { setRunning(false); return; }
    const Ctx = window.AudioContext;
    if (Ctx) {
      if (!audio.current) audio.current = new Ctx();
      if (audio.current.state === "suspended") await audio.current.resume();
    }
    beatRef.current = 0; setBeat(0); setRunning(true);
  };

  return <div className="space-y-6">
    <div className={panel}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><p className="text-sm text-slate-400">Current tempo</p><div className="mt-1 flex items-baseline gap-2"><span className="text-5xl font-bold tabular-nums text-white">{bpm}</span><span className="text-lg text-slate-400">BPM</span></div></div>
        <button type="button" onClick={() => setSound(!sound)} className="rounded-xl border border-[#3b5274] p-3 text-slate-200" aria-label={sound ? "Mute metronome" : "Enable metronome"}>{sound ? <Volume2 /> : <VolumeX />}</button>
      </div>
      <input aria-label="Tempo in beats per minute" className="mt-7 w-full accent-[#398BFF]" type="range" min="30" max="300" value={bpm} onChange={e => setBpm(Number(e.target.value))}/>
      <div className="mt-2 flex justify-between text-xs text-slate-400"><span>30 BPM</span><span>300 BPM</span></div>
      <div className="mt-6 flex items-center justify-center gap-3" aria-label={`Beat ${beat + 1} of ${beatsPerBar}`}>
        {Array.from({length: beatsPerBar}, (_, i) => <span key={i} className={`h-4 w-4 rounded-full transition-all ${running && beat === i ? "scale-125 bg-[#70aaff] shadow-[0_0_18px_#398BFF]" : i === 0 ? "bg-[#398BFF]/50" : "bg-[#526987]"}`} />)}
      </div>
      <button type="button" onClick={start} className={`${primary} mt-7 w-full`}>{running ? <><Square size={17}/> Stop metronome</> : <><Play size={17}/> Start metronome</>}</button>
    </div>
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="block text-sm font-medium text-slate-300">Time signature<select className={field} value={beatsPerBar} onChange={e => {setBeatsPerBar(Number(e.target.value)); beatRef.current = 0; setBeat(0);}}>{[2,3,4,5,6,7,8,9,12].map(n=><option key={n} value={n}>{n}/4</option>)}</select></label>
      <label className="block text-sm font-medium text-slate-300">Subdivision<select className={field} value={subdivision} onChange={e => setSubdivision(Number(e.target.value))}><option value={1}>Quarter notes</option><option value={2}>Eighth notes</option><option value={4}>Sixteenth notes</option></select></label>
    </div>
    <p className="text-xs leading-relaxed text-slate-400">The first beat of each bar receives a higher-pitched accent. Keep this page open while the metronome is running; browser background throttling can affect timing.</p>
  </div>;
}

function DelayCalculator() {
  const [bpm, setBpm] = useState(120);
  const [note, setNote] = useState("Quarter note");
  const [feedback, setFeedback] = useState(50);
  const quarter = 60000 / bpm;
  const ms = quarter * NOTE_VALUES[note];
  return <div className="space-y-5">
    <div className={panel}>
      <div className="grid gap-5 sm:grid-cols-2">
        <NumberField label="Song tempo (BPM)" value={bpm} onChange={setBpm} min={20} max={400}/>
        <label className="block text-sm font-medium text-slate-300">Note value<select className={field} value={note} onChange={e=>setNote(e.target.value)}>{Object.keys(NOTE_VALUES).map(n=><option key={n}>{n}</option>)}</select></label>
      </div>
      <div className="mt-7 rounded-xl border border-[#398BFF]/40 bg-[#101B33] p-5 text-center">
        <p className="text-sm text-slate-400">{note} delay time</p><p className="mt-2 text-4xl font-bold tabular-nums text-white">{ms.toFixed(2)} <span className="text-xl text-[#70aaff]">ms</span></p>
        <p className="mt-2 text-xs text-slate-400">Quarter note: {quarter.toFixed(2)} ms</p>
      </div>
    </div>
    <div className={panel}>
      <h3 className="font-semibold text-white">Echo feedback reference</h3>
      <p className="mt-1 text-sm text-slate-400">A starting-point reference only; the ideal feedback depends on the instrument, mix and effect.</p>
      <label className="mt-5 block text-sm text-slate-300">Feedback level: {feedback}%<input className="mt-3 w-full accent-[#398BFF]" type="range" min="0" max="90" value={feedback} onChange={e=>setFeedback(Number(e.target.value))}/></label>
    </div>
    <p className="text-xs leading-relaxed text-slate-400">Formula: quarter-note duration = 60,000 ÷ BPM. Other note values multiply that duration by their rhythmic fraction. Tempo-synced delay values are mathematical references; confirm the subdivision and any swing setting in your audio effect.</p>
  </div>;
}

function TapCounter() {
  const [taps, setTaps] = useState<number[]>([]);
  const [bpm, setBpm] = useState<number | null>(null);
  const lastTap = useRef(0);
  const tap = () => {
    const now = Date.now();
    const next = now - lastTap.current > 2500 ? [now] : [...taps, now].slice(-9);
    lastTap.current = now; setTaps(next);
    if (next.length >= 2) {
      const intervals = next.slice(1).map((t, i) => t - next[i]).filter(v => v > 0);
      const average = intervals.reduce((a,b)=>a+b,0) / intervals.length;
      setBpm(Math.round(60000 / average));
    } else setBpm(null);
  };
  const reset = () => {setTaps([]); setBpm(null); lastTap.current = 0;};
  return <div className="space-y-5">
    <div className={panel}>
      <p className="text-center text-sm text-slate-400">Tap the button in time with the music</p>
      <div className="my-6 text-center"><p className="text-6xl font-bold tabular-nums text-white">{bpm ?? "—"}</p><p className="mt-1 text-sm text-[#70aaff]">Beats per minute</p></div>
      <button type="button" onClick={tap} className="flex min-h-36 w-full flex-col items-center justify-center gap-2 rounded-2xl border border-[#70aaff]/50 bg-[#398BFF]/15 text-xl font-bold text-white transition active:scale-[0.99] active:bg-[#398BFF]/30"><Activity size={30}/> TAP BEAT</button>
      <div className="mt-5 flex items-center justify-between gap-3"><span className="text-sm text-slate-400">{taps.length} taps recorded</span><button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-lg border border-[#3b5274] px-3 py-2 text-sm text-slate-200"><RotateCcw size={15}/> Reset</button></div>
    </div>
    <div className="grid gap-3 sm:grid-cols-2"><div className={panel}><p className="text-xs text-slate-400">Estimated beat length</p><p className="mt-2 text-2xl font-semibold text-white">{bpm ? (60000/bpm).toFixed(1)+" ms" : "—"}</p></div><div className={panel}><p className="text-xs text-slate-400">Tempo range</p><p className="mt-2 text-2xl font-semibold text-white">{bpm ? (bpm < 60 ? "Slow" : bpm < 100 ? "Moderate" : bpm < 140 ? "Fast" : "Very fast") : "Waiting for taps"}</p></div></div>
    <p className="text-xs leading-relaxed text-slate-400">Tap at least twice to get an estimate; more taps usually improve stability. The counter uses the average interval between recent taps and starts a fresh sequence after a pause longer than 2.5 seconds.</p>
  </div>;
}

function BpmCalculator() {
  const [bpm, setBpm] = useState(120);
  const [beats, setBeats] = useState(4);
  const [bars, setBars] = useState(8);
  const [note, setNote] = useState("Quarter note");
  const beatMs = 60000 / bpm;
  const barSeconds = beatMs * beats / 1000;
  const totalSeconds = barSeconds * bars;
  const fmt = (n: number) => `${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`;
  return <div className="space-y-5">
    <div className={panel}>
      <div className="grid gap-5 sm:grid-cols-2">
        <NumberField label="Tempo (BPM)" value={bpm} onChange={setBpm} min={20} max={400}/>
        <label className="block text-sm font-medium text-slate-300">Time signature<select className={field} value={beats} onChange={e=>setBeats(Number(e.target.value))}>{[2,3,4,5,6,7,8,9,12].map(n=><option key={n} value={n}>{n}/4</option>)}</select></label>
        <NumberField label="Number of bars" value={bars} onChange={setBars} min={1} max={10000}/>
        <label className="block text-sm font-medium text-slate-300">Note duration<select className={field} value={note} onChange={e=>setNote(e.target.value)}>{Object.keys(NOTE_VALUES).map(n=><option key={n}>{n}</option>)}</select></label>
      </div>
    </div>
    <div className="grid gap-3 sm:grid-cols-2">
      <div className={panel}><p className="text-sm text-slate-400">Quarter-note duration</p><p className="mt-2 text-3xl font-bold text-white">{beatMs.toFixed(2)} <span className="text-base text-[#70aaff]">ms</span></p></div>
      <div className={panel}><p className="text-sm text-slate-400">{note} duration</p><p className="mt-2 text-3xl font-bold text-white">{(beatMs*NOTE_VALUES[note]).toFixed(2)} <span className="text-base text-[#70aaff]">ms</span></p></div>
      <div className={panel}><p className="text-sm text-slate-400">One bar ({beats}/4)</p><p className="mt-2 text-3xl font-bold text-white">{barSeconds.toFixed(2)} <span className="text-base text-[#70aaff]">sec</span></p></div>
      <div className={panel}><p className="text-sm text-slate-400">Duration for {bars} bars</p><p className="mt-2 text-3xl font-bold text-white">{fmt(totalSeconds)} <span className="text-base text-[#70aaff]">min</span></p><p className="mt-1 text-xs text-slate-400">{totalSeconds.toFixed(2)} seconds</p></div>
    </div>
    <p className="text-xs leading-relaxed text-slate-400">Calculations assume a steady tempo, a quarter-note beat and a {beats}/4 time signature. Real performances may vary with tempo changes, pickup bars, rubato and repeats.</p>
  </div>;
}

export default function MusicTool({ variant }: {variant: ToolVariant}) {
  const details = {
    metronome: { title: "Online Metronome", intro: "Keep a steady pulse with an adjustable online metronome. Set your tempo, choose a time signature and hear an accent on the first beat of each bar.", icon: Music2 },
    delay: { title: "Delay Time Calculator", intro: "Convert song tempo into tempo-synced delay times. Choose a rhythmic note value to calculate the corresponding milliseconds for your audio effects.", icon: Clock3 },
    counter: { title: "BPM Counter", intro: "Tap along with a song to estimate its beats per minute. Recent tap intervals are averaged to give you a practical tempo reading.", icon: Activity },
    calculator: { title: "BPM Calculator", intro: "Calculate beat duration, note timing, bar length and total music duration from tempo and time signature.", icon: Calculator },
  }[variant];
  const Icon = details.icon;
  return <div className="container-page py-10 sm:py-14">
    <nav aria-label="Breadcrumb" className="mb-7 text-sm text-slate-400"><a className="hover:text-white" href="/tools">All tools</a><span className="mx-2">/</span><a className="hover:text-white" href="/music-tools">Music tools</a><span className="mx-2">/</span><span className="text-slate-200">{details.title}</span></nav>
    <div className="mx-auto max-w-3xl">
      <div className="mb-7"><span className="inline-flex items-center gap-2 rounded-full border border-[#398BFF]/30 bg-[#398BFF]/10 px-3 py-1.5 text-xs font-semibold text-[#9cc5ff]"><Icon size={14}/> FREE BROWSER-BASED MUSIC TOOL</span><h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">{details.title}</h1><p className="mt-3 max-w-2xl leading-7 text-slate-300">{details.intro}</p></div>
      {variant === "metronome" && <Metronome/>}
      {variant === "delay" && <DelayCalculator/>}
      {variant === "counter" && <TapCounter/>}
      {variant === "calculator" && <BpmCalculator/>}
      <section className="mt-12 border-t border-[#314969] pt-8"><h2 className="text-xl font-bold text-white">How to use this {details.title.toLowerCase()}</h2><ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-300">{(variant === "metronome" ? ["Set the BPM using the slider or tempo value.","Choose the time signature and note subdivision.","Start the metronome and follow the accented first beat."] : variant === "delay" ? ["Enter the track tempo in beats per minute.","Select the rhythmic note value used by your delay effect.","Read the calculated delay time in milliseconds."] : variant === "counter" ? ["Play the track and tap the button in time with its beat.","Continue tapping for several beats to refine the average.","Read the estimated BPM or reset to measure another section."] : ["Enter the song tempo and time signature.","Choose a note value and the number of bars.","Use the calculated note, bar and total durations for planning or editing."]).map(x=><li key={x}>{x}</li>)}</ol></section>
      <section className="mt-8 rounded-2xl border border-[#314969] bg-[#172642]/70 p-5"><h2 className="font-semibold text-white">Calculation and timing notes</h2><p className="mt-2 text-sm leading-6 text-slate-300">These tools run in your browser and do not require an account. Timing values are mathematical estimates based on the BPM and rhythmic settings you enter. Audio playback and metronome precision can be affected by your device, browser scheduling and background-tab restrictions.</p></section>
      <div className="mt-9 flex flex-wrap gap-3">{[{href:"/online-metronome",label:"Online Metronome"},{href:"/delay-time-calculator",label:"Delay Time Calculator"},{href:"/bpm-counter",label:"BPM Counter"},{href:"/bpm-calculator",label:"BPM Calculator"}].filter(x=>x.href!==({metronome:"/online-metronome",delay:"/delay-time-calculator",counter:"/bpm-counter",calculator:"/bpm-calculator"}[variant])).map(x=><a key={x.href} href={x.href} className="rounded-full border border-[#3b5274] px-4 py-2 text-xs font-medium text-slate-300 hover:border-[#398BFF] hover:text-white">{x.label}</a>)}</div>
    </div>
  </div>;
}
