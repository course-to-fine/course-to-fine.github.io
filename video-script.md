# Video script: Course to Fine (≤ 2:00)

The narration is about 268 words: about 1:54 at 140 words a minute. The deck is seven slides: open `slides/open.html` full-screen at 1920×1080 and press → or space to advance (← goes back). Never show `.env`, an API key, or a terminal that prints one.

| Time | On screen | Narration | Words |
|---|---|---|---|
| 0:00–0:12 | **Title card** (`slides/open.html`) | Hi, I'm Brent Thorne, a graduate student in UC Berkeley's Molecular Science and Software Engineering program, now working with Raymond Esquerra and the RoboCam group at San Francisco State. This is Course to Fine. | 34 |
| 0:12–0:24 | **Problem** (`slides/problem.html`) | Our challenge was the Universal SEM Defect Hunt. An agent drives a virtual electron microscope that starts misaligned, somewhere unknown on a chip, through nine defect tasks with one scored attempt each. | 32 |
| 0:24–0:40 | **First 48 hours** (`slides/approach.html`) | We spent the first 48 hours on the instrument: mapping every control, studying image quality, and hardening the interface. That became validation tests, and a gated campaign from sandbox to practice to scored. | 33 |
| 0:40–1:03 | **One scored run** (`slides/run.html`, plays itself, 21 s) | Here is one scored run, coarse to fine. The agent fixes contrast and focus at a hundred times, surveys two tiles for candidates, and rejects the comb at mid magnification. Then it focuses and corrects stigmation at seven thousand times, and measures the rim. Correct, in fifty-six actions. | 48 |
| 1:03–1:18 | **What the verdicts taught us** (`slides/results.html`) | What the process taught us: every verdict is ground truth. A wrong diameter told us to measure the rim at its half fall-off. A "not sharp" told us to shrink the probe. | 32 |
| 1:18–1:37 | **Postmortem** (`slides/postmortem.html`) | Then the postmortem. We had operator-in-the-loop gates, built to proceed when unanswered. During a team call on Teams, nobody answered, and the agent started its scored runs 68 minutes early. Our gates set deadlines, never start times. | 37 |
| 1:37–2:00 | **End card** (`slides/close.html`) | Next time, every irreversible step gets a clock and a human. Thank you to my professors, Teresa Head-Gordon in Chemistry at Berkeley, and John Brewer in Astrophysics and Raymond Esquerra in Chemistry at San Francisco State. Thanks also to our sponsors, Anthropic, Valency, INL and Bracara, and every MLM3 sponsor and organizer. | 52 |

## Shot list
- [ ] 1 Title card: `slides/open.html`, about 12 s
- [ ] 2 Problem: `slides/problem.html`, about 12 s
- [ ] 3 First 48 hours: `slides/approach.html`, about 16 s
- [ ] 4 One scored run: `slides/run.html`, about 23 s. It starts playing when the slide opens (7 steps, 3 s each) and holds on the answer; press R to replay. Start the narration as the slide appears.
- [ ] 5 What the verdicts taught us: `slides/results.html`, about 15 s
- [ ] 6 Postmortem: `slides/postmortem.html`, about 19 s
- [ ] 7 End card: `slides/close.html`, about 23 s

The demo frames are the real frames from the scored particle-diameter run (`sem-defect-hunt-claude/runs/scored/particle-size/20261217T150321/`). Action counts come from that run's trace. `slides/run.html#step=N` shows a single step as a still.

## Before recording
- [ ] Make the code repo public, or change the Code link on the end card and the writeup.
- [ ] Read the script aloud with a timer. If it runs past 2:00, cut the second sentence of the 0:55 segment first.
