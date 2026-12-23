# landing/ — the public explainer page

(Named `landing/`, not `site/`, because `site/` is git-ignored as a docs
build-output convention.)

`index.html` (markup and styles) plus `app.js` (language toggle and copy
buttons) form a bilingual (ko default / en toggle) explainer for non-developer operators. Since 2026-10-06 it describes the
operating discipline as the author actually runs it — presented as a worked
example with no personal data (no names, contacts or hosts); adopters keep their
own values in their own private config — with this engine as the option for
private repositories on GitHub Free:

- why an AI team needs discipline;
- the team shape — a command seat (the manager: plans, sets the risk grade,
  assigns, designs the checks, declares done; Opus day to day, Fable for heavy
  calls), a Codex labor seat (the builder, effort starting low per job), an
  Opus workhorse for non-code volume work, review matched to three risk grades
  (maker self-check / one other seat / cross-vendor, with round caps), and a
  cross-vendor plan consult for heavy work — plus how one piece of work flows
  and the allocation rules;
- the four devices (traffic light / approvals / name tags / receipts) as they
  run today: GitHub Pro rulesets, two questions plus a written severe list
  with standing delegation, six identity trailers, receipt-backed done
  verdicts;
- the quality principles (rules kept in three documents) and the working habits;
- the preference layer, a delegated setup prompt for the current setup, and an
  honest machine-enforced vs discipline-kept status;
- a collapsed appendix for private repositories on GitHub Free: this engine's
  delegated install path (wizard / bootstrap prompt / runbook), its status, and
  how it relates to similar tools.

Model names on the page are the current seat occupants. When a generation
changes, update the team cards and the date stamps (hero kicker, footer).

- **No build step.** Two static files (`index.html`, `app.js`); the only
  external request is the SUIT variable font from jsDelivr. The script lives
  in its own file, with no inline script or inline event handler, so a strict
  `script-src 'self'` Content-Security-Policy can be served for the page.
- **No analytics, no telemetry** — same rule as the bot
  (`AGENTS.md` non-negotiable #6).
- **No personal data** — the page carries only the public repository links.
  `.github/scripts/scan_no_personal_data.py` covers `landing/**`
  (html, js, css, md), so the CI scan checks the page on every PR.

Serve it from anything that can serve a static file (GitHub Pages, any
reverse proxy, `python -m http.server`). Content honesty rule: the engine
appendix's "works / not yet" lists mirror [`STATUS.md`](../STATUS.md) — update
both in the same PR when shipping engine behavior changes. The operating-model
sections follow the author's current practice and carry a last-updated date.

Canonical deployment (2026-07-07): served at **`https://ai.jdg.dev/multiagent/`**
— that domain hosts multiple content sections, so the root redirects here
until a hub index exists. Redeploy = copy `index.html` and `app.js` together into the
host's `site/multiagent/` directory (read-only static mount; no restart
needed). Deploy both files in the same step — the page loads `app.js` by
relative path, and an old `index.html` with a new `app.js` (or the reverse)
can break the language toggle.
