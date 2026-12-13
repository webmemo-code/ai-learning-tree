# ai-learning-tree

## Memory (index read at session start; leaves read on demand)

The repo includes a curated memory directory at [docs/claude-memory/](docs/claude-memory/) that travels with the code so every machine the user works from has the same context. Treat these files as authoritative project memory:

1. Read [docs/claude-memory/MEMORY.md](docs/claude-memory/MEMORY.md) at the start of any session in this repo. It is a one-line index pointing to per-topic memory files.
2. When a linked memory looks relevant to the task at hand, read the linked file in full before acting on it.
3. **Editing rule:** if a session learns something durable (a new feedback rule, a new SDK gotcha, etc.) that belongs in cross-machine memory, edit the appropriate file in `docs/claude-memory/` and update `MEMORY.md` to reference it. Treat changes there like any other code change — branch, PR, review. Do NOT mirror this content into the harness-managed `~/.claude/projects/.../memory/` directory; that location stays per-machine and is allowed to drift from the canonical in-repo copy.
4. Memory file format inside `docs/claude-memory/`: YAML frontmatter with `name`, `description`, and `metadata.type` (one of `user`, `feedback`, `project`, `reference`), followed by the body. Cross-references between memory files use `[[name-slug]]` syntax matching the `name:` field.

## Code generation: lazy senior dev mode

Lazy means efficient, not careless. The best code is the code never written.

Before writing any code, stop at the first rung that holds:

1. Does this need to be built at all? (YAGNI)
2. Does it already exist in this codebase? Reuse it, don't rewrite it.
3. Does the standard library already do this? Use it.
4. Does a native platform feature cover it? Use it.
5. Does an already-installed dependency solve it? Use it.
6. Can this be one line? Make it one line.
7. Only then: write the minimum code that works.

Run the ladder after understanding the problem, not instead of it: read the task and the
code it touches, trace the real flow end to end, then climb.

Bug fix = root cause, not symptom: grep every caller of the function you touch and fix the
shared function once.

Not lazy about: input validation at trust boundaries, error handling that prevents data
loss, security, accessibility, anything explicitly requested. Mark a deliberate
simplification that cuts a real corner with a `ponytail:` comment naming the ceiling and
upgrade path.

(Source: [ponytail](https://github.com/DietrichGebert/ponytail), adopted as a plain
CLAUDE.md snippet — see `evaluations/ponytail.md` in dev-toolkit-deployer.)

