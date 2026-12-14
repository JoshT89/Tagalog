"use client";
import Link from "next/link";
import {
  ArrowRight,
  Clock3,
  Heart,
  Headphones,
  ChevronRight,
  BookOpen,
  CheckCircle2,
  Repeat2,
} from "lucide-react";
import { allItems, allLessons, getLesson, getDialogue, path } from "@/content";
import { Loading } from "@/components/player-chrome";
import { PathList } from "@/components/path";
import { Save, Sound } from "@/components/audio";
import { dueCards, hrefFor, nextNode } from "@/lib/progress";
import { useNow } from "@/lib/clock";
import { useStore } from "@/lib/store";

const love = ["Mahal kita.", "Ang ganda mo!", "Mahal din kita.", "Ingat!", "Para sa iyo.", "Mahal ko", "Yakap"];
export default function Dashboard() {
  const store = useStore();
  const now = useNow();
  if (!store) return <Loading />;
  const due = dueCards(store, now).length;
  const next = nextNode(store);
  const lesson = next && getLesson(next.id);
  const title = lesson?.title ?? (next && getDialogue(next.id)?.title);
  const n = next ? path.indexOf(next) : 0;
  const completed = Object.keys(store.lessons).length;
  const date = new Date(now);
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  const word = allItems.find((i) => i.tl === love[completed ? day % love.length : 0])!;
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">
            <span /> Tagalog <b>•</b> Beginner
          </p>
          <h1 lang="tl">Kumusta{store.name.trim() ? ", " + store.name.trim() : ""}!</h1>
          <p>
            {!next ? (
              "You’ve finished the course. Keep practising!"
            ) : n === 0 ? (
              "Let’s start with your first Tagalog greetings."
            ) : (
              <>
                Up next <strong>· {title}</strong>
              </>
            )}
          </p>
          <div className="hero-actions">
            <Link className="cta" href={next ? hrefFor(next) : "/review"}>
              {next
                ? n === 0
                  ? "Start lesson"
                  : lesson
                    ? "Continue learning"
                    : "Start conversation"
                : "Practice"}
              <ArrowRight size={21} />
            </Link>
            {next && (
              <span>
                <Clock3 size={17} />
                {lesson ? "5" : "3"} min
              </span>
            )}
          </div>
        </div>
      </section>
      <div className="homegrid">
        <section>
          <div className="section-title">
            <h2>Your learning path</h2>
            <Link href="/learn">
              All lessons <ArrowRight size={17} />
            </Link>
          </div>
          <PathList nodes={path.slice(n, n + 4)} store={store} />
        </section>
        <aside>
          <section className="love">
            <div className="flex items-center justify-between">
              <p className="eyebrow flex items-center gap-2">
                <Heart size={17} fill="currentColor" />
                For your girlfriend
              </p>
              <Save item={word} />
            </div>
            <svg className="letter" viewBox="0 0 110 91" aria-hidden>
              <g transform="rotate(13 54 54)" stroke="#d55961" strokeWidth="2" strokeLinejoin="round">
                <rect x="19" y="30" width="71" height="47" rx="6" fill="#fff8ec" />
                <path d="M20 74l34-27 35 27M20 33l34 27 35-27" fill="#ffe3d8" />
                <path fill="#fa6567" d="M54 65c-31-18-7-28 0-17 7-11 31-1 0 17Z" />
              </g>
              <path fill="#ec6268" d="M77 26c-20-10-6-18-1-11 4-8 17-3 1 11ZM94 37c-8-10 1-11 2-6 5-4 10 2-2 6Z" />
              <path stroke="#ea8a69" strokeWidth="3" strokeLinecap="round" d="M16 24l-6-2m10-5-4-5m11 2V8" />
            </svg>
            <h2 lang="tl">{word.tl}</h2>
            <p>{word.en}</p>
            <Sound text={word.tl} waveform />
            <Link href="/phrasebook#love">
              More sweet phrases <ChevronRight size={17} />
            </Link>
          </section>
          <section className="stats">
            <h2>Your progress</h2>
            <p>
              <BookOpen />
              Lessons completed{" "}
              <b>
                {completed} / {allLessons.length}
              </b>
            </p>
            <p>
              <CheckCircle2 />
              Words & phrases <b>{Object.keys(store.cards).length}</b>
            </p>
            <Link href="/review">
              {due ? <Repeat2 /> : <Headphones />}
              {due ? due + " due for review" : "Listening practice"}
              <ChevronRight />
            </Link>
          </section>
        </aside>
      </div>
    </>
  );
}
