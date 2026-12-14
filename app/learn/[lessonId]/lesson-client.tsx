"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Lightbulb, Trophy } from "lucide-react";
import { getLesson, path, getDialogue } from "@/content";
import type { Item, Lesson } from "@/content/types";
import { Save, Sound, WordParts } from "@/components/audio";
import { ExerciseView } from "@/components/exercise";
import { Loading, PlayerBar } from "@/components/player-chrome";
import { makeChoice, makeListen, makeTiles, shuffle, type Exercise, wordCount } from "@/lib/exercises";
import { hrefFor } from "@/lib/progress";
import { speak, stop } from "@/lib/speech";
import { actions, useStore } from "@/lib/store";

type Step = { kind: "intro"; item: Item } | { kind: "quiz" | "retry" | "practice"; ex: Exercise };
function stepsFor({ items }: Lesson) {
  const steps: Step[] = [];
  items.forEach((item, i) => {
    steps.push({ kind: "intro", item });
    if (i === 1 || i === items.length - 1) {
      const group = items.slice(i === 1 ? 0 : 2, i + 1);
      shuffle(group).forEach((word, j) =>
        steps.push({
          kind: "practice",
          ex: j === 0 ? makeListen(word, items.slice(0, i + 1)) : makeChoice(word, "tl-en", items.slice(0, i + 1)),
        }),
      );
    }
  });
  steps.push({ kind: "practice", ex: { kind: "speak", item: items[0] } });
  shuffle(items).forEach((item, i) => {
    const ex =
      i === 0
        ? makeListen(item, items)
        : i === 1 && wordCount(item) > 1
          ? makeTiles(item, items)
          : makeChoice(item, "en-tl", items);
    steps.push({ kind: "quiz", ex });
  });
  return steps;
}

export function LessonClient({ lessonId }: { lessonId: string }) {
  const store = useStore();
  const lesson = getLesson(lessonId);
  if (!store) return <Loading />;
  if (!lesson) return <Link href="/learn">Browse lessons</Link>;
  return <Player key={lesson.id} lesson={lesson} />;
}

function Player({ lesson }: { lesson: Lesson }) {
  const [steps, setSteps] = useState(() => stepsFor(lesson));
  const [idx, setIdx] = useState(0);
  const [missed, setMissed] = useState<string[]>([]);
  const [right, setRight] = useState(0);
  const step = steps[idx];
  const next = path[path.findIndex((n) => n.id === lesson.id) + 1];
  const total = lesson.items.length;
  const title = next && (getLesson(next.id)?.title ?? getDialogue(next.id)?.title);
  function advance(ok = true) {
    stop();
    let errors = missed;
    let score = right;
    const needsRetry = !ok && step.kind !== "retry";
    if (step.kind !== "intro") {
      if (ok && step.kind === "quiz") score++;
      if (needsRetry) {
        const item = step.ex.item;
        errors = Array.from(new Set([...errors, item.id]));
        const retry: Step = { kind: "retry", ex: makeChoice(item, "en-tl", lesson.items) };
        const at = Math.min(idx + 3, steps.length);
        setSteps([...steps.slice(0, at), retry, ...steps.slice(at)]);
      }
    }
    setRight(score);
    setMissed(errors);
    if (idx + 1 === steps.length && !needsRetry) {
      actions.completeLesson(
        lesson.id,
        score / total,
        lesson.items.map((i) => i.id),
        errors,
      );
    }
    setIdx(idx + 1);
    window.scrollTo(0, 0);
  }
  if (!step)
    return (
      <div className="study text-center">
        <Trophy className="mx-auto mb-5 text-amber-500" size={54} />
        <h1>Lesson complete!</h1>
        <p className="my-4">
          {right} of {total} quiz answers right on your first try.
        </p>
        <p>
          {missed.length
            ? "Give these another go in Practice today."
            : "Your new phrases are ready for review tomorrow."}
        </p>
        {lesson.items
          .filter((i) => missed.includes(i.id))
          .map((i) => (
            <p className="mt-2 font-bold" key={i.id}>
              {i.tl} · {i.en}
            </p>
          ))}
        <div className="mt-7 grid gap-4">
          {missed.length > 0 && (
            <Link className="cta" href="/review">
              Review tricky phrases
            </Link>
          )}
          {next && (
            <Link className="cta" href={hrefFor(next)}>
              {title} <ArrowRight />
            </Link>
          )}
          <Link href="/">Back home</Link>
        </div>
      </div>
    );
  return (
    <div className="study">
      <PlayerBar value={((idx + 1) / steps.length) * 100} exitHref="/learn" label="Lesson progress" />
      <div className="flex justify-between items-center mb-5">
        <h1 className="!text-2xl">{lesson.title}</h1>
        <span className="text-muted-foreground">
          {idx + 1} / {steps.length}
        </span>
      </div>
      {step.kind === "intro" ? (
        <Intro
          key={idx}
          item={step.item}
          tip={idx === (lesson.id === "1-1" ? 1 : 0) ? lesson.teach[0].body : undefined}
          onNext={() => advance()}
        />
      ) : (
        <div>
          <p className="eyebrow text-leaf mb-4">
            {step.kind === "retry" ? "Try again" : step.kind === "quiz" ? "Quick quiz" : "Practice"}
          </p>
          <ExerciseView ex={step.ex} key={idx} onDone={(r) => advance(r.correct)} />
        </div>
      )}
    </div>
  );
}
function Intro({ item, tip, onNext }: { item: Item; tip?: string; onNext: () => void }) {
  const slow = useStore()?.slowAudio;
  useEffect(() => {
    speak(item.tl, slow);
    return stop;
  }, [item.tl, slow]);
  return (
    <div className="pop">
      <div className="flash">
        <Save item={item} />
        <p className="eyebrow">Listen & repeat</p>
        <h2 lang="tl">{item.tl}</h2>
        {item.say && (
          <p className="syllables" lang="tl">
            {item.say.split(" ").map((word, i) => (
              <span key={i} className="inline-block mx-1">
                {word.replaceAll("-", " · ")}
              </span>
            ))}
          </p>
        )}
        <p className="text-xl">{item.en}</p>
        <Sound text={item.tl} />
      </div>
      <WordParts text={item.tl} />
      {item.note && <p className="mt-5">{item.note}</p>}
      {tip && (
        <div className="tip">
          <Lightbulb size={22} />
          <p>{tip}</p>
        </div>
      )}
      <button className="cta w-full mt-6" onClick={onNext}>
        Continue <ArrowRight size={19} />
      </button>
    </div>
  );
}
