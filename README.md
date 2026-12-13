# AI Learning Tree

**How I learned to work with AI, from my first experiment in 2023 to today, drawn from the work I actually did.**

[![The live view: this picture updates itself every night](https://webmemo-code.github.io/ai-learning-tree/assets/tree-latest.png)](https://webmemo-code.github.io/ai-learning-tree/)

**[Open the live view](https://webmemo-code.github.io/ai-learning-tree/)**: it works in any browser,
with nothing to install. Drag to turn it, scroll to zoom, and point at a shape to see its numbers.

Most of my AI work happens on GitHub, a website where people store and develop
software projects. Each time I save a step of work there, GitHub records it
with a date. These saved steps are called **commits**. Every night, this project
collects my latest commits and redraws the picture.

Everything in the picture comes from real, dated work, not from memory. By
December 2026 that came to more than 5,000 recorded pieces of work across
40 projects.

## How to read it

![The whole view: two shapes side by side, with panels left and right](docs/documentation/time-axis/01-overview.png)

The picture shows the same story twice:

- **Left:** a glowing column showing nine kinds of work, month by month.
- **Right:** a stack of boxes showing the same work in four broader areas,
  quarter by quarter.

The panels on both sides explain the colours and give the exact numbers.

### Time goes up

The oldest work is at the bottom, the newest at the top. Each slice of the
column is one month. A month with no work at all shows up as a **dark red gap**.
I leave the gaps in on purpose, because they are part of the story.

### Direction and colour show the kind of work

![The ring on the ground: each direction is one kind of work](docs/documentation/time-axis/02-ground-compass.png)

The ring on the ground works like a compass. Each direction, and each colour,
stands for one kind of work:

| Area | Kinds of work |
| --- | --- |
| **Create** | writing · images · video · 3D |
| **Automate** | workflows (tasks that run by themselves) · AI agents |
| **Distribute** | SEO (being found on Google) · GEO (being found by AI search tools) |
| **Build** | coding |

When a month bulges in one direction, most of that month's work went into
that kind of work.

### The early years: a thin stem

![2023 and 2024: a thin stem with a few points of light](docs/documentation/time-axis/03-early-years.png)

I started in 2023 with small experiments in online notebooks. Through 2023 and
2024 the stem stays thin: a few small projects a year, with long quiet stretches
in between.

### The recent months: wide and colourful

![2025 to 2026: the column grows wide and many-coloured](docs/documentation/time-axis/04-recent-months.png)

From 2025 the column grows wider and takes on more colours. At first I worked
on one kind of thing at a time. Now several run side by side in the same month:
AI search, coding, writing and automation together. That change, from one thing
at a time to many at once, is the clearest sign of growth in the whole picture.

### Solid shape and faint shadow

Many projects mix several kinds of work. A photo-publishing tool, for example,
is image work, but it is also automation. So each project's work is shared out
among the kinds of work it involves:

- The **solid shape** shows how much work each kind received.
- The **faint shadow** around it shows what else those projects touched along
  the way.

## The quarterly boxes

![Both shapes; the right one stacks one box per quarter](docs/documentation/time-axis/05-sectors-and-quarters.png)

The stack on the right answers a simpler question: *what did each quarter of a
year look like?* Each quarter is one box, cut into four slices, one per area:

- **A bigger box** means more work that quarter.
- **A bigger slice** means a bigger share of that quarter's work.
- **A taller slice** means more work in that area.

### Point at a slice for its numbers

![Pointing at a slice shows its numbers](docs/documentation/time-axis/06-hover-a-wedge.png)

In the example above, Create (writing, images, video, 3D) made up about
46% of the work in spring 2026.

## The panels

Everything the shapes show is also written out as numbers.

| | |
| --- | --- |
| ![Legend](docs/documentation/time-axis/07-legend.png) | **The legend** explains every colour and every shape. |
| ![Totals per kind of work and per area](docs/documentation/time-axis/08-totals.png) | **The totals** for each kind of work and each area. The small bar charts show how many kinds of work were active each month: the bars grow as my work spreads out. |
| ![Quarterly table](docs/documentation/time-axis/09-quarterly-table.png) | **The quarterly table** is the box stack as numbers, with each quarter's biggest area in bold. It reads like the journey in short: automation in 2024, AI search in early 2025, automation through 2025, then everything at once. |

### Private work counts but stays private

![The project table: public projects by name, private ones as one total](docs/documentation/time-axis/10-repos.png)

About four out of five pieces of my work happen in private projects. They count
fully in every shape and total. But the view never shows a private project's
name: the table lists my public projects by name and adds up all private ones
in a single line. A switch in the left panel can hide that line as well.

The last column, **sorted**, says how each project's work was shared out:

- **one kind:** all of it counts as one kind of work.
- **set by hand:** I decided how to split it across several kinds.
- **from tags:** the split follows the labels the project carries on GitHub.

### Adjusting the view

![Buttons and sliders that change the look of the view](docs/documentation/time-axis/11-controls.png)

The buttons and sliders at the top left change how the view *looks*, not what
it counts: transparency, glow, the strength of the shadows, and the style of
the boxes. **Link** copies a web address that keeps your settings (but not the
camera angle), so you can share them.

## The journey so far

| Year | What happened |
| --- | --- |
| **2023** | First small experiments with AI in online notebooks |
| **2024** | More notebooks and my first projects on GitHub |
| **2025** | Over 600 commits: automating everyday tasks, tools for AI search, my first real software projects |
| **2026** | Over 3,000 commits. I also began having my changes reviewed before they go live, a habit I didn't have before. |

*Numbers as of December 2026.*

## Where the data comes from

- **GitHub:** my saved work, plus my change requests, reviews and to-do items,
  collected every night. Only dates, sizes and the project's kind of work are
  kept, never the code or the text.
- **Notebooks:** a one-time import of my early experiments from 2023 to 2025.
- **Milestones:** a few notes I wrote myself to mark when a skill became routine.

## Other views

- **[The classic tree](https://webmemo-code.github.io/ai-learning-tree/prototypes/acacia-sketch/)**:
  the same story drawn as a glowing acacia tree, with a 30-second replay of its
  growth. It is still updated every night.
- **[How this view came about](docs/documentation/discovery-session/)**: the
  design session that led from the tree to this view, picture by picture.

## History of this project

This project began in July 2026 as a kit for *anyone* to grow their own tree.
It has since become the story of one journey: mine. The original description,
with the tree, the shared forest and the setup instructions, is kept in
[docs/history/README-acacia-era.md](docs/history/README-acacia-era.md).

To run the views on your own computer, see [QUICKSTART.md](QUICKSTART.md).

## License

[MIT](LICENSE) © Walter Schärer
