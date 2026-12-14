"use client";
import { Bookmark, Volume2, Turtle, Square } from "lucide-react";
import { recording, speak, stop, usePlayback } from "@/lib/speech";
import { actions, useStore } from "@/lib/store";
import type { Item } from "@/content/types";

export function Save({ item }: { item: Item }) {
  const saved = useStore()?.saved.includes(item.id);
  return (
    <button
      className="save"
      aria-label={saved ? "Remove from saved" : "Save phrase"}
      aria-pressed={!!saved}
      onClick={() => actions.bookmark(item.id)}
    >
      <Bookmark size={22} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
export function AudioButton({
  text,
  className = "",
  label = "Play pronunciation",
}: {
  text: string;
  className?: string;
  label?: string;
}) {
  const slow = useStore()?.slowAudio;
  const playback = usePlayback();
  const status = playback?.text === text ? playback.status : null;
  const separate = recording(text)?.separate;
  return (
    <span className={"audio-small " + className}>
      <button
        type="button"
        className="listen"
        aria-label={status === "playing" ? "Stop recording" : label + (separate ? ", word by word" : "")}
        onClick={() => (status === "playing" ? stop() : speak(text, slow))}
      >
        {status === "playing" ? <Square size={15} fill="currentColor" /> : <Volume2 size={22} />}
      </button>
      {separate && <small>Word by word</small>}
      {status === "blocked" && <small>Tap to play</small>}
      {status === "error" && <small role="alert">Can’t play. Retry?</small>}
    </span>
  );
}
const levels = [
  6, 12, 18, 9, 16, 26, 18, 11, 7, 12, 20, 27, 14, 21, 13, 7, 11, 17, 10, 6, 12, 19, 26, 31, 18, 11, 18, 26, 13, 7,
  11, 18, 13, 6,
];
export function Sound({ text, waveform = false }: { text: string; waveform?: boolean }) {
  const playback = usePlayback();
  const status = playback?.text === text ? playback.status : null;
  const separate = recording(text)?.separate;
  return (
    <div className="sound">
      <div className="sounds">
        <button
          className="listen"
          type="button"
          aria-label={status === "playing" ? "Stop recording" : "Play at normal speed"}
          onClick={() => (status === "playing" ? stop() : speak(text))}
        >
          {status === "playing" ? <Square size={17} fill="currentColor" /> : <Volume2 size={23} />}{" "}
          {!waveform && (status === "playing" ? "Stop" : "Listen")}
        </button>
        {waveform && (
          <button
            aria-label="Replay recording"
            onClick={() => speak(text)}
            className={"wave " + (status === "playing" ? "moving" : "")}
          >
            {levels.map((height, i) => (
              <i key={i} style={{ height, animationDelay: i * 35 + "ms" }} />
            ))}
          </button>
        )}
        <button type="button" className="slow" aria-label="Play slowly" onClick={() => speak(text, true)}>
          <Turtle size={22} />
          {!waveform && "Slow"}
        </button>
      </div>
      {separate && <small>Word by word</small>}
      {status === "blocked" && <small role="status">Tap Listen to play the recording.</small>}
      {status === "error" && <p role="alert">Audio couldn’t play. Tap to retry.</p>}
    </div>
  );
}

const meanings: Record<string, string> = {
  kumusta: "how are",
  ka: "you",
  mabuti: "well",
  naman: "softens the reply",
  ako: "I / me",
  rin: "too",
  mahal: "love",
  kita: "I → you",
  din: "too",
  ko: "my",
  ang: "marks the exclamation",
  ganda: "beauty",
  mo: "your",
  hindi: "no / not",
  alam: "know",
  masaya: "happy",
  pagod: "tired",
  gutom: "hungry",
  tayo: "we, including you",
  ba: "question marker",
  kain: "eat",
  po: "adds respect",
  kayo: "you, politely",
  salamat: "thank you",
  kaibigan: "friend",
  siya: "he / she",
  nasa: "at",
  bahay: "home",
  ano: "what",
  ito: "this",
  para: "for",
  sa: "links to the person",
  iyo: "you",
  akin: "me",
  maraming: "many",
  "magandang-umaga": "good morning",
};

export function WordParts({ text }: { text: string }) {
  const clip = recording(text);
  const slow = useStore()?.slowAudio;
  const playback = usePlayback();
  if (!clip?.separate) return null;
  return (
    <div className="breakdown">
      <p>Tap a part to hear it on its own</p>
      <div>
        {clip.parts.map((part, index) => {
          const playing = playback?.text === part;
          const meaning =
            part === "ko" && text.startsWith("Hindi")
              ? "I"
              : part === "mahal" && text === "Mahal ko"
                ? "beloved"
                : meanings[part];
          return (
            <button
              key={index}
              onClick={() => speak(part, slow)}
              aria-label={"Listen to " + part.replaceAll("-", " ")}
              className={playing ? "speaking" : ""}
            >
              <strong>
                <Volume2 size={15} />
                {part.replaceAll("-", " ")}
              </strong>
              {playing && playback.status === "error" ? "Tap to retry" : meaning}
            </button>
          );
        })}
      </div>
    </div>
  );
}
