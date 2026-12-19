# Course to Fine

Public team page for the Machine Learning for Microscopy Hackathon 3 (Dec 15–17, 2026).

GitHub Pages serves this repository at [course-to-fine.github.io](https://course-to-fine.github.io/).

## Page

- `index.html` and `styles.css` are the team page, including public notes on the problem and the Virtual SEM, a sandbox MEMS survey, and the 17 December scored results.
- `instrument.html` is how the agent ran the Virtual SEM and what each of the nine defects took, with each claim checked against the SEM literature (Valency). Its source is `docs/INSTRUMENT_WRITEUP.md` in sem-defect-hunt-claude.
- `writeup.html` is the 1–2 page project writeup (approach, results, success, postmortem). It prints to two Letter pages.
- `gallery.html` shows the sharpest frame the agent took of each defect, the 15 kV / 5 kV ASIC pair, and stitched mosaics of the four specimens. Frames were picked from about 5,700 non-mock frames by magnification, sharpness and the twin's verdict. Images are in `assets/gallery/`, with only a linear 0.5–99.5 percentile stretch.
- `slides/` is the seven-slide video deck (open, problem, approach, run, lessons, postmortem, close). `run.html` replays a real scored run step by step from `assets/run/`. Open `slides/open.html` full-screen at 1920×1080; arrow keys or space step through it. `video-script.md` is the narration, with timings and a shot list.
- `assets/` holds the survey frames: the die mosaic, the candidate map, three close-ups, and two scored answer frames (`scored-*.jpg`).
- `.nojekyll` keeps Pages from running a Jekyll build.

**Notes**

- Private campaign writeups stay in the private repositories. The survey frames are from a sandbox session, not a scored attempt. The leaderboard table repeats only scores the twin returned on 17 December.
