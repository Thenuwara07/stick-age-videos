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
