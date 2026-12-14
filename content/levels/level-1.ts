import { lesson, type Level } from "../types";

export const level1: Level = {
  id: 1,
  title: "First conversations",
  blurb: "Go from hello to a short call with someone you love.",
  dialogueId: "d1",
  lessons: [
    lesson(
      "1-1",
      "Saying hello",
      "Greet her at any time of day.",
      [
        {
          title: "Listen for the part that changes",
          body: "Magandang comes from maganda (beautiful). Keep the first word and change the time of day. Listen to each greeting, then try it without looking.",
        },
      ],
      [
        [
          "Kumusta?",
          "How are you?",
          {
            say: "ku-mus-ta",
            alt: ["Kamusta?"],
            note: "A friendly way to open a chat. It can also mean “Hi!” You’ll hear kamusta too.",
          },
        ],
        [
          "Magandang umaga!",
          "Good morning!",
          {
            say: "ma-gan-dang u-ma-ga",
            note: "Umaga means morning. The last sound of magandang is the ng in “sing”.",
          },
        ],
        [
          "Magandang hapon!",
          "Good afternoon!",
          { say: "ma-gan-dang ha-pon", note: "Hapon means afternoon. Say the h gently, as in “home”." },
        ],
        [
          "Magandang gabi!",
          "Good evening!",
          {
            say: "ma-gan-dang ga-bi",
            note: "Say this when you greet someone in the evening. It’s a greeting, not a bedtime wish.",
          },
        ],
      ],
    ),
    lesson(
      "1-2",
      "How are you?",
      "Ask how she is and return the question.",
      [
        {
          title: "Your first back-and-forth",
          body: "Ka and ikaw both refer to one person you’re talking to. Use ka after kumusta. When “you” is a question by itself, use ikaw.",
        },
      ],
      [
        [
          "Kumusta ka?",
          "How are you? (one person)",
          {
            alt: ["Kamusta ka?"],
            note: "Use this with someone you’re close to. Ka makes the person you’re asking explicit.",
          },
        ],
        ["Mabuti naman.", "I’m doing fine.", { note: "A common reply. Naman makes this sound conversational." }],
        ["Ikaw?", "And you?", { note: "After answering, ask the question back with this one word." }],
        ["Ako rin.", "Me too.", { note: "Ako means “I”. Use this when you feel the same way." }],
      ],
    ),
    lesson(
      "1-3",
      "Thank you & goodbye",
      "Thank her and end a call warmly.",
      [
        {
          title: "A warm way to sign off",
          body: "Paalam means goodbye. With someone close, a quick Ingat! (Take care!) often sounds more relaxed.",
        },
      ],
      [
        [
          "Salamat!",
          "Thank you!",
          { say: "sa-la-mat", note: "Listen for the longer middle syllable. Use this for everyday thanks." },
        ],
        [
          "Walang anuman.",
          "You’re welcome.",
          { say: "wa-lang a-nu-man", note: "Say this when someone thanks you." },
        ],
        [
          "Ingat!",
          "Take care!",
          { say: "i-ngat", note: "Try saying this as she leaves for work. The ng stays together." },
        ],
        [
          "Paalam.",
          "Goodbye.",
          { say: "pa-a-lam", note: "Give both a sounds a beat. This can sound more final than Ingat!" },
        ],
      ],
    ),
    lesson(
      "1-4",
      "Sweet things to say",
      "Tell her you love her and say it back.",
      [
        {
          title: "Learn kita as a pair",
          body: "In Mahal kita, kita carries both “I” and “you”. Learn the two words together. To say “too”, slip din between them.",
        },
      ],
      [
        [
          "Mahal kita.",
          "I love you.",
          {
            say: "ma-hal ki-ta",
            note: "Give the last syllable of each word a little more emphasis. Try saying it as one smooth phrase.",
          },
        ],
        [
          "Mahal din kita.",
          "I love you too.",
          {
            note: "Din means “too” here. It follows the l in mahal. After a vowel, as in ako rin, you’ll often hear rin.",
          },
        ],
        [
          "Mahal ko",
          "My love",
          { note: "A term of affection. Ko means “my” here. Try it at the end of a greeting." },
        ],
        [
          "Ang ganda mo!",
          "You’re so beautiful!",
          { note: "Ganda means beauty. The pattern Ang … mo! makes this a compliment." },
        ],
      ],
    ),
    lesson(
      "1-5",
      "Simple replies",
      "Answer a question or ask for a moment.",
      [
        {
          title: "Two beats for yes",
          body: "The two o sounds in oo are separate. Listen slowly, then repeat. Hindi can mean “no” on its own, or “not” in a longer answer.",
        },
      ],
      [
        ["Oo.", "Yes.", { say: "o-o", note: "Use this casual yes with your girlfriend or a friend." }],
        ["Hindi.", "No.", { say: "hin-di", note: "Listen for the quick stop at the end when said on its own." }],
        [
          "Hindi ko alam.",
          "I don’t know.",
          { note: "Alam refers to knowing something. Keep ko between hindi and alam." },
        ],
        ["Sandali.", "Just a moment.", { note: "A short way to ask someone to wait." }],
      ],
    ),
  ],
};
