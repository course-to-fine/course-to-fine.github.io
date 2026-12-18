# Video script: Course to Fine (≤ 2:00)

The narration is about 265 words: about 1:54 at a relaxed 140 words a minute, which leaves room for pauses. Record the slides full-screen at 1920×1080 from `slides/open.html` and `slides/close.html`. Never show `.env`, an API key, or a terminal that prints one.

| Time | On screen | Narration | Words |
|---|---|---|---|
| 0:00–0:12 | **Title card** (`slides/open.html`) | Hi, I'm Brent Thorne, a graduate student in UC Berkeley's Molecular Science and Software Engineering program, now working with Raymond Esquerra and the RoboCam group at San Francisco State. This is Course to Fine. | 34 |
| 0:12–0:28 | MEMS mosaic (site hero), slow zoom | Our challenge was the Universal SEM Defect Hunt. An agent drives a virtual scanning electron microscope that starts misaligned, somewhere unknown on a chip. It has nine tasks: find or measure a defect, with one scored attempt each. | 38 |
| 0:28–0:55 | Scroll the research docs, then the test suite running green | We spent the first 48 hours on the instrument, not the leaderboard. We mapped every control, studied image quality, and hardened the network interface so every stage move is read back and every write is traced. The code became a set of validation tests and confirmations. We turned those into a directed campaign, gated from sandbox to practice to freeze to scored. | 62 |
| 0:55–1:15 | Leaderboard table on `writeup.html`, then the two scored answer frames | The result: four of nine correct, for 3597.12 points. Each solved run took 24 to 56 actions. What worked was treating every practice verdict as ground truth. A wrong diameter, or a "not sharp", told us exactly what to change next. | 41 |
| 1:15–1:35 | Postmortem timeline: "14:57 scored start" against "16:05 window opens" | Then the postmortem. We had operator-in-the-loop gates, built to proceed when unanswered. During a team call on Teams, nobody answered, and the agent started its scored runs 68 minutes early. Our gates set deadlines, never start times. | 37 |
| 1:35–2:00 | **End card** (`slides/close.html`) | Next time, every irreversible step gets a clock and a human. Thank you to my professors, Teresa Head-Gordon in Chemistry at Berkeley, and John Brewer in Astrophysics and Raymond Esquerra in Chemistry at San Francisco State. Thanks also to our sponsors, Anthropic, Valency, INL and Bracara, and every MLM3 sponsor and organizer. | 52 |

## Shot list
- [ ] Title card: `slides/open.html`, held about 12 s
- [ ] Hero mosaic: `index.html` header or `assets/mems-overview.png`, slow zoom
- [ ] Research docs scroll: `sem-defect-hunt-agent/docs/research/` (decision cards, instrument guide)
- [ ] Tests running green: `uv run pytest -q` in `sem-defect-hunt-claude`, with no secrets on screen
- [ ] Results: the table on `writeup.html` and `assets/scored-particle-size.jpg`, `assets/scored-patch-unetched.jpg`
- [ ] Postmortem timeline: the Postmortem section of `writeup.html`, with 14:57 and 16:05 highlighted
- [ ] End card: `slides/close.html`, held about 25 s

## Before recording
- [ ] Make the code repo public, or change the Code link on the end card and the writeup.
- [ ] Read the script aloud with a timer. If it runs past 2:00, cut the second sentence of the 0:55 segment first.
