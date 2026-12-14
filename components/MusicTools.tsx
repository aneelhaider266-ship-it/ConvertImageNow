"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Activity, Calculator, Clock3, Music2, Play, RotateCcw, Square, Volume2, VolumeX } from "lucide-react";
import {
  bpmFromTapTimes,
  clampNumber,
  formatDuration,
  NOTE_VALUES,
  noteDurationMs,
  quarterNoteMs,
} from "@/lib/music";
import { breadcrumbSchema, faqPageSchema, toolEntityLinks } from "@/lib/schema";

type ToolVariant = "metronome" | "delay" | "counter" | "calculator";

const panel = "rounded-2xl border border-[#314969] bg-[#172642] p-5 sm:p-7";
const field = "mt-2 w-full rounded-xl border border-[#3b5274] bg-[#101B33] px-4 py-3 text-base text-white outline-none transition focus:border-[#398BFF] focus:ring-2 focus:ring-[#398BFF]/20";
const primary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#398BFF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50";

function NumberField({ label, value, onChange, min = 1, max = 999 }: {label: string; value: number; onChange: (v: number) => void; min?: number; max?: number}) {
  const [text, setText] = useState(String(value));
  const [focused, setFocused] = useState(false);
  const parsed = Number(text);
  const invalid = text.trim() === "" || !Number.isFinite(parsed) || parsed < min || parsed > max;

  useEffect(() => {
    if (!focused) setText(String(value));
  }, [focused, value]);

  return (
    <label className="block text-sm font-medium text-slate-300">
      {label}
      <input
        className={field}
        type="number"
        inputMode="decimal"
        min={min}
        max={max}
        value={text}
        aria-invalid={invalid}
        onFocus={() => setFocused(true)}
        onChange={(event) => {
          const nextText = event.target.value;
          setText(nextText);
          const nextValue = Number(nextText);
          if (nextText.trim() !== "" && Number.isFinite(nextValue) && nextValue >= min && nextValue <= max) {
            onChange(nextValue);
          }
        }}
        onBlur={() => {
          setFocused(false);
          const nextValue = clampNumber(Number(text), min, max);
          setText(String(nextValue));
          onChange(nextValue);
        }}
      />
      {invalid && (
        <span className="mt-1 block text-xs text-amber-300">
          Enter a value from {min} to {max}.
        </span>
      )}
    </label>
  );
}

function Metronome() {
  const [bpm, setBpm] = useState(120);
  const [beatsPerBar, setBeatsPerBar] = useState(4);
  const [subdivision, setSubdivision] = useState(1);
  const [running, setRunning] = useState(false);
  const [sound, setSound] = useState(true);
  const [beat, setBeat] = useState(0);
  const [audioError, setAudioError] = useState("");

  const audio = useRef<AudioContext | null>(null);
  const schedulerTimer = useRef<number | null>(null);
  const animationFrame = useRef<number | null>(null);
  const nextNoteTime = useRef(0);
  const currentBeat = useRef(0);
  const currentSubdivision = useRef(0);
  const visualQueue = useRef<Array<{ beat: number; time: number }>>([]);
  const activeSources = useRef<Set<OscillatorNode>>(new Set());

  const settings = useRef({ bpm, beatsPerBar, subdivision, sound });
  useEffect(() => {
    settings.current = { bpm, beatsPerBar, subdivision, sound };
    if (currentBeat.current >= beatsPerBar) currentBeat.current = 0;
    if (currentSubdivision.current >= subdivision) currentSubdivision.current = 0;
  }, [bpm, beatsPerBar, subdivision, sound]);

  const stopScheduledClicks = useCallback(() => {
    activeSources.current.forEach((source) => {
      try {
        source.stop();
      } catch {
        // The source may already have ended.
      }
      source.disconnect();
    });
    activeSources.current.clear();
  }, []);

  const scheduleClick = useCallback((accent: boolean, time: number) => {
    const ctx = audio.current;
    if (!ctx || !settings.current.sound) return;

    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(accent ? 1150 : 780, time);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(accent ? 0.22 : 0.12, time + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.065);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    activeSources.current.add(oscillator);
    oscillator.onended = () => {
      activeSources.current.delete(oscillator);
      oscillator.disconnect();
      gain.disconnect();
    };
    oscillator.start(time);
    oscillator.stop(time + 0.07);
  }, []);

  const scheduler = useCallback(() => {
    const ctx = audio.current;
    if (!ctx) return;

    // Schedule against the audio clock, not the JavaScript timer callback.
    // This keeps the pulse stable even if the timer itself fires late.
    while (nextNoteTime.current < ctx.currentTime + 0.12) {
      const { bpm: currentBpm, beatsPerBar: currentBeats, subdivision: currentSubdivisions } = settings.current;
      const beatToShow = currentBeat.current;
      const accent = beatToShow === 0 && currentSubdivision.current === 0;

      scheduleClick(accent, nextNoteTime.current);
      visualQueue.current.push({ beat: beatToShow, time: nextNoteTime.current });

      const secondsPerSubdivision = 60 / currentBpm / currentSubdivisions;
      nextNoteTime.current += secondsPerSubdivision;
      currentSubdivision.current += 1;
      if (currentSubdivision.current >= currentSubdivisions) {
        currentSubdivision.current = 0;
        currentBeat.current = (beatToShow + 1) % currentBeats;
      }
    }
  }, [scheduleClick]);

  const draw = useCallback(() => {
    const ctx = audio.current;
    if (!ctx) return;

    while (
      visualQueue.current.length > 0 &&
      visualQueue.current[0].time <= ctx.currentTime
    ) {
      const next = visualQueue.current.shift();
      if (next) setBeat(next.beat);
    }
    animationFrame.current = window.requestAnimationFrame(draw);
  }, []);

  const stop = useCallback(() => {
    if (schedulerTimer.current !== null) {
      window.clearInterval(schedulerTimer.current);
      schedulerTimer.current = null;
    }
    if (animationFrame.current !== null) {
      window.cancelAnimationFrame(animationFrame.current);
      animationFrame.current = null;
    }
    visualQueue.current = [];
    stopScheduledClicks();
    setRunning(false);
  }, [stopScheduledClicks]);

  useEffect(() => {
    return () => {
      stop();
      if (audio.current) {
        void audio.current.close();
        audio.current = null;
      }
    };
  }, [stop]);

  const start = async () => {
    if (running) {
      stop();
      return;
    }

    setAudioError("");
    const AudioContextConstructor =
      window.AudioContext ||
      (window as typeof window & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioContextConstructor) {
      setAudioError("Web Audio is not supported in this browser, so the metronome cannot play.");
      return;
    }

    try {
      if (!audio.current) audio.current = new AudioContextConstructor();
      if (audio.current.state === "suspended") await audio.current.resume();
    } catch {
      setAudioError("Your browser blocked audio playback. Tap Start again or check the browser sound settings.");
      return;
    }

    currentBeat.current = 0;
    currentSubdivision.current = 0;
    visualQueue.current = [];
    setBeat(0);
    nextNoteTime.current = audio.current.currentTime + 0.06;
    setRunning(true);
    scheduler();
    schedulerTimer.current = window.setInterval(scheduler, 25);
    animationFrame.current = window.requestAnimationFrame(draw);
  };

  const toggleSound = () => {
    setSound((current) => {
      if (current) stopScheduledClicks();
      return !current;
    });
  };

  return <div className="space-y-6">
    <div className={panel}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><p className="text-sm text-slate-400">Current tempo</p><div className="mt-1 flex items-baseline gap-2"><span className="text-5xl font-bold tabular-nums text-white">{bpm}</span><span className="text-lg text-slate-400">BPM</span></div></div>
        <button type="button" onClick={toggleSound} className="flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-[#3b5274] p-3 text-slate-200" aria-label={sound ? "Mute metronome" : "Enable metronome"}>{sound ? <Volume2 /> : <VolumeX />}</button>
      </div>
      <div className="mt-6 grid items-end gap-4 sm:grid-cols-[1fr_150px]">
        <div>
          <label htmlFor="metronome-tempo-slider" className="text-sm font-medium text-slate-300">Tempo slider</label>
          <input id="metronome-tempo-slider" aria-label="Tempo in beats per minute" className="mt-3 w-full accent-[#398BFF]" type="range" min="30" max="300" value={bpm} onChange={e => setBpm(Number(e.target.value))}/>
          <div className="mt-2 flex justify-between text-xs text-slate-400"><span>30 BPM</span><span>300 BPM</span></div>
        </div>
        <NumberField label="Tempo value (BPM)" value={bpm} onChange={setBpm} min={30} max={300}/>
      </div>
      <div className="mt-6 flex items-center justify-center gap-3" aria-label={`Beat ${beat + 1} of ${beatsPerBar}`}>
        {Array.from({length: beatsPerBar}, (_, i) => <span key={i} className={`h-4 w-4 rounded-full transition-all ${running && beat === i ? "scale-125 bg-[#70aaff] shadow-[0_0_18px_#398BFF]" : i === 0 ? "bg-[#398BFF]/50" : "bg-[#526987]"}`} />)}
      </div>
      {audioError && <p role="alert" className="mt-5 rounded-xl border border-red-400/40 bg-red-500/10 p-3 text-sm text-red-100">{audioError}</p>}
      <button type="button" onClick={start} className={`${primary} mt-7 w-full`}>{running ? <><Square size={17}/> Stop metronome</> : <><Play size={17}/> Start metronome</>}</button>
    </div>
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="block text-sm font-medium text-slate-300">Time signature<select className={field} value={beatsPerBar} onChange={e => {setBeatsPerBar(Number(e.target.value)); currentBeat.current = 0; currentSubdivision.current = 0; setBeat(0);}}>{[2,3,4,5,6,7,8,9,12].map(n=><option key={n} value={n}>{n}/4</option>)}</select></label>
      <label className="block text-sm font-medium text-slate-300">Subdivision<select className={field} value={subdivision} onChange={e => {setSubdivision(Number(e.target.value)); currentSubdivision.current = 0;}}><option value={1}>Quarter notes</option><option value={2}>Eighth notes</option><option value={4}>Sixteenth notes</option></select></label>
    </div>
    <p className="text-xs leading-relaxed text-slate-400">The first beat of each bar receives a higher-pitched accent. Clicks are scheduled on the browser audio clock for steadier timing; keep this page in the foreground for the most reliable visual beat indicator.</p>
  </div>;
}

function DelayCalculator() {
  const [bpm, setBpm] = useState(120);
  const [note, setNote] = useState("Quarter note");
  const quarter = quarterNoteMs(bpm);
  const ms = noteDurationMs(bpm, note);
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
    <p className="text-xs leading-relaxed text-slate-400">Formula: quarter-note duration = 60,000 ÷ BPM. Other note values multiply that duration by their rhythmic fraction. Tempo-synced delay values are mathematical references; confirm the subdivision and any swing setting in your audio effect.</p>
  </div>;
}

function TapCounter() {
  const [taps, setTaps] = useState<number[]>([]);
  const [bpm, setBpm] = useState<number | null>(null);
  const lastTap = useRef(0);
  const tap = () => {
    const now = performance.now();
    const next = now - lastTap.current > 2500 ? [now] : [...taps, now].slice(-9);
    lastTap.current = now; setTaps(next);
    setBpm(bpmFromTapTimes(next));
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
  const beatMs = quarterNoteMs(bpm);
  const barSeconds = beatMs * beats / 1000;
  const totalSeconds = barSeconds * bars;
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
      <div className={panel}><p className="text-sm text-slate-400">{note} duration</p><p className="mt-2 text-3xl font-bold text-white">{noteDurationMs(bpm, note).toFixed(2)} <span className="text-base text-[#70aaff]">ms</span></p></div>
      <div className={panel}><p className="text-sm text-slate-400">One bar ({beats}/4)</p><p className="mt-2 text-3xl font-bold text-white">{barSeconds.toFixed(2)} <span className="text-base text-[#70aaff]">sec</span></p></div>
      <div className={panel}><p className="text-sm text-slate-400">Duration for {bars} bars</p><p className="mt-2 text-3xl font-bold text-white">{formatDuration(totalSeconds)} <span className="text-base text-[#70aaff]">{totalSeconds >= 3600 ? "hr:min:sec" : "min:sec"}</span></p><p className="mt-1 text-xs text-slate-400">{totalSeconds.toFixed(2)} seconds</p></div>
    </div>
    <p className="text-xs leading-relaxed text-slate-400">Calculations assume a steady tempo, a quarter-note beat and a {beats}/4 time signature. Real performances may vary with tempo changes, pickup bars, rubato and repeats.</p>
  </div>;
}


const TOOL_FAQS: Record<ToolVariant, { q: string; a: string }[]> = {
  metronome: [
    { q: "Can I change the metronome speed while it is running?", a: "Yes. Move the BPM slider or enter a tempo value while the metronome is active; upcoming clicks use the selected tempo." },
    { q: "Does the metronome work if I switch browser tabs?", a: "It is designed to run in the browser, but background-tab power and timer throttling can affect timing. Keep the page in the foreground for the most reliable practice." },
    { q: "What is the accented first beat?", a: "The first beat of each bar uses a higher-pitched click to make the start of each measure easier to identify." },
  ],
  delay: [
    { q: "How do I calculate delay time from BPM?", a: "Divide 60,000 by BPM to get a quarter-note duration in milliseconds, then multiply by the selected note value." },
    { q: "What is a dotted eighth-note delay?", a: "A dotted eighth note lasts three quarters of a quarter note. At 120 BPM, that is 375 milliseconds." },
    { q: "Does this calculator set my audio plugin?", a: "No. It calculates a timing value for you to enter into your delay effect; it does not connect to or control audio software." },
  ],
  counter: [
    { q: "How many taps do I need?", a: "Two taps provide an initial interval. Four or more evenly spaced taps usually give a more stable estimate." },
    { q: "Why does the BPM reading change?", a: "Small differences in tap timing change the average interval. Keep tapping steadily to refine the estimate." },
    { q: "Can tap tempo identify a song automatically?", a: "No. This is a manual tap-tempo tool; it does not listen to or upload audio." },
  ],
  calculator: [
    { q: "How long is one beat at 120 BPM?", a: "A quarter-note beat at 120 BPM lasts 500 milliseconds, or half a second." },
    { q: "How long is a 4/4 bar at 120 BPM?", a: "A 4/4 bar has four quarter-note beats, so it lasts 2 seconds at 120 BPM." },
    { q: "Does the calculator include repeats or tempo changes?", a: "No. It calculates a steady-tempo estimate from the BPM, meter and bar count you enter." },
  ],
};

const TOOL_FEATURES: Record<ToolVariant, string[]> = {
  metronome: ["Adjustable tempo from 30 to 300 BPM", "Time signatures with accented first beat", "Beat subdivisions", "Runs in the browser with no account required"],
  delay: ["BPM to millisecond delay conversion", "Dotted and triplet note values", "Runs in the browser with no account required"],
  counter: ["Manual tap-tempo BPM estimate", "Averages recent tap intervals", "Does not listen to or upload audio"],
  calculator: ["Beat and note duration from BPM", "Bar length and total duration calculation", "Runs in the browser with no account required"],
};

export default function MusicTool({ variant }: {variant: ToolVariant}) {
  const details = {
    metronome: { title: "Online Metronome", intro: "Keep a steady pulse with an adjustable online metronome. Set your tempo, choose a time signature and hear an accent on the first beat of each bar.", icon: Music2 },
    delay: { title: "Delay Time Calculator", intro: "Convert song tempo into tempo-synced delay times. Choose a rhythmic note value to calculate the corresponding milliseconds for your audio effects.", icon: Clock3 },
    counter: { title: "BPM Counter", intro: "Tap along with a song to estimate its beats per minute. Recent tap intervals are averaged to give you a practical tempo reading.", icon: Activity },
    calculator: { title: "BPM Calculator", intro: "Calculate beat duration, note timing, bar length and total music duration from tempo and time signature.", icon: Calculator },
  }[variant];
  const Icon = details.icon;
  const heroImage = {
    metronome: { src: "/online-metronome.jpg", alt: "Online metronome with digital tempo display and beat controls" },
    delay: { src: "/delay-time-calculator.jpg", alt: "Audio delay waveform with repeated echoes for BPM-synced timing" },
    counter: { src: "/bpm-counter.jpg", alt: "Tap tempo BPM counter interface with rhythmic pulse indicators" },
    calculator: { src: "/bpm-calculator.jpg", alt: "BPM calculator interface for beat, bar and music duration" },
  }[variant];
  const routeByVariant = {
    metronome: "/online-metronome",
    delay: "/delay-time-calculator",
    counter: "/bpm-counter",
    calculator: "/bpm-calculator",
  } as const;
  const canonicalUrl = `https://convertimagenow.com${routeByVariant[variant]}`;
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    ...toolEntityLinks(canonicalUrl),
    name: details.title,
    url: canonicalUrl,
    description: details.intro,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript and a modern web browser",
    featureList: TOOL_FEATURES[variant],
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
  const faqSchema = faqPageSchema(TOOL_FAQS[variant], canonicalUrl);
  const crumbsSchema = breadcrumbSchema([
    { name: "All tools", url: "https://convertimagenow.com/tools" },
    { name: "Music tools", url: "https://convertimagenow.com/music-tools" },
    { name: details.title, url: canonicalUrl },
  ]);
  return <div className="container-page py-10 sm:py-14">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbsSchema) }} />
    <nav aria-label="Breadcrumb" className="mb-7 text-sm text-slate-400"><a className="hover:text-white" href="/tools">All tools</a><span className="mx-2">/</span><a className="hover:text-white" href="/music-tools">Music tools</a><span className="mx-2">/</span><span className="text-slate-200">{details.title}</span></nav>
    <div className="mx-auto max-w-3xl">
      <div className="mb-7"><span className="inline-flex items-center gap-2 rounded-full border border-[#398BFF]/30 bg-[#398BFF]/10 px-3 py-1.5 text-xs font-semibold text-[#9cc5ff]"><Icon size={14}/> FREE BROWSER-BASED MUSIC TOOL</span><h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">{details.title}</h1><p className="mt-3 max-w-2xl leading-7 text-slate-300">{details.intro}</p></div>
      <div className="mb-8 overflow-hidden rounded-2xl border border-[#314969] bg-[#101B33]"><Image src={heroImage.src} alt={heroImage.alt} width={1264} height={848} priority className="h-auto w-full object-cover" sizes="(max-width: 768px) 100vw, 768px" /></div>
      {variant === "metronome" && <Metronome/>}
      {variant === "delay" && <DelayCalculator/>}
      {variant === "counter" && <TapCounter/>}
      {variant === "calculator" && <BpmCalculator/>}
      <section className="mt-12 border-t border-[#314969] pt-8"><h2 className="text-xl font-bold text-white">How to use this {details.title.toLowerCase()}</h2><ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-300">{(variant === "metronome" ? ["Set the BPM using the slider or tempo value.","Choose the time signature and note subdivision.","Start the metronome and follow the accented first beat."] : variant === "delay" ? ["Enter the track tempo in beats per minute.","Select the rhythmic note value used by your delay effect.","Read the calculated delay time in milliseconds."] : variant === "counter" ? ["Play the track and tap the button in time with its beat.","Continue tapping for several beats to refine the average.","Read the estimated BPM or reset to measure another section."] : ["Enter the song tempo and time signature.","Choose a note value and the number of bars.","Use the calculated note, bar and total durations for planning or editing."]).map(x=><li key={x}>{x}</li>)}</ol></section>
      <section className="mt-9 rounded-2xl border border-[#314969] bg-[#172642]/70 p-5 sm:p-6">
        {variant === "metronome" && <>
          <h2 className="text-xl font-bold text-white">Metronome tempo guide</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">BPM means beats per minute. At 60 BPM, one beat lasts one second; at 120 BPM, one beat lasts half a second. Start at a comfortable tempo, then increase it gradually as your timing becomes more consistent. The metronome accents the first beat of each bar so you can hear where the measure begins.</p>
          <h3 className="mt-5 font-semibold text-white">What do subdivisions do?</h3>
          <p className="mt-2 text-sm leading-7 text-slate-300">Quarter-note mode clicks once per beat. Eighth-note mode divides each beat into two evenly spaced clicks, while sixteenth-note mode divides it into four. Slower subdivisions are useful for basic practice; faster subdivisions can help with precision and rhythmic control.</p>
        </>}
        {variant === "delay" && <>
          <h2 className="text-xl font-bold text-white">How BPM-to-millisecond delay works</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">The calculator starts with the quarter-note duration: 60,000 milliseconds divided by the song’s BPM. At 120 BPM, a quarter note is 500 ms, an eighth note is 250 ms, a dotted eighth is 375 ms, and an eighth-note triplet is about 166.67 ms. Select the rhythmic value that matches the echo you want to hear.</p>
          <h3 className="mt-5 font-semibold text-white">Dotted notes and triplets</h3>
          <p className="mt-2 text-sm leading-7 text-slate-300">A dotted note lasts one and a half times its undotted value. A triplet divides the equivalent two-note span into three equal parts. These values create rhythmic delay patterns that can sit more naturally with a track than an arbitrary millisecond setting.</p>
        </>}
        {variant === "counter" && <>
          <h2 className="text-xl font-bold text-white">How tap tempo estimates BPM</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">Each tap records a time. The counter measures the intervals between consecutive taps, averages the recent intervals and converts the average into beats per minute using 60,000 divided by the interval in milliseconds. Continue tapping for several beats to reduce the effect of a slightly early or late tap.</p>
          <h3 className="mt-5 font-semibold text-white">Tips for a steadier reading</h3>
          <p className="mt-2 text-sm leading-7 text-slate-300">Tap the main pulse rather than every instrument sound. If the result seems twice as fast or half as fast as the track, you may be tapping subdivisions or a slower pulse. A pause longer than 2.5 seconds starts a fresh measurement automatically; use Reset to clear it manually.</p>
        </>}
        {variant === "calculator" && <>
          <h2 className="text-xl font-bold text-white">BPM and music duration formulas</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">Quarter-note duration in milliseconds = 60,000 ÷ BPM. For a time signature with a quarter-note beat, bar duration in seconds = (60 ÷ BPM) × the number of quarter-note beats per bar. Total section duration = bar duration × number of bars.</p>
          <h3 className="mt-5 font-semibold text-white">Worked example at 120 BPM</h3>
          <p className="mt-2 text-sm leading-7 text-slate-300">At 120 BPM, a quarter note lasts 500 ms. A 4/4 bar contains four quarter-note beats, so one bar lasts 2 seconds. Eight bars therefore last 16 seconds, assuming a steady tempo with no repeats or tempo changes.</p>
        </>}
      </section>
      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-bold text-white">Frequently asked questions</h2>
        {TOOL_FAQS[variant].map(({ q, a }) => <details key={q} className="rounded-xl border border-[#314969] bg-[#172642]/60 p-4"><summary className="cursor-pointer font-medium text-white">{q}</summary><p className="mt-2 text-sm leading-6 text-slate-300">{a}</p></details>)}
      </section>
      <section className="mt-8 rounded-2xl border border-[#314969] bg-[#172642]/70 p-5"><h2 className="font-semibold text-white">Calculation and timing notes</h2><p className="mt-2 text-sm leading-6 text-slate-300">These tools run in your browser and do not require an account. Timing values are mathematical estimates based on the BPM and rhythmic settings you enter. Audio playback and metronome precision can be affected by your device, browser scheduling and background-tab restrictions.</p></section>
      <div className="mt-9 flex flex-wrap gap-3">{[{href:"/online-metronome",label:"Online Metronome"},{href:"/delay-time-calculator",label:"Delay Time Calculator"},{href:"/bpm-counter",label:"BPM Counter"},{href:"/bpm-calculator",label:"BPM Calculator"}].filter(x=>x.href!==({metronome:"/online-metronome",delay:"/delay-time-calculator",counter:"/bpm-counter",calculator:"/bpm-calculator"}[variant])).map(x=><a key={x.href} href={x.href} className="rounded-full border border-[#3b5274] px-4 py-2 text-xs font-medium text-slate-300 hover:border-[#398BFF] hover:text-white">{x.label}</a>)}</div>
    </div>
  </div>;
}
