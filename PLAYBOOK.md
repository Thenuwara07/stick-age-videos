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

### Learned from our own numbers
- 02 "You vs a Neanderthal", first 2 hours: 187 views, 98% Shorts feed, 41% stayed to watch, 59% swiped away. Topic works, opening is too slow (the punch came at 1.7 s).
- So: something big must already be happening at 0.0 s and land by 0.5 s (hit, fall, chase, roar). First spoken line 7 words or fewer. First caption is the shocking part, not a lead-in such as "In a fight". Goal: 60% or more stayed to watch.
- 1 Jan 2027, 22:50 (Buffer): 01 = 1 view, 02 = 152 views and 3 likes (Buffer number from 31 Dec, 23:28), 03 and 04 = 0, but both were last measured minutes after going public, so these are not real results yet. Buffer updates about once a day. No new lesson can be drawn; compare again when 03 to 05 have a full day of numbers.

## Facts
- Check every claim against at least one museum, university or science source before writing.
- Say "probably" or "scientists think" where the evidence is uncertain.

## Audience: US, UK, Canada, Australia, Germany, Netherlands, Switzerland
- YouTube has no country targeting for normal uploads. We steer with topic, language and timing.
- Slot A 16:00 UTC = 21:30 Sri Lanka (17:00 Berlin/Amsterdam/Zurich, 16:00 London, 11:00 New York). Slot B 22:00 UTC = 03:30 Sri Lanka next day (17:00 New York, 14:00 Vancouver, 09:00 Sydney).
- Every day: at least 1 of the 2 Shorts tells a story from one of the 7 countries. Rotate so each country appears about once a week, and name the place in the video or title.
- Plain international English, short sentences, no Sri Lankan or other local references. Give sizes as feet and metres, for example "3 feet, about 1 metre".
- Automatic dubbing is on (since 31 Dec 2026). YouTube then makes German, Dutch and other audio, subtitles and titles itself. Clear speech, short sentences and no puns that only work in English help it. Keep important meaning in the pictures too.

## Build
`VOICE_DIR=<folder with k.onnx and v.bin> python3 engine/build.py episodes/NNN` renders `episodes/NNN/out.mp4`.
Add `frames 0 2 5 ...` to preview single frames first.
Voice model files: github.com/thewh1teagle/kokoro-onnx, release model-files-v1.0.

## Sources used
- 002: Natural History Museum (London) "Who were the Neanderthals?"; History.com on Neanderthal strength and 1-2% DNA; Discover Magazine on strength.
- 003: Washington University in St. Louis (2017) and Smithsonian on Shanidar 1.

- 004: Leiden University (2018) on the Bonn-Oberkassel puppy; UCL (2026) on the oldest dogs; National Geographic on wolf self-domestication (one idea, not proven).
- 005: Australian Museum and Natural History Museum (London) on Homo floresiensis; National Geographic on the giant stork and small Stegodon; Smithsonian's National Zoo on Komodo dragon size; PBS NOVA on island dwarfism.
- 006: Sala et al. 2015, PLOS ONE "Lethal Interpersonal Violence in the Middle Pleistocene" (skull 17); Binghamton University news release; NPR. Say "probably": it is the scientists' best explanation.
- 007: Cornell University news (2020) and National Geographic on the White Sands trackway. The walker was a woman or possibly a young man; sources give over 10,000 to about 13,000 years. Where the child went is unknown.

## Upload with Buffer (default, no computer needed)
Buffer organization "My organization" 6b369693ca0f47fe6497d714, YouTube channel "Ug Survives" 6b3697c9ff36e1dda25e0e7a. Free plan: at most 10 scheduled posts.
Problem, 1 Jan 2027: create_post was refused with "Automatic publishing to YouTube is not available on the Free plan right now." Uploading the file works, scheduling does not. Waiting for the user's decision. Until it is solved, title and description for each video are in `episodes/NNN/youtube.txt`.
1. Copy the render to `shorts/ug-survives-short-NN.mp4`, commit, push to branch `videos`, note the full commit hash.
2. `upload_asset` with url `https://raw.githubusercontent.com/Thenuwara07/stick-age-videos/<hash>/shorts/<file>`. Wait for status "ready"; size must match, 1080x1920, about 25-35 s.
3. `create_post`: schedulingType automatic, mode customScheduled, dueAt with +05:30 offset, text = description, assets [{video:{id}}], metadata.youtube {type short, title, categoryId "27", privacy public, madeForKids false, notifySubscribers true, isAiGenerated false (true only while videos are plain cartoons with a generic voice)}.
4. `get_post` and read back title, text and time. Never use shareNow.
Shorts scheduled in YouTube Studio itself (01-05) do not show as scheduled in Buffer: check the log below too.

## Upload by hand (fallback: built-in browser, YouTube Studio)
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
| 06 | This case has been open for 430,000 years | NOT SCHEDULED, Buffer refused (planned 2 Jan 2027, 21:30) |
| 07 | Don't drop the toddler! (true story, USA) | NOT SCHEDULED, Buffer refused (planned 3 Jan 2027, 03:30) |

Country stories so far: Germany 04 (part), USA 07. Next: UK, Canada, Australia, Netherlands, Switzerland.

## Idea bank (check facts first)
- You vs a Homo erectus: who runs further?
- Ug invents fire and ruins everyone's sleep
- UK: Cheddar Man, or 850,000-year-old footprints on a beach at Happisburgh
- Netherlands: Krijn, the Neanderthal pulled out of the North Sea
- Switzerland: Ice Age and lake-village finds; the Alps when they were covered in ice
- Canada: how people lived beside the last ice sheet (check the newest dates)
- Australia: Lake Mungo, or giant wombat relatives people lived with
- Germany's 300,000-year-old spears still work (Schoeningen)
- A girl with two different human parents (Denny, Denisova)
- Britain's first people walked across what is now sea (Doggerland)
- Australia's first people had to cross open sea
- Why the Ice Age would break you in one night
