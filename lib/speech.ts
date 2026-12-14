"use client";
import { useSyncExternalStore } from "react";
import clips from "@/content/audio.json";
import credits from "@/content/credits.json";

export function recording(text: string) {
  const key = text
    .toLowerCase()
    .replace(/[^a-z]+/g, "-")
    .replace(/^-|-$/g, "");
  const parts = (clips as Record<string, string[]>)[key] ?? (Object.hasOwn(credits, key) ? [key] : null);
  return parts && { url: "/audio/" + key + ".mp3", separate: parts.length > 1, parts };
}

let audio: HTMLAudioElement | undefined;
type Playback = { text: string; status: "playing" | "error" | "blocked" } | null;
let state: Playback = null;
const listeners = new Set<() => void>();
function update(next: Playback) {
  state = next;
  listeners.forEach((l) => l());
}
export function stop() {
  audio?.pause();
  audio = undefined;
  update(null);
}
function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
export const usePlayback = () =>
  useSyncExternalStore(
    subscribe,
    () => state,
    () => null,
  );

export function speak(text: string, slow = false) {
  stop();
  const clip = recording(text);
  if (!clip) return update({ text, status: "error" });
  const player = new Audio(clip.url);
  audio = player;
  player.preservesPitch = true;
  player.playbackRate = slow ? 0.75 : 1;
  const failed = () => {
    if (player === audio) update({ text, status: "error" });
  };
  player.onerror = failed;
  player.onended = () => {
    if (player === audio) stop();
  };
  update({ text, status: "playing" });
  player.play().catch((error: unknown) => {
    if (player !== audio) return;
    if (error instanceof DOMException && error.name === "NotAllowedError") {
      update({ text, status: "blocked" });
    } else {
      failed();
    }
  });
}
