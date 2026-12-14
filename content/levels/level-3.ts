import { lesson, type Level } from "../types";

export const level3: Level = {
  id: 3,
  title: "Everyday plans",
  blurb: "Ask about her day, make plans and share a meal.",
  dialogueId: "d3",
  lessons: [
    lesson(
      "3-1",
      "Little questions",
      "Ask who, what, where, how and why.",
      [
        {
          title: "Start with what’s missing",
          body: "Question words can be a whole question in a friendly chat when the topic is already clear. Give them a curious tone. A sharp Ano? can sound abrupt.",
        },
      ],
      [
        ["Sino?", "Who?"],
        ["Ano?", "What?"],
        ["Saan?", "Where?"],
        ["Paano?", "How?"],
        ["Bakit?", "Why?"],
      ],
    ),
    lesson(
      "3-2",
      "Catch up",
      "Ask what happened and who came.",
      [
        {
          title: "Follow the conversation",
          body: "Look for your familiar question word at the beginning. In Mula saan ka?, mula means “from”. Learn each question as a whole for now.",
        },
      ],
      [
        ["Mula saan ka?", "Where are you from?"],
        ["Ano ang nangyari?", "What happened?", { alt: ["Anong nangyari?"] }],
        ["Sino ang dumating?", "Who arrived?", { alt: ["Sinong dumating?"] }],
        ["Para kanino ito?", "Who is this for?"],
        ["Gaano katagal?", "How long?", { note: "Ask about duration, such as the length of a trip." }],
      ],
    ),
    lesson(
      "3-3",
      "Where are you?",
      "Ask where she is and tell her where you are.",
      [
        {
          title: "A location comes first",
          body: "Use nasa before a place. Sa bahay means “at home” in many expressions. When telling someone where you are, start with Nasa bahay …",
        },
      ],
      [
        ["Nasa bahay ka ba?", "Are you at home?"],
        ["Nasa bahay ako.", "I’m at home."],
        ["Dito", "Here", { note: "Near the person speaking." }],
        ["Doon", "Over there", { note: "Away from both speaker and listener." }],
      ],
    ),
    lesson(
      "3-4",
      "At the table",
      "Name everyday foods and drinks.",
      [
        {
          title: "A useful request",
          body: "At the table you can name what you’d like and add po for politeness. Listen for the final vowel in kape.",
        },
      ],
      [
        ["Tubig", "Water"],
        ["Kape", "Coffee"],
        ["Gatas", "Milk"],
        ["Isda", "Fish"],
        ["Tinapay", "Bread"],
      ],
    ),
    lesson(
      "3-5",
      "A dinner date",
      "Recognise dishes and compliment the food.",
      [
        {
          title: "What’s for dinner?",
          body: "When she shares a favourite dish, say its name back to her. Recipes vary by family. Ask her how they make theirs.",
        },
      ],
      [
        ["Adobo", "A dish often braised in vinegar and garlic"],
        ["Sinigang", "A sour soup"],
        ["Tinolang manok", "Chicken soup with ginger"],
        ["Halo-halo", "A mixed shaved-ice dessert"],
        ["Masarap!", "Delicious!", { note: "Try this after the first bite." }],
      ],
    ),
  ],
};
