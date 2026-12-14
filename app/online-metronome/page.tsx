import type { Metadata } from "next";
import MusicTool from "@/components/MusicTools";

export const metadata: Metadata = {
  title: "Online Metronome: Free BPM Tool | ConvertImageNow",
  description: "Use a free online metronome with adjustable tempo from 30 to 300 BPM, time signatures, beat subdivisions and an accented first beat.",
  alternates: { canonical: "https://convertimagenow.com/online-metronome" },
  openGraph: {
    title: "Online Metronome | ConvertImageNow",
    description: "Set BPM, choose a meter and practise with adjustable beat subdivisions.",
    url: "https://convertimagenow.com/online-metronome",
    siteName: "ConvertImageNow",
    type: "website",
    images: [{ url: "/online-metronome.jpg", width: 1264, height: 848, alt: "Online metronome with digital tempo display and beat controls" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Metronome | ConvertImageNow",
    description: "Set BPM, choose a meter and practise with adjustable beat subdivisions.",
    images: ["/online-metronome.jpg"],
  },
};

export default function Page() {
  return <MusicTool variant="metronome" />;
}
