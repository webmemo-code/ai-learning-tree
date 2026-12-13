# AI Learning Tree

**My AI learning journey from September 2023 to today, drawn from the work I actually did.**

[![The live view: this image re-captures itself after every nightly update](https://webmemo-code.github.io/ai-learning-tree/assets/tree-latest.png)](https://webmemo-code.github.io/ai-learning-tree/)

**[Open the live view](https://webmemo-code.github.io/ai-learning-tree/)**: it opens in any browser.
Drag to orbit, scroll to zoom, hover a shape for its numbers.

Every night at 23:00 UTC (midnight in Zurich in winter, 01:00 in summer) the
project collects my latest work: commits, pull requests, code reviews and issues
on GitHub. It then rebuilds the picture above. Every shape comes from a recorded
trace of work. Only two things are written by hand: which kinds of work a project
counts toward, and a handful of milestones.

As of 13 December 2026 (the date of the screenshots below), the record held
**5,209 events** across **40 GitHub projects**, starting with a single Jupyter
notebook in September 2023. The shapes are drawn from the **3,718 commits** among
them (25 of them notebook files); pull requests, reviews and issues are counted in
the record and the year summary, not in the shapes.

## How to read it

![The whole view: two objects side by side, panels left and right](docs/documentation/time-axis/01-overview.png)

The view shows the same history twice, side by side:

- **Left: nine kinds of work.** One glowing column, one month per band.
- **Right: four areas.** The same work grouped coarser, one box per quarter.

The panels on either side explain what each mark means and give the exact numbers.

### Time runs upward

The oldest work sits at the bottom, the newest at the top. Each band is one
month. A month with no activity at all is drawn as a **dark red gap**, not
smoothed over: the gaps are part of the story.

### The direction says what kind of work

![The ground ring: each direction around the stem is one kind of work](docs/documentation/time-axis/02-ground-compass.png)

The ring on the ground works like a compass. Each direction stands for one kind
of work, and each kind has its own colour throughout the view:

| Area | Kinds of work |
| --- | --- |
| **Create** | copy (writing) · images · video · 3d |
| **Automate** | workflows · agents |
| **Distribute** | seo · geo (optimising for AI search engines) |
| **Build** | coding |

When a month bulges toward "geo", most of that month's work went into geo.

### The early years: one thin stem

![2023 and 2024: a thin stem with a few points of light](docs/documentation/time-axis/03-early-years.png)

My first experiments were notebooks in Google Colab and Jupyter, low-code work
that left only a file date behind. In 2023 and 2024 the stem is thin and mostly
green (workflows): a handful of scripts a year and long quiet stretches. The
red-banded months are months with no trace at all.

### The recent months: wide and many-coloured

![2025 to 2026: the column widens and takes on many colours at once](docs/documentation/time-axis/04-recent-months.png)

From 2025 the column widens and changes character. Early on, one kind of work
filled each month. Now several run in parallel: a month in late 2026 carries
geo, coding, copy and workflows at the same time. That shift, from one thing at
a time to many at once, is the clearest sign of growth in the whole picture.

### Solid shape and faint ghost

Many projects are more than one kind of work. A photo-publishing tool is image
work, but it is also automation, and it uses AI agents. Each commit is therefore
split across the kinds of work its project touches:

- The **solid shape** is the share of effort each kind gets. The total stays
  honest: 3,718 commits are 3,718 commits, whatever the split.
- The **faint ghost** around it shows a project's secondary topics, the
  reach beyond its main share.

## The quarterly view

![Both objects; the right one stacks one box per quarter](docs/documentation/time-axis/05-sectors-and-quarters.png)

The right-hand object answers a simpler question: *what did each quarter look
like?* Each quarter is one box, split into wedges for the four areas:

- **Box size** = how many commits the quarter held
- **Wedge area** = each area's share of the quarter. The angles are fixed (Create
  has four kinds of work, so it always spans 160°; Build has one, so 40°); a
  wedge reaches further out when its share is larger.
- **Wedge height** = how many commits went into that area

### Hover for the numbers

![Hovering a wedge shows its commits, share and quarter total](docs/documentation/time-axis/06-hover-a-wedge.png)

Hovering any wedge shows its exact figures. In the example above, Create took
about 222 of the 478 commits in the second quarter of 2026 (46.4%). The counts
can be fractional because a commit is split across the kinds of work its
project touches.

## The panels

The view never asks you to guess. Everything the shapes show is also printed as
a table.

| | |
| --- | --- |
| ![Legend](docs/documentation/time-axis/07-legend.png) | **The legend** names every colour and every mark: what the solid shape, the ghost, the box area and the wedges stand for. |
| ![Totals per kind of work and per area](docs/documentation/time-axis/08-totals.png) | **The totals** per kind of work and per area. The small bar charts show how many kinds of work were active each month: the bars rise as the work spreads out. |
| ![Quarterly table](docs/documentation/time-axis/09-quarterly-table.png) | **The quarterly table** is the right-hand object as numbers. The dominant area of each quarter is in bold. It reads as the journey in miniature: automation in 2024, geo early in 2025, workflows through 2025, then everything at once. |

### Private work counts, but stays private

![The project table: public projects by name, private ones as one total](docs/documentation/time-axis/10-repos.png)

Most of my work happens in private projects: about four out of five events. It
belongs in the picture, so it counts toward every shape and total. But the
time-axis view **never shows a private project by name**: the table lists public
projects by name and folds all private ones into a single line. The *hidden*
switch in the left panel removes that line; the private work still counts in
the shapes.

How this is enforced, and where it stops:

- The view reads only pre-counted monthly totals, never the raw record.
- Every deploy scans the site's text files and stops if a private project's
  name appears. The one deliberate exception: two private projects are named in
  milestone notes I wrote myself.
- The raw record itself is part of this public repository, so the project names
  in it remain readable on GitHub.

### Tuning the view

![Controls: models, body style, light and transparency sliders, privacy switch](docs/documentation/time-axis/11-controls.png)

The buttons and sliders at the top left change how the view looks, not what it
counts. They control transparency, glow and the ghost's weight, the shape of the
quarterly body, and whether to show the alternative counting models (A, B, C)
that were compared while designing the view. Every display setting is kept in
the page address, so **Link** shares those settings; the camera angle after
you orbit or zoom is not included.

## What the journey shows so far

| Year | What happened |
| --- | --- |
| **2023** | 1 notebook: first experiments in Colab and Jupyter |
| **2024** | 19 notebooks and 3 GitHub commits |
| **2025** | 643 GitHub commits and 5 notebooks: automation workflows, geo tooling, the first real software projects |
| **2026** | 3,047 GitHub commits, plus 550 pull requests and 612 code reviews. Reviewing my own work before it ships did not exist in my practice before 2026. |

Figures as of 13 December 2026.

## Where the data comes from

- **GitHub**: commits, pull requests, reviews and issues, collected nightly.
  Only the date, the number of files changed, the language and the project's
  category are kept. Code, commit messages and file contents are not.
- **Notebooks**: a one-time import of my 2023–2025 Colab and Jupyter files,
  dated by when they were saved.
- **Milestones**: a handful of hand-written notes marking when a skill became
  routine, each linked to the work that proves it.

## Other views

- **[The classic acacia tree](https://webmemo-code.github.io/ai-learning-tree/prototypes/acacia-sketch/)**:
  the earlier rendering of the same history as a savanna acacia, with blossoms,
  fireflies and a 30-second replay. It is still live and still updated nightly.
- **[How the time axis was found](docs/documentation/discovery-session/)**:
  the design session that led from the tree to this view, screenshot by
  screenshot.

## Project history

This repository started in July 2026 as a kit for *anyone* to grow their own
tree and plant it in a shared grove. It has since narrowed to one journey, mine.
The original README, with the acacia, the grove and the planting instructions,
is kept as [docs/history/README-acacia-era.md](docs/history/README-acacia-era.md).
The design documents in [docs/](docs/) and the decision notes in
[docs/decisions/](docs/decisions/) also date from that phase.

To run the views on your own computer, see [QUICKSTART.md](QUICKSTART.md).

## License

[MIT](LICENSE) © Walter Schärer
