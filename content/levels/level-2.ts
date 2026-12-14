import { lesson, type Level } from "../types";

export const level2: Level = {
  id: 2,
  title: "You and me",
  blurb: "Talk about feelings, family and people you know.",
  dialogueId: "d2",
  lessons: [
    lesson(
      "2-1",
      "How I feel",
      "Tell her how your day is going.",
      [
        {
          title: "Start with the feeling",
          body: "For “I’m tired”, say the feeling first and put ako after it. There’s no separate word for “am” here. Swap in another feeling to change your answer.",
        },
      ],
      [
        ["Masaya ako.", "I’m happy."],
        ["Pagod ako.", "I’m tired."],
        ["Gutom ako.", "I’m hungry."],
        [
          "Masaya tayo.",
          "We’re happy (including you).",
          { note: "Replace ako with tayo to include the person you’re talking to." },
        ],
      ],
    ),
    lesson(
      "2-2",
      "Checking in",
      "Turn a feeling into a question.",
      [
        {
          title: "Add ba to ask",
          body: "Use ba for a yes or no question. The short word ka goes before ba. With the longer ako, ba usually comes first.",
        },
      ],
      [
        ["Pagod ka ba?", "Are you tired?"],
        ["Gutom ka ba?", "Are you hungry?"],
        ["Masaya ka ba?", "Are you happy?"],
        [
          "Kain tayo!",
          "Let’s eat!",
          { note: "Tayo includes the person you’re speaking to. This is a casual invitation." },
        ],
      ],
    ),
    lesson(
      "2-3",
      "Meet the family",
      "Recognise words for close family.",
      [
        {
          title: "More than family titles",
          body: "Ate is also a respectful way to address a slightly older woman. The equivalent for an older brother is Kuya. Listen to how your girlfriend addresses people in her family.",
        },
      ],
      [
        ["Nanay", "Mum"],
        ["Tatay", "Dad"],
        ["Ate", "Older sister"],
        ["Lola", "Grandmother"],
        ["Lolo", "Grandfather"],
        ["Kapatid", "Sibling", { note: "This word doesn’t specify age or gender." }],
      ],
    ),
    lesson(
      "2-4",
      "Showing respect",
      "Greet her family politely.",
      [
        {
          title: "Listen for po",
          body: "Po adds respect, especially with elders. Kayo can address one person respectfully or several people. Follow the family’s lead on how formal to be.",
          culture: true,
        },
      ],
      [
        ["Magandang umaga po.", "Good morning (polite)."],
        ["Kumusta po kayo?", "How are you? (polite)", { alt: ["Kamusta po kayo?"] }],
        ["Salamat po.", "Thank you (polite)."],
        ["Hindi po.", "No (polite).", { note: "For a polite yes you’ll often hear opo." }],
      ],
    ),
    lesson(
      "2-5",
      "Who’s who",
      "Talk about your friends and family.",
      [
        {
          title: "Two kinds of we",
          body: "Tayo includes the person listening. Kami leaves them out. Siya can mean he or she. Tagalog doesn’t make that distinction here.",
        },
      ],
      [
        ["Siya", "He or she"],
        ["Sila", "They"],
        ["Tayo", "We (including you)"],
        ["Kami", "We (excluding you)"],
        [
          "Kaibigan ko siya.",
          "He or she is my friend.",
          { note: "Kaibigan is friend. Ko tells you whose friend." },
        ],
      ],
    ),
  ],
};
