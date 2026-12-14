"use client";
import { levels, path } from "@/content";
import { PathList } from "@/components/path";
import { Loading } from "@/components/player-chrome";
import { useStore } from "@/lib/store";
export default function Lessons() {
  const store = useStore();
  if (!store) return <Loading />;
  return (
    <div className="catalog">
      <h1>Lessons</h1>
      <p>Start with unit one or jump to a topic you want to use today.</p>
      <div className="units">
        {levels.map((l) => (
          <section key={l.id}>
            <p className="eyebrow text-leaf">Unit {l.id}</p>
            <h2>{l.title}</h2>
            <p>{l.blurb}</p>
            <PathList nodes={path.filter((n) => n.level === l.id)} store={store} />
          </section>
        ))}
      </div>
    </div>
  );
}
