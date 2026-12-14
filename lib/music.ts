export const NOTE_VALUES: Record<string, number> = {
  "Whole note": 4,
  "Half note": 2,
  "Quarter note": 1,
  "Dotted quarter": 1.5,
  "Eighth note": 0.5,
  "Dotted eighth": 0.75,
  "Eighth-note triplet": 1 / 3,
  "Sixteenth note": 0.25,
  "Dotted sixteenth": 0.375,
  "Sixteenth-note triplet": 1 / 6,
};

export function quarterNoteMs(bpm: number): number {
  if (!Number.isFinite(bpm) || bpm <= 0) return 0;
  return 60000 / bpm;
}

export function noteDurationMs(bpm: number, note: string): number {
  return quarterNoteMs(bpm) * (NOTE_VALUES[note] ?? 1);
}

export function bpmFromTapTimes(tapTimes: number[]): number | null {
  if (tapTimes.length < 2) return null;
  const intervals = tapTimes
    .slice(1)
    .map((time, index) => time - tapTimes[index])
    .filter((interval) => interval > 0);
  if (intervals.length === 0) return null;
  const average =
    intervals.reduce((total, interval) => total + interval, 0) /
    intervals.length;
  return Math.round(60000 / average);
}

export function formatDuration(totalSeconds: number): string {
  const rounded = Math.max(0, Math.round(totalSeconds));
  const hours = Math.floor(rounded / 3600);
  const minutes = Math.floor((rounded % 3600) / 60);
  const seconds = rounded % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(
      seconds
    ).padStart(2, "0")}`;
  }
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}
