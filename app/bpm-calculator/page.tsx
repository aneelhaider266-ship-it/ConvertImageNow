import type { Metadata } from "next";
import MusicTool from "@/components/MusicTools";

export const metadata: Metadata = {
  title: "BPM Calculator: Beat, Bar & Music Duration | ConvertImageNow",
  description: "Calculate quarter-note milliseconds, selected note duration, bar length and total section time from BPM, time signature and bar count.",
  alternates: { canonical: "https://convertimagenow.com/bpm-calculator" },
  openGraph: {
    title: "BPM Calculator | ConvertImageNow",
    description: "Work out beat timing, note length, bar duration and total music time from BPM.",
    url: "https://convertimagenow.com/bpm-calculator",
    siteName: "ConvertImageNow",
    type: "website",
    images: [{ url: "/bpm-calculator.jpg", width: 1264, height: 848, alt: "BPM calculator interface for beat, bar and music duration" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BPM Calculator | ConvertImageNow",
    description: "Work out beat timing, note length, bar duration and total music time from BPM.",
    images: ["/bpm-calculator.jpg"],
  },
};

export default function Page() {
  return <MusicTool variant="calculator" />;
}
