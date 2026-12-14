"use client";
import { useState, useEffect } from "react";
import { Search, Heart, Bookmark } from "lucide-react";
import { allItems, levels } from "@/content";
import { Save, AudioButton } from "@/components/audio";
import { useStore } from "@/lib/store";
import { norm } from "@/lib/exercises";

export default function Phrasebook() {
  const store = useStore();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  useEffect(() => {
    const update = () => {
      setFilter(window.location.hash === "#love" ? "For her" : "All");
    };
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const items = allItems.filter((item) => {
    if (!norm(item.tl + " " + item.en).includes(norm(query))) return false;
    if (filter === "For her") return /^(1-4|4-5|2-2|1-2):/.test(item.id);
    if (filter === "Saved") return store?.saved.includes(item.id);
    return filter === "All" || item.id.startsWith(levels.find((l) => l.title === filter)?.id + "-");
  });
  return (
    <div className="catalog">
      <h1>Phrasebook</h1>
      <p>Find a phrase, play it aloud and save it for later.</p>
      <label className="search">
        <Search />
        <input
          type="search"
          aria-label="Search phrases"
          placeholder="Search in Tagalog or English"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <div className="filter">
        {["All", "For her", "Saved", ...levels.map((l) => l.title)].map((f) => (
          <button
            key={f}
            aria-pressed={f === filter}
            onClick={() => {
              setFilter(f);
              history.replaceState(null, "", f === "For her" ? "#love" : location.pathname);
            }}
          >
            {f === "For her" ? <Heart size={17} /> : f === "Saved" ? <Bookmark size={17} /> : null}
            {f}
          </button>
        ))}
      </div>
      <div className="phrasegrid">
        {items.map((i) => (
          <article key={i.id} className="panel">
            <AudioButton text={i.tl} label={"Play " + i.tl} />
            <div>
              <h3 lang="tl">{i.tl}</h3>
              <p>{i.en}</p>
              {i.note && (
                <details>
                  <summary>Usage tip</summary>
                  {i.note}
                </details>
              )}
            </div>
            <Save item={i} />
          </article>
        ))}
      </div>
      {!items.length && (
        <p role="status">
          {filter === "Saved" && !query
            ? "Tap a bookmark to save your first phrase."
            : "No matches. Try a shorter search or a different topic."}
        </p>
      )}
    </div>
  );
}
