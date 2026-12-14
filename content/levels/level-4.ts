import { lesson, type Level } from "../types";

export const level4: Level = {
  id: 4,
  title: "Out and about",
  blurb: "Count, shop, point things out and give a gift.",
  dialogueId: "d4",
  lessons: [
    lesson(
      "4-1",
      "One to five",
      "Count small groups together.",
      [
        {
          title: "Count on your fingers",
          body: "Raise a finger with each number. Then try counting down from five without looking at the words.",
        },
      ],
      [
        ["Isa", "One"],
        ["Dalawa", "Two"],
        ["Tatlo", "Three"],
        ["Apat", "Four"],
        ["Lima", "Five"],
      ],
    ),
    lesson(
      "4-2",
      "Up to ten",
      "Count from six to ten.",
      [
        {
          title: "Count things around you",
          body: "Choose a group of objects you can see. Count them slowly. Can you say just the final number again without counting up to it?",
        },
      ],
      [
        ["Anim", "Six"],
        ["Pito", "Seven"],
        ["Walo", "Eight"],
        ["Siyam", "Nine"],
        ["Sampu", "Ten"],
      ],
    ),
    lesson(
      "4-3",
      "This and that",
      "Point out what you mean.",
      [
        {
          title: "Whose side is it on?",
          body: "Imagine a table. Ito is close to you, iyan is close to the listener, and iyon is away from you both. Practise by pointing.",
        },
      ],
      [
        ["Ito", "This (near me)"],
        ["Iyan", "That (near you)"],
        ["Iyon", "That (over there)"],
        ["Ano ito?", "What’s this?", { alt: ["Ano ’to?"] }],
      ],
    ),
    lesson(
      "4-4",
      "At the market",
      "Ask about prices and quantities.",
      [
        {
          title: "Price or number?",
          body: "Magkano asks for a price. Ilang goes with something you can count. Listen for the difference and practise buying fruit.",
        },
      ],
      [
        ["Mangga", "Mango"],
        ["Saging", "Banana"],
        ["Magkano?", "How much?"],
        ["Ilang piraso?", "How many pieces?"],
        ["Magkano lahat?", "How much altogether?"],
      ],
    ),
    lesson(
      "4-5",
      "A little gift",
      "Tell her something is for her.",
      [
        {
          title: "A gift for whom?",
          body: "Para sa means “for”. With the pronouns akin and iyo, you’ll often hear sa shortened and joined to the next word in conversation. Try the full forms first.",
        },
      ],
      [
        ["Para sa iyo.", "For you.", { alt: ["Para sa’yo.", "Para sayo."] }],
        ["Para sa akin?", "For me?", { alt: ["Para sa’kin?", "Para sakin?"] }],
        ["Maraming salamat!", "Thank you very much!"],
        ["Yakap", "Hug"],
        ["Halik", "Kiss"],
      ],
    ),
  ],
};
