import assert from "node:assert/strict";
import test from "node:test";
import {
  bpmFromTapTimes,
  clampNumber,
  formatDuration,
  noteDurationMs,
  quarterNoteMs,
} from "../lib/music";

test("delay calculations match known BPM values", () => {
  assert.equal(quarterNoteMs(120), 500);
  assert.equal(noteDurationMs(120, "Dotted eighth"), 375);
  assert.ok(Math.abs(noteDurationMs(120, "Eighth-note triplet") - 166.6667) < 0.001);
  assert.equal(noteDurationMs(60, "Whole note"), 4000);
});

test("tap tempo averages recent intervals", () => {
  assert.equal(bpmFromTapTimes([0]), null);
  assert.equal(bpmFromTapTimes([0, 500, 1000, 1500]), 120);
  assert.equal(bpmFromTapTimes([0, 1000, 2000]), 60);
});

test("duration formatting handles minutes and hours", () => {
  assert.equal(formatDuration(16), "0:16");
  assert.equal(formatDuration(90), "1:30");
  assert.equal(formatDuration(3661), "1:01:01");
  assert.equal(formatDuration(5400), "1:30:00");
});

test("clampNumber bounds invalid and out-of-range values", () => {
  assert.equal(clampNumber(120, 30, 300), 120);
  assert.equal(clampNumber(1, 30, 300), 30);
  assert.equal(clampNumber(999, 30, 300), 300);
  assert.equal(clampNumber(Number.NaN, 30, 300), 30);
});
