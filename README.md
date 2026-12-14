# Salita

A beginner Tagalog course for short everyday conversations, built with Next.js, TypeScript and React. Run `npm ci`, then `npm run dev` and open [the local app](http://localhost:3000).

## Learning path

The four units include 20 lessons, 91 study items and four guided conversations. Start with greetings or jump straight to **Sweet things to say**. The phrasebook supports search in either language, a **For her** filter and personal bookmarks.

Listen and repeat. Check your understanding after two new phrases, try speaking from memory, then do a short quiz. The course records first-attempt scores and schedules missed items for extra practice. Completion records finishing the lesson, not a fluency rating. Practice includes scheduled review, listening, saved phrases and a timed round.

Progress is local to the browser. The new curriculum uses `salita-progress-v2`. It reads the old streak and audio speed if available. The original `tagalog-progress-v1` data is left alone because its lesson and card IDs belong to a different course.

## Pronunciation

There is no browser text-to-speech or external speech service. All playback uses bundled MP3s from human recordings. The normal and slow buttons play the same file, with pitch preservation requested at 75% speed. If playback fails, the app offers a retry and listening exercises can reveal the text.

Of 91 entries, 64 have whole word or phrase recordings. The 27 marked **Word by word** combine separately recorded parts with pauses. These are for sound practice. Speaker changes, pauses, stress and question intonation can differ from natural conversation. The lesson view lets you replay each part. Syllable dividers use ordinary Tagalog spelling. They don't transcribe English sounds.

### Attribution

[Recording credits](content/credits.json) includes the speaker, original licence and Wikimedia Commons source URL for each clip. [Audio map](content/audio.json) lists the exact source keys in playback order for each study entry. Credits are also available in Settings.

The recordings are from Lingua Libre contributors and Icqgirl via Wikimedia Commons. Clips have been trimmed, level-adjusted, resampled and encoded as MP3. Individual recordings retain their listed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) or public domain status. Combined study tracks are licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). These audio terms apply to the recordings.

Language references include [Tagalog for Beginners, University of Hawai‘i Press](https://manifold.uhpress.hawaii.edu/projects/tagalog-for-beginners), [Tagalog pronunciation](https://en.wiktionary.org/wiki/Appendix:Tagalog_pronunciation), [mahal kita](https://en.wiktionary.org/wiki/mahal_kita) and [kita](https://en.wiktionary.org/wiki/kita#Tagalog). The course has not been independently certified by a native-speaking teacher.

## Development

- `npm run check:course` checks active items, answer choices, conversation lines, clip keys, source credits and MP3 headers. Run it separately from the production build since both use the build directory.
- `npm run lint` checks code quality.
- `npm run build` builds the production app.

Edit the active units in `content/levels/level-1.ts` through `level-4.ts`. The two old level drafts and PLAN.md belong to the previous version. The active path is defined in `content/index.ts`. Dialogue options reference exact existing phrases so missing references fail the course check. Supply the corresponding locally licensed recording, audio map entry and speaker credit whenever a new item is added.
