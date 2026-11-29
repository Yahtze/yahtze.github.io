## Quartz

This is a Quartz digital garden site. Ignore graphify instructions from global AGENTS.md — graphify is not used in this project.

# Portfolio Update Workflow

This is a Quartz site. All content lives in `content/` as Markdown. Preview with `npx quartz build --serve`.

## Where Things Live

- **Experience:** `content/experience.md`. One `##` section per employer, a `###` role, an italic date line, then bullets. Newest first. Education and Publications sit at the bottom.
- **Projects:** `content/projects/index.md` lists every project (newest first) and links to a per-project page `content/projects/<slug>.md`.
- **Home:** `content/index.md` holds the bio, the Technical Skills list, and Links.
- **Resume:** `content/resume.md` embeds `content/static/Yathin_Reddy_Duvuru_Resume_CV.pdf`, which is compiled from `cv/Yathin_Reddy_Duvuru_Resume_CV.tex`.

## Repeatable Update Steps

1. **Read the Source Material:** The user usually supplies a digest, notes, or a repo link. Read it fully before editing.
2. **Decide Where It Goes:** Work at a job goes to a bullet under that role in `experience.md`. A standalone build gets a new entry in `projects/index.md` plus a page in `projects/`. Update `index.md` only for headline results and new skills.
3. **Write Bullets:** Start with a past-tense verb, name the technology, and end with the measured result. Use two to four bullets per update.
4. **Keep Claims Honest:** Use only numbers in the source. Mark estimates, projections, and single-run figures as such (for example, "projected from per-plan timings"). Do not state hardware or accuracy claims the source does not support. Do not invent employer or lab names, role titles, or dates.
5. **Propagate:** Check that new headline numbers match across `experience.md`, `index.md`, and `resume.md`. Add new tools to the Technical Skills list in `index.md`. Flag if the resume PDF needs regenerating, since it cannot be edited here.
6. **Update the CV:** `cv/Yathin_Reddy_Duvuru_Resume_CV.tex` is the master record of all work, used to derive tailored resumes later, so keep it comprehensive: add every new role, bullet, project, and skill, and do not cut content to fit a page count. Page length does not matter. Build with `pdflatex` twice into a scratch directory, for example `pdflatex -interaction=nonstopmode -output-directory=<tmp> cv/Yathin_Reddy_Duvuru_Resume_CV.tex`, then copy the PDF to `content/static/`. Do not leave LaTeX aux files in the repo. Whenever the resume page or its PDF changes, update both dates in `content/resume.md` to today's date: the `modified: YYYY-MM-DD` frontmatter field (the date shown under the page title, which otherwise falls back to the last git commit) and the `*Last Updated: <Month D, YYYY>*` line at the top of the page.
7. **Verify:** Run `npx quartz build -o <tmp>` into a scratch folder and confirm it succeeds. Never build into `public/` while the dev server is running, because it deletes the files the server serves. Check that `[[wikilinks]]` resolve.
8. **Report:** Summarize the changed files and flag anything left unverified. Do not commit unless asked.

## Style Rules

- Match the existing voice: concise, first person implied, no marketing language.
- Use `x` for speedups in prose (`44x`), and en dashes for date ranges (`June 2026 – Present`).
- Headings and bullet lead-in labels use Title Case (see the global rule). Bullet body text uses sentence case.
- Project pages generated from a repo carry the AI-generated disclaimer block, as in `content/projects/kv-cache-manager.md`.
- **Hiding Bullets:** To hide a bullet from the rendered site but keep it as context, wrap the whole bullet in an HTML comment on its own line, indented two spaces so it stays inside the list: `  <!-- HIDDEN: - text -->`. A comment at column 0 splits the list in two and adds extra spacing. Place it directly after a visible bullet. Unhide by removing the wrapper. Search for `HIDDEN:` to list hidden content.
- Do not touch Quartz internals in `quartz/` for content updates.
