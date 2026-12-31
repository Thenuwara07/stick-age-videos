# Ug Survives: how each Short is made

## Format
- Vertical 1080x1920, 25-35 s, one idea, one story. English voice (am_michael, speed 1.08).
- Frame 1 already shows the conflict and the first caption. No logo, no intro, no white flash.
- Something changes every 1-3 s (new scene, zoom, sound effect, score or lives counter).
- A counter at the top (score, lives, timer) gives a reason to stay to the end.
- Twist or warm ending, then one short question for the comments.
- Every episode needs its own story, scenes and joke. Never re-skin an old one: templated videos fail YouTube's inauthentic-content rule.

## Hooks (niche check, 31 Dec 2026)
- Works: them vs us ("How strong were early humans compared to us", 6.7M), blunt opinion ("Why the Ice Age sucked", 16.8M), you in danger ("Your tribe left you to die", 1.3M in 13 days).
- Weak: "How did early humans survive...", "What did ancient humans eat?" (0-2,000 views, dozens of near-identical channels).
- Never copy another channel's title, script or drawings.

## Facts
- Check every claim against at least one museum, university or science source before writing.
- Say "probably" or "scientists think" where the evidence is uncertain.

## Audience: US, UK, CA, AU, DE, NL, CH
- Slot A 16:00 UTC (17:00 Berlin, 16:00 London, 11:00 New York). Slot B 22:00 UTC (17:00 New York, 09:00 Sydney).
- YouTube has no country targeting for normal uploads; language, topic and timing are what we control.

## Build
`VOICE_DIR=<folder with k.onnx and v.bin> python3 engine/build.py episodes/NNN` renders `episodes/NNN/out.mp4`.
Add `frames 0 2 5 ...` to preview single frames first.
Voice model files: github.com/thewh1teagle/kokoro-onnx, release model-files-v1.0.

## Sources used
- 002: Natural History Museum (London) "Who were the Neanderthals?"; History.com on Neanderthal strength and 1-2% DNA; Discover Magazine on strength.
- 003: Washington University in St. Louis (2017) and Smithsonian on Shanidar 1.

- 004: Leiden University (2018) on the Bonn-Oberkassel puppy; UCL (2026) on the oldest dogs; National Geographic on wolf self-domestication (one idea, not proven).
- 005: Australian Museum and Natural History Museum (London) on Homo floresiensis; National Geographic on the giant stork and small Stegodon; Smithsonian's National Zoo on Komodo dragon size; PBS NOVA on island dwarfism.

## Upload (built-in browser, YouTube Studio)
Channel: Ug Survives, @UgSurvives, id UCp_Yi80iuHDvPhncMOJCfaA. Always check this id is in the Studio address before uploading.
1. Copy the render to `shorts/ug-survives-short-NN.mp4`, commit, push to branch `videos`, note the commit hash and file size.
2. Open `https://studio.youtube.com/channel/UCp_Yi80iuHDvPhncMOJCfaA/videos/upload?d=ud`.
3. In the page, fetch `https://raw.githubusercontent.com/Thenuwara07/stick-age-videos/<hash>/shorts/<file>`, check the size, wrap it in a File, put it in `ytcp-uploads-file-picker input[type=file]` with a DataTransfer and dispatch `change`.
4. Title and description: focus the first and second `[contenteditable]` in `ytcp-uploads-dialog`, select all, type. End the description with a space so the hashtag menu closes. Read both back.
5. Radio buttons by name: VIDEO_MADE_FOR_KIDS_NOT_MFK, then Show more, VIDEO_PAID_PRODUCT_PLACEMENT_NO, VIDEO_HAS_ALTERED_CONTENT_NO (true only while videos are plain cartoons with a generic voice). Category Education, language English.
6. Next x3. Checks must say "No issues found".
7. Visibility: click `#second-container-expand-button`, set date and time (studio shows Sri Lanka time), press Schedule. Never "Publish now". Typing the time does not stick: click the time box and pick the time from its list. If the browser drops out, look at the Shorts list first; a half-finished upload is there as a Draft (Edit draft), so never upload it twice.
8. Slots in Sri Lanka time: A 21:30, B 03:30 (next calendar day).

## Published and scheduled
| No | Title | Goes public (Sri Lanka) |
|---|---|---|
| 01 | You wouldn't last 24 hours in the Stone Age | 31 Dec 2026, 00:2x |
| 02 | You vs a Neanderthal: who wins? | 31 Dec 2026, 21:30 |
| 03 | This man should have died 4 times (true story) | 1 Jan 2027, 03:30 |
| 04 | Your dog's ancestor could have eaten you | 1 Jan 2027, 21:30 |
| 05 | You're 1 metre tall. Your neighbour is a dragon. | 2 Jan 2027, 03:30 |

## Idea bank (check facts first)
- You vs a Homo erectus: who runs further?
- Ug invents fire and ruins everyone's sleep
- The oldest murder mystery (Sima de los Huesos skull 17)
- Germany's 300,000-year-old spears still work (Schoeningen)
- A girl with two different human parents (Denny, Denisova)
- Britain's first people walked across what is now sea (Doggerland)
- Australia's first people had to cross open sea
- Why the Ice Age would break you in one night
