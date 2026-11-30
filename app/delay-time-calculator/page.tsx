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
  },
  twitter: {
    card: "summary",
    title: "Delay Time Calculator | ConvertImageNow",
    description: "Calculate tempo-synced audio delay times in milliseconds from BPM and note value.",
  },
};

export default function Page() {
  return <MusicTool variant="delay" />;
}
