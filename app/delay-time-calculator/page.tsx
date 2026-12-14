import type { Metadata } from "next";
import MusicTool from "@/components/MusicTools";

export const metadata: Metadata = {
  title: "Delay Time Calculator: BPM to Milliseconds | ConvertImageNow",
  description: "Convert song BPM into tempo-synced delay milliseconds for whole, dotted, quarter, eighth, sixteenth and triplet note values.",
  alternates: { canonical: "https://convertimagenow.com/delay-time-calculator" },
  openGraph: {
    title: "Delay Time Calculator | ConvertImageNow",
    description: "Calculate tempo-synced audio delay times in milliseconds from BPM and note value.",
    url: "https://convertimagenow.com/delay-time-calculator",
    siteName: "ConvertImageNow",
    type: "website",
    images: [{ url: "/delay-time-calculator.jpg", width: 1264, height: 848, alt: "Audio delay waveform with repeated echoes for BPM-synced timing" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Delay Time Calculator | ConvertImageNow",
    description: "Calculate tempo-synced audio delay times in milliseconds from BPM and note value.",
    images: ["/delay-time-calculator.jpg"],
  },
};

export default function Page() {
  return <MusicTool variant="delay" />;
}
