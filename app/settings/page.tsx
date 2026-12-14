"use client";
import { useState } from "react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Loading } from "@/components/player-chrome";
import { Sound } from "@/components/audio";
import credits from "@/content/credits.json";
import { actions, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const store = useStore();

  const { theme, setTheme } = useTheme();
  const [confirming, setConfirming] = useState(false);
  if (!store) return <Loading />;

  const seg = (on: boolean) =>
    cn(
      "h-11 flex-1 rounded-sm border-2 px-3 font-medium",
      on ? "border-foreground bg-primary text-primary-foreground" : "border-border bg-card",
    );

  return (
    <div className="study">
      <h1 className="text-4xl font-extrabold">Settings</h1>

      <section className="mt-8" aria-labelledby="s-audio">
        <h2 id="s-audio" className="text-xl font-bold">
          Audio
        </h2>
        <p className="mt-2 text-muted-foreground">
          Listen to human recordings from Wikimedia Commons. “Word by word” combines separate clips with pauses.
          Use those to learn the sounds of the words. The rhythm in conversation will be different.
        </p>
        <div className="mt-4 flex gap-2">
          <button className={seg(!store.slowAudio)} onClick={() => actions.setSlowAudio(false)}>
            Normal
          </button>
          <button className={seg(store.slowAudio)} onClick={() => actions.setSlowAudio(true)}>
            Slow
          </button>
        </div>
        <p className="mt-2 text-sm">Applies to automatic playback and speaker icons.</p>
        <h3 className="mt-5 text-xl">Magandang umaga!</h3>
        <Sound text="Magandang umaga!" />
        <details className="mt-5 text-sm">
          <summary>Audio credits & language references</summary>
          <p className="my-3">
            Clips trimmed, volume adjusted and converted to MP3. Combined study tracks use the same attribution and
            are shared under{" "}
            <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/">
              CC BY-SA 4.0
            </a>
            . Original licences include{" "}
            <a className="underline" href="https://creativecommons.org/licenses/by/4.0/">
              CC BY 4.0
            </a>{" "}
            and public domain recordings.
          </p>
          <a className="underline" href="https://manifold.uhpress.hawaii.edu/projects/tagalog-for-beginners">
            Tagalog for Beginners · University of Hawai‘i Press
          </a>
          <br />
          <a className="underline" href="https://en.wiktionary.org/wiki/Appendix:Tagalog_pronunciation">
            Tagalog pronunciation · Wiktionary
          </a>
          <ul className="mt-3">
            {Object.entries(credits).map(([key, [speaker, license, url]]) => (
              <li key={key}>
                <a href={url} className="underline">
                  {key}
                </a>{" "}
                · {speaker} · {license}
              </li>
            ))}
          </ul>
        </details>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-bold">Your greeting</h2>
        <input
          className="mt-2 w-full rounded-md border p-3"
          placeholder="Your first name (optional)"
          aria-label="Your first name"
          maxLength={15}
          value={store.name}
          onChange={(e) => actions.setName(e.target.value)}
        />
      </section>
      <section className="mt-8" aria-labelledby="s-theme">
        <h2 id="s-theme" className="text-xl font-bold">
          Appearance
        </h2>
        <div className="mt-3 flex gap-2">
          {(["light", "dark", "system"] as const).map((t) => (
            <button key={t} type="button" className={seg(theme === t)} onClick={() => setTheme(t)}>
              {t === "system" ? "Match device" : t === "light" ? "Light" : "Dark"}
            </button>
          ))}
        </div>
      </section>

      <section className="mt-8" aria-labelledby="s-data">
        <h2 id="s-data" className="text-xl font-bold">
          Your progress
        </h2>
        <p className="mt-1 text-muted-foreground">
          Saved in this browser on this device only. Clearing your browser data, or using a different browser,
          starts you from zero.
        </p>
        {confirming ? (
          <div className="mt-3 rounded-md border-2 border-destructive p-3">
            <p className="font-semibold">Delete all progress? This can&apos;t be undone.</p>
            <div className="mt-3 flex gap-2">
              <Button
                variant="outline"
                className="h-11 flex-1 border-2 border-foreground/80"
                onClick={() => setConfirming(false)}
              >
                Keep my progress
              </Button>
              <Button
                variant="destructive"
                className="h-11 flex-1"
                onClick={() => {
                  actions.reset();
                  setConfirming(false);
                }}
              >
                Delete progress
              </Button>
            </div>
          </div>
        ) : (
          <Button
            variant="outline"
            className="mt-3 h-11 border-2 border-destructive text-destructive"
            onClick={() => setConfirming(true)}
          >
            Delete progress
          </Button>
        )}
      </section>
    </div>
  );
}
