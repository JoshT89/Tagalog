"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { BookOpen, House, Dumbbell, Settings, BookMarked } from "lucide-react";
import { currentStreak, useStore } from "@/lib/store";
import { useNow } from "@/lib/clock";
import { dueCards } from "@/lib/progress";
import { stop } from "@/lib/speech";

const tabs = [
  { href: "/", label: "Home", icon: House },
  { href: "/learn", label: "Lessons", icon: BookOpen },
  { href: "/review", label: "Practice", icon: Dumbbell },
  { href: "/phrasebook", label: "Phrasebook", icon: BookMarked },
];

export function Nav() {
  const pathname = usePathname();
  const store = useStore();
  const now = useNow();
  const due = store ? dueCards(store, now).length : 0;
  const days = store ? currentStreak(store, now) : 0;
  useEffect(() => () => stop(), [pathname]);
  if (/^\/(learn|talk)\/.+/.test(pathname)) return null;
  return (
    <header className="sitehead">
      <div className="wrap bar">
        <Link href="/" className="brand">
          <svg viewBox="0 0 48 48" width="44" aria-hidden>
            <path fill="#008970" d="M3 23C3 11 11 3 24 3s21 8 21 20-9 20-21 20q-4 0-8-1L5 46l2-11q-4-5-4-12" />
            <g fill="#ffda58" stroke="#ffda58" strokeWidth="3" strokeLinecap="round">
              <circle cx="24" cy="23" r="6" />
              {Array.from({ length: 8 }, (_, i) => (
                <path key={i} transform={`rotate(${45 * i} 24 23)`} d="M24 10v3" />
              ))}
            </g>
          </svg>
          Salita
        </Link>
        <nav aria-label="Main">
          {tabs.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
              <Icon size={20} strokeWidth={2.3} />
              {label}
              {href === "/review" && due > 0 && <small>{due}</small>}
            </Link>
          ))}
        </nav>
        <div className="tools">
          <svg role="img" aria-label="Philippines" width="31" height="22" viewBox="0 0 34 23">
            <clipPath id="flag">
              <rect width="34" height="23" rx="4" />
            </clipPath>
            <g clipPath="url(#flag)">
              <path fill="#1650b7" d="M0 0h34v12H0z" />
              <path fill="#ed3348" d="M0 11.5h34V23H0z" />
              <path fill="white" d="M0 0l17 11.5L0 23z" />
              <circle fill="#ffbb00" cx="6" cy="11.5" r="3" />
              <path stroke="#ffbb00" strokeWidth="1.6" d="M2 5h1M2 18h1M11 11.5h1" />
            </g>
          </svg>
          <div className="streak" aria-label={days + " day streak"} title={days + " day streak"}>
            <svg width="24" viewBox="0 0 24 28" aria-hidden>
              <path fill="#ff7437" d="M11 1C10 8 2 10 2 17a10 10 0 0020 0c0-4-2-8-4-10 0 3-1 4-2 4 0-4-2-8-5-10" />
              <path fill="#ffd15a" d="M12 13c0 3-5 5-5 9a5 5 0 0010 0c0-4-3-7-5-9" />
            </svg>
            {days}
          </div>
          <Link href="/settings" aria-label="Settings">
            <Settings size={23} />
          </Link>
        </div>
      </div>
    </header>
  );
}
