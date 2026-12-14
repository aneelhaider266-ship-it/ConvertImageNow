import type { Metadata } from "next";
import MusicTool from "@/components/MusicTools";

export const metadata: Metadata = {
  title: "BPM Counter: Free Online Tap Tempo Tool | ConvertImageNow",
  description: "Tap along with a song to estimate its beats per minute. Average recent tap intervals and reset to measure another section.",
  alternates: { canonical: "https://convertimagenow.com/bpm-counter" },
  openGraph: {
    title: "BPM Counter – Tap Tempo | ConvertImageNow",
    description: "Find a song's estimated tempo by tapping the beat with this free BPM counter.",
    url: "https://convertimagenow.com/bpm-counter",
    siteName: "ConvertImageNow",
    type: "website",
    images: [{ url: "/bpm-counter.jpg", width: 1264, height: 848, alt: "Tap tempo BPM counter interface with rhythmic pulse indicators" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BPM Counter – Tap Tempo | ConvertImageNow",
    description: "Find a song's estimated tempo by tapping the beat with this free BPM counter.",
    images: ["/bpm-counter.jpg"],
  },
};

export default function Page() {
  return <MusicTool variant="counter" />;
}
