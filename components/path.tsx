"use client";
import Link from "next/link";
import {
  ChevronRight,
  Check,
  Play,
  MessagesSquare,
  Heart,
  Coffee,
  Sunrise,
  HandHeart,
  Smile,
  ShoppingBag,
  Users,
  MapPin,
  Soup,
  CircleHelp,
  Hash,
  Gift,
  MessageCircle,
  Home,
  AudioLines,
} from "lucide-react";
import { allLessons, getDialogue, getLesson, type Node } from "@/content";
import { hrefFor, isDone, nextNode } from "@/lib/progress";
import { type State } from "@/lib/store";

const icons = [
  Sunrise,
  MessagesSquare,
  HandHeart,
  Heart,
  Smile,
  Smile,
  Heart,
  Users,
  HandHeart,
  Users,
  CircleHelp,
  MessageCircle,
  MapPin,
  Coffee,
  Soup,
  Hash,
  Hash,
  Home,
  ShoppingBag,
  Gift,
];
export function PathList({ nodes, store }: { nodes: Node[]; store: State }) {
  const next = nextNode(store);
  return (
    <div className="pathlist">
      {nodes.map((node) => {
        const active = node.id === next?.id;
        const done = isDone(node, store);
        const lesson = getLesson(node.id);
        const index = allLessons.findIndex((l) => l.id === node.id);
        const Icon = icons[index] ?? AudioLines;
        return (
          <Link key={node.id} href={hrefFor(node)} className={`step ${active ? "current" : ""}`}>
            <span className={"tile shade" + ((index + 6) % 6)}>
              <Icon size={29} strokeWidth={2.2} fill={Icon === Heart ? "currentColor" : "none"} />
            </span>
            <div>
              <p className="eyebrow">
                {lesson ? "Lesson " + String(index + 1).padStart(2, "0") : "Conversation"}
                {done ? " · Complete" : active ? " · Up next" : ""}
              </p>
              <h3>{lesson?.title ?? getDialogue(node.id)?.title}</h3>
            </div>
            <span className="step-end">
              {done ? (
                <Check className="text-leaf" />
              ) : active ? (
                <Play fill="currentColor" size={17} />
              ) : (
                <ChevronRight size={22} />
              )}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
