import type { Dialogue, Turn } from "./types";
import { level1 } from "./levels/level-1";
import { level2 } from "./levels/level-2";
import { level3 } from "./levels/level-3";
import { level4 } from "./levels/level-4";

// Reuse the exact lesson text and audio in conversation and feedback.
function find(tl: string) {
  const item = [level1, level2, level3, level4]
    .flatMap((l) => l.lessons)
    .flatMap((l) => l.items)
    .find((i) => i.tl === tl);
  if (!item) throw Error("Missing conversation item " + tl);
  return item;
}
function them(tl: string): Turn {
  const item = find(tl);
  return { who: "them", tl, en: item.en.replace(" (one person)", "") };
}
function reply(prompt: string, right: string, ...others: string[]): Turn {
  return {
    who: "you",
    prompt,
    options: [right, ...others].map((tl) => {
      const { en, note } = find(tl);
      return {
        tl,
        en,
        correct: tl === right,
        why:
          note ?? (tl === right ? "Try saying your reply aloud." : "Look for the phrase that matches the prompt."),
      };
    }),
  };
}
function type(prompt: string, model: string, why: string): Turn {
  const { en, alt } = find(model);
  return { who: "you", prompt, model, modelEn: en, accept: [model, ...(alt ?? [])], why };
}

export const dialogues: Dialogue[] = [
  {
    id: "d1",
    level: 1,
    title: "A morning call",
    scene: "Your girlfriend calls before work. Start the day with a few words in Tagalog.",
    partner: "Your girlfriend",
    turns: [
      them("Magandang umaga!"),
      reply("Wish her a good morning too.", "Magandang umaga!", "Magandang hapon!", "Magandang gabi!"),
      them("Kumusta ka?"),
      reply("Tell her you’re doing fine.", "Mabuti naman.", "Salamat!", "Walang anuman."),
      them("Mahal kita."),
      type("Say “I love you too.”", "Mahal din kita.", "Put din between mahal and kita."),
      them("Ingat!"),
    ],
  },
  {
    id: "d2",
    level: 2,
    title: "After a long day",
    scene: "You’re both tired and ready for dinner. Check in with each other.",
    partner: "Your girlfriend",
    turns: [
      them("Kumusta?"),
      reply("Tell her you’re tired.", "Pagod ako.", "Masaya ako.", "Ikaw?"),
      them("Ako rin."),
      reply("Ask if she’s hungry.", "Gutom ka ba?", "Pagod ka ba?", "Gutom ako."),
      them("Oo."),
      type("Invite her to eat.", "Kain tayo!", "Use tayo to include her."),
    ],
  },
  {
    id: "d3",
    level: 3,
    title: "Dinner at home",
    scene: "You’re on the phone deciding what to have for dinner.",
    partner: "Your girlfriend",
    turns: [
      them("Nasa bahay ka ba?"),
      reply("Say yes.", "Oo.", "Hindi.", "Sandali."),
      them("Gutom ka ba?"),
      reply("Tell her you’re hungry.", "Gutom ako.", "Pagod ako.", "Kumusta?"),
      them("Kain tayo!"),
      reply("Suggest the sour soup.", "Sinigang", "Tinolang manok", "Halo-halo"),
      them("Masarap!"),
    ],
  },
  {
    id: "d4",
    level: 4,
    title: "A sweet surprise",
    scene: "You’ve brought her some mangoes. She spots the bag.",
    partner: "Your girlfriend",
    turns: [
      them("Ano ito?"),
      reply("Tell her it’s mango.", "Mangga", "Saging", "Isda"),
      them("Para kanino ito?"),
      reply("Tell her it’s for her.", "Para sa iyo.", "Para sa akin?", "Ikaw?"),
      them("Maraming salamat!"),
      type("Say “You’re welcome.”", "Walang anuman.", "Start with walang."),
    ],
  },
];
