import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  excerptFromWords,
  parseScriptureAudioCue,
  spokenWordCount,
} from "./scripture-audio";

const cue = parseScriptureAudioCue(
  JSON.parse(
    readFileSync(
      join(process.cwd(), "docs/3-nephi-11-11/audio-preview-3-nephi-11-11.json"),
      "utf8",
    ),
  ),
);

describe("parseScriptureAudioCue", () => {
  it("reads the 3 Nephi 11:11 preview", () => {
    expect(cue.reference).toBe("3 Nephi 11:11");
    expect(cue.duration).toBe(17.2);
    expect(cue.words[0]).toEqual({ word: "And", start: 0.091, end: 0.151 });
    expect(cue.words.at(-1)?.word).toBe("beginning.");
  });

  it("rejects a cue with no words", () => {
    expect(() =>
      parseScriptureAudioCue({ reference: "John 1:1", duration: 1, words: [] }),
    ).toThrow(/timed words/);
  });
});

describe("spokenWordCount", () => {
  it("starts before the first word", () => {
    expect(spokenWordCount(cue.words, 0)).toBe(0);
  });

  it("keeps every word already heard", () => {
    expect(spokenWordCount(cue.words, 0.091)).toBe(1);
    expect(spokenWordCount(cue.words, 0.191)).toBe(2);
    expect(spokenWordCount(cue.words, 17.092)).toBe(cue.words.length);
  });
});

describe("excerptFromWords", () => {
  it("joins the timed tokens", () => {
    expect(excerptFromWords(cue.words).startsWith("And behold, I am the light")).toBe(
      true,
    );
  });
});
