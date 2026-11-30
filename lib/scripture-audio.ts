export type TimedWord = {
  word: string;
  start: number;
  end?: number;
};

export type ScriptureAudioCue = {
  reference: string;
  duration: number;
  words: TimedWord[];
};

export function isTimedWord(value: unknown): value is TimedWord {
  if (value === null || typeof value !== "object") return false;
  const word = value as Record<string, unknown>;
  return (
    typeof word.word === "string" &&
    word.word.length > 0 &&
    typeof word.start === "number" &&
    Number.isFinite(word.start)
  );
}

export function parseScriptureAudioCue(value: unknown): ScriptureAudioCue {
  if (value === null || typeof value !== "object") {
    throw new Error("Audio cue must be an object.");
  }

  const cue = value as Record<string, unknown>;
  if (typeof cue.reference !== "string" || cue.reference.length === 0) {
    throw new Error("Audio cue needs a reference.");
  }
  if (typeof cue.duration !== "number" || !Number.isFinite(cue.duration) || cue.duration <= 0) {
    throw new Error("Audio cue needs a duration.");
  }
  if (!Array.isArray(cue.words) || cue.words.length === 0 || !cue.words.every(isTimedWord)) {
    throw new Error("Audio cue needs timed words.");
  }

  return {
    reference: cue.reference,
    duration: cue.duration,
    words: cue.words.map((word) => ({
      word: word.word,
      start: word.start,
      end: word.end,
    })),
  };
}

export function spokenWordCount(words: TimedWord[], time: number) {
  let count = 0;
  for (const word of words) {
    if (time >= word.start) count += 1;
    else break;
  }
  return count;
}

export function excerptFromWords(words: TimedWord[]) {
  return words.map((word) => word.word).join(" ");
}
