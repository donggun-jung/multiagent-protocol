(function () {
  "use strict";
  var EN = {
    "nav.why": "Why", "nav.team": "The team", "nav.how": "How it works", "nav.start": "Get started",
    "hero.kicker": "Discipline for running an AI team · for non-developers · December 2026 edition",
    "hero.h1": "Plenty of people give AI instructions.<br>Few people <em>run an AI team</em>.",
    "hero.sub": "The moment you point several AI agents at one project, the accidents begin: collisions, silent damage, changes nobody can explain. This page lays out exactly how one person actually runs an AI team: a manager model plans, assigns and rules on whether work is done; Codex does the hands-on building; heavy work gets a second check from a model made by another company; and only the decisions that matter reach the human.",
    "hero.cta1": "See the team",
    "hero.cta2": "Get started",
    "hero.fine": "How it actually runs as of December 2026 · models change, the seats (roles) stay · includes an open-source engine (Apache-2.0) for GitHub Free users",
    "why.kicker": "Why you need this",
    "why.h2": "It's not that AI is bad. It's that there are no rules.",
    "why.lede": "If you've built something with one AI agent, these are the scenes waiting for you the day you start using two.",
    "why.p1t": "\"They were both editing the same file\"",
    "why.p1": "Two agents that don't know about each other change the same place. You find out an hour later, and the cleanup is yours.",
    "why.p2t": "\"It 'fixed' the test by deleting it\"",
    "why.p2": "The AI took the fastest path to making the problem disappear — and the change was already on the main line before anyone saw it. It should have been caught while it was still reversible.",
    "why.p3t": "\"Everything changed overnight and nobody can say why\"",
    "why.p3": "You open the project in the morning to a pile of changes with no record of which tool, which session, or what reasoning produced them.",
    "why.p4t": "\"It said 'done' — it wasn't\"",
    "why.p4": "The gap between \"all done!\" and actually done is the most expensive gap in working with AI.",
    "why.turn": "<strong>Human teams fail the same way without rules.</strong> Companies prevent these accidents with division of roles, approvals, records, and review. An AI team needs the same machinery. The discipline on this page carries it over: part of it GitHub enforces on its servers, the rest lives in a rulebook every agent reads at the start of every session — operable without being a developer.",
    "team.kicker": "The team — who does what",
    "team.h2": "The expensive mind judges, the tireless hands build, and checking scales with the risk.",
    "team.lede": "No single model does everything. Like a company, the work is split into seats. A seat is a role; the model is just its current occupant — when a new generation ships, only the occupant changes.",
    "team.c1t": "The owner — direction and the big calls",
    "team.c1tag": "the human · decision-maker",
    "team.c1": "Decides what to build and why, and makes only the decisions that change outcomes or authority. Decisions arrive as options with pros and cons, not open questions — light ones inside the conversation, heavy ones as a questionnaire with the conclusion on its first screen (at most three decision cards). Co-designs; never writes the code.",
    "team.c1a": "At a company: the CEO",
    "team.c2t": "The command seat — the manager (Claude Opus 5.5 · Fable 5.2)",
    "team.c2tag": "plans · assigns · designs the checks · declares done",
    "team.c2": "Breaks the work down, sets its risk grade, decides who does each piece, writes the delegation briefs, designs how the result will be checked, and rules on whether it is done. A lazy, smart manager: this seat's output is briefs, decisions and verdicts, not code, and it hands off building, volume work and long reading. Opus holds the seat day to day; heavy judgment calls and work the human assigns by name go to Fable.",
    "team.c2a": "At a company: team lead and PM in one",
    "team.c3t": "The labor seat — the builder (Codex · GPT-6.3 Astra · GPT-6.2 Sol)",
    "team.c3tag": "implementation · transformation · cross-vendor review",
    "team.c3": "Builds and changes code, and — as a model from another company — also gives plan consults and cross-checks. The command seat picks the model and the thinking depth (effort) for each job. Astra takes multi-file builds, hard debugging, reviews and consults; Sol takes everyday coding against a clear spec. Depth starts at a set level for each kind of job and goes up after a failure: mechanical work a checker can verify starts at the lowest level, everyday implementation in the middle, reviews high, and some jobs, such as consults on heavy work, start higher still. Subscription usage is a finite resource, so not every job gets thrown its way.",
    "team.c3a": "At a company: a senior engineer from a partner firm",
    "team.c4t": "The workhorse — volume work (Claude Opus 5.5)",
    "team.c4tag": "bulk reading · summaries · full sweeps",
    "team.c4": "Takes the non-code volume work: reading hundreds of documents, summarizing, full sweeps, verification passes. This seat runs on the subscription and is never swapped for the paid API. Splitting the work across several parallel workhorse agents happens only when the human asks for it on that job.",
    "team.c4a": "At a company: the research and QA team",
    "team.c5t": "The checker — no fixed model",
    "team.c5tag": "checked as hard as the risk",
    "team.c5": "Not everything gets checked with the same weight. Each job gets one risk grade. Light work that is easy to undo is checked by the seat that made it, against real output. Normal work, such as feature changes and deploys, gets one look from a seat that didn't make it. Heavy work, such as outside financial deals, legal documents, moving or deleting user data, or security boundaries, is cross-checked by a model from the other company and gets a consult before it starts. Review doesn't loop forever: normal work gets at most two rounds, counting the re-check after a fix, and heavy work three. If a blocking finding is still open after that, the scope shrinks or it goes to the human in one batch.",
    "team.c5a": "At a company: an external audit",
    "team.c6t": "Plan consult — two managers",
    "team.c6tag": "heavy plans aren't finalized alone, as a rule",
    "team.c6": "For heavy work — contracts and legal documents where money changes hands, moving or deleting user data, security boundaries, irreversible actions, changes to the operating principles themselves — the command seat has a model from the other company review the plan before anything runs. The consultant names the risks and alternatives it sees before reading the draft, then takes one deep look. Adopted and rejected points are recorded with reasons; if a substantive disagreement stays unresolved, only that step waits for the human while the rest of the work continues. If no consultant is available, only the work that doesn't depend on it continues, and the missing check is reported. The consultant may also review the same work; when a blind review is needed, a fresh seat that never saw the work's context takes it.",
    "team.c6a": "At a company: briefing the board before a big move",
    "flow.h": "How one piece of work flows",
    "flow.s1t": "The owner states the goal",
    "flow.s1": "What and why. No need to say how.",
    "flow.s2t": "The command seat sets the grade and the route first",
    "flow.s2": "It sets the job's risk grade, then decides whether to do it itself or hand it to whom at what depth (e.g. 'Codex Astra · medium — multi-file implementation'). Heavy work gets its consult here.",
    "flow.s3t": "The builder works on a branch",
    "flow.s3": "The brief states what may change. Results arrive only as a pull request — a proposed change — and the server blocks direct pushes to the official version, the main line.",
    "flow.s4t": "Checked to match its grade",
    "flow.s4": "Light work is checked by its maker against real output, normal work once by a seat that did not produce the work, heavy work by a model from the other company — and the checker writes down its scope: what it checked and what it did not.",
    "flow.s5t": "GitHub verifies and merges",
    "flow.s5": "The agent switches on auto-merge for each pull request; the moment every required check is green and review conversations are resolved, GitHub merges it. Nobody has to press a button.",
    "flow.s6t": "The command seat reports, with receipts",
    "flow.s6": "Where things stand against the goal · whether the human needs to act · the next step's condition. Decisions are asked separately as questions.",
    "alloc.h": "Allocation rules",
    "alloc.a1": "<strong>There is a default allocation table.</strong> Each kind of job has a set seat and starting depth, adjusted when the job fails or hits one of the listed conditions.",
    "alloc.a2": "<strong>There is a floor.</strong> Smaller models are used only when the human names them for that task.",
    "alloc.a3": "<strong>No silent swaps.</strong> If the requested model fails, the work is not quietly re-run on another model — the failure is reported and the human decides. If the command seat itself goes down, a predefined fallback keeps only its management duties running.",
    "alloc.a4": "<strong>Same error twice means change strategy.</strong> No hammering a blocked resource with the same call.",
    "alloc.a5": "<strong>Many agents at once only when the human turns it on.</strong> Multi-agent runs burn roughly 15× the tokens of a chat, and multiplied by verification steps the bill grows fast. Multi-agent workflows run only when the human asks for one on that job.",
    "how.kicker": "How it works — four devices",
    "how.h2": "Not technology — discipline. You've seen all of it at work before.",
    "how.lede": "They were first built as a home-made bot; today most of them run on GitHub's own server-side rules plus the written rulebook. The tools changed; the devices did not.",
    "how.c1t": "Traffic light — nothing merges without a green",
    "how.c1tag": "GitHub rulesets · required checks · auto-merge",
    "how.c1": "There is no direct path onto the main line. Every change arrives as a pull request and merges only when every required check is green and review conversations are resolved. No force-pushes, no deleting the main line, no bypass accounts — every AI treated the same. With auto-merge switched on for each pull request by the agent, GitHub merges the moment the conditions are met. Because GitHub's servers make the call, the rules keep standing even if a watchdog bot goes down.",
    "how.c1a": "At a company: no shipping without QA",
    "how.c2t": "Approvals — only the big ones reach you",
    "how.c2tag": "a pre-approval list · standing delegation",
    "how.c2": "Only a short written list waits for the human's approval before it runs: destruction or mass deletion without a backup, new recurring spend or a one-off of around $100 or more, a new public-facing service, domain or public repository, loosening a security boundary, third-party data, legal matters or outside communications, and removing or altering what a deliverable does or contains. Paid API use and usage past subscription limits are raised first from a lower threshold (see 'Cost' below). Service deploys follow a per-app approval policy: only routine releases of apps registered for standing delegation run on their own, while apps marked 'approve every time' (such as those holding user data) or with no policy at all are asked first. Everything else is standing delegation: set a rollback point, finish the job, and mention it in one line in the final report. Asking about things that need no asking is also a rule violation, and work that was explicitly approved once is never re-asked mid-procedure. (The engine in the appendix automates the same idea with two questions: can it be undone, and does it touch something critical?)",
    "how.c2a": "At a company: delegation rules — the CEO signs only the big ones",
    "how.c3t": "Name tags — every change carries a signature",
    "how.c3tag": "six identity trailers",
    "how.c3": "Which tool, which model, which working session, which machine, which task — five identity lines plus a co-author line: six lines ride on every change an agent makes. Make the signature check a required check, and unsigned agent changes simply don't merge — the only exception is the original commit of a verified dependency-update bot, and the engine below checks the first five lines by default. \"What happened overnight\" becomes a morning read.",
    "how.c3a": "At a company: unsigned paperwork isn't accepted",
    "how.c4t": "Receipts — proof, not claims",
    "how.c4tag": "done verdicts · review records · live-version match",
    "how.c4": "\"Done\" is a verdict, not a feeling. The whole declared scope, failed items included, has been checked, and the record states what was verified and what was not, including anything removed or still awaiting approval. Pass or fail is decided by actual output, never by a guess. Feature changes and deploys leave a few lines on what shipped and what was checked on the live page; deploys that touch user data compare record counts before and after. If it can't be confirmed which model did the work, the record says \"unverified\" instead of guessing.",
    "how.c4a": "At a company: expenses need receipts, exceptions need memos",
    "rules.kicker": "Quality principles",
    "rules.h2": "The rules every agent follows",
    "rules.lede": "Each one was paid for by a real incident. An incident doesn't earn a new article of its own: a new rule goes in by revising or replacing one that already exists.",
    "rules.q1t": "1 · No false completion",
    "rules.q1": "\"Done\" is said only after the whole declared scope is checked, with anything unverified, excluded or awaiting approval disclosed and the evidence attached.",
    "rules.q2t": "2 · Preservation",
    "rules.q2": "Never silently drop features or data. Structural changes get a before/after inventory; user data loss is zero.",
    "rules.q3t": "3 · Source of truth, checked exhaustively",
    "rules.q3": "Declare the authoritative source first and check everything against it. Samples validate the method — never completeness.",
    "rules.q4t": "4 · Surface separation",
    "rules.q4": "No traces of the build process, infrastructure or models on anything a user sees.",
    "rules.q5t": "5 · Copy voice",
    "rules.q5": "Confident and clear — but never overclaiming where trust is at stake, like finance or law.",
    "rules.q6t": "6 · Mode switch",
    "rules.q6": "Code: surgical, only what's needed. Documents: thorough. Data: exhaustive.",
    "rules.q7t": "7 · Delivery and records",
    "rules.q7": "Deliverables go to their agreed permanent place. Writing a pitfall you hit into the related runbook is part of the job, and no record gets kept that nobody will read.",
    "rules.q8t": "8 · The approval boundary — both sides",
    "rules.q8": "Ask first only about the severe things; delegate the rest. Over-asking is waste too.",
    "rules.q9t": "9 · Independent verification",
    "rules.q9": "How hard work is checked follows its risk grade: normal work by a seat other than the maker, heavy work by a model from the other company. When results disagree, nobody quietly picks a side.",
    "rules.q10t": "10 · No waste",
    "rules.q10": "Verified environment facts aren't re-tested unless something failed or changed. Before any paid re-run, check whether the same job already ran.",
    "habit.kicker": "Working habits",
    "habit.h2": "Lean, visible, frugal.",
    "habit.lede": "The habits that keep an AI team from its usual illnesses as it grows: over-engineering, repeating the same mistake, silent failure, and leaking money.",
    "habit.c1t": "Proportionality — exactly what was asked",
    "habit.c1tag": "scope comes first",
    "habit.c1": "Every brief states what may change. An over-built result is redone in its minimal form, and \"while I'm here\" ideas are written down, never done.",
    "habit.c2t": "Repeated failure — stop and look at the structure",
    "habit.c2tag": "same gate, same failure",
    "habit.c2": "Two failures at the same gate hand the work, with its attempt count, to a fresh seat. The third means writing down the root cause and alternatives before the next fix; the fourth means changing the method, simpler or narrower. If it is still stuck, it goes to the human in one batch.",
    "habit.c3t": "Visibility — silence is not success",
    "habit.c3tag": "report first",
    "habit.c3": "Long jobs run in the background, and the moment a done or failed notice arrives it is checked and reported first.",
    "habit.c4t": "Reporting — in human terms, briefly",
    "habit.c4tag": "three things only",
    "habit.c4": "Every report leads with the conclusion and covers three things: where things stand against the goal, whether the human needs to act, and the condition for the next step. Decisions are asked separately as questions. Usually the human has nothing to do.",
    "habit.c5t": "Cost — plug the leaks",
    "habit.c5tag": "confirm first · subscription first · draft PRs",
    "habit.c5": "No paid API for work a subscription can do. Paid API work projected at $10 or more, or running to hundreds of calls, is raised first with its cost, count and purpose, and Fable batch processing is approved first whatever the amount. Work that would run past subscription limits and draw extra charges is approved with its count and expected usage, and when it is unclear whether a large run still fits in what is left, we ask before running it. Every Codex job gets its own thinking depth. Paid automated checks (CI) run only after the local checks pass, review findings are fixed and pushed in one batch, and pull requests start as drafts.",
    "habit.c6t": "Auto mode — approved work runs to the end",
    "habit.c6tag": "no re-asking · no workarounds",
    "habit.c6": "Once the human explicitly approves a task, the agent carries the whole procedure through, within the approved scope, without asking again. Anything on the pre-approval list still needs approval first. When a safety layer blocks the work, the agent never works around it and tells the human. Loosening a safety layer needs its own approval.",
    "pref.kicker": "Your way",
    "pref.h2": "Your agents learn your preferences — and your preferences stay yours",
    "pref.lede": "The same tool is used differently by every person. Write your working preferences and rules down in one place, and every agent reads and follows them — the rulebook summary every session, the taste ledger before any decision it touches.",
    "pref.l1t": "The language they speak",
    "pref.l1": "Reports and conversation in your language",
    "pref.l2t": "Reporting style",
    "pref.l2": "Verdict-first one-liners? Full detail?",
    "pref.l3t": "How decisions reach you",
    "pref.l3": "Not open questions — 2-4 labeled options with pros and cons",
    "pref.l4t": "How much they decide alone",
    "pref.l4": "Confirm everything ↔ proceed freely within the rules",
    "pref.l5t": "Quiet hours",
    "pref.l5": "No pings at night — a morning report instead",
    "pref.l6t": "The taste ledger",
    "pref.l6": "The instructions you keep repeating, one line each, written down the day you say them — every agent follows them from then on",
    "pref.l7t": "Three rule documents",
    "pref.l7": "Judgment criteria · how each risk grade is carried out · taste values. Each rule lives in exactly one of the three",
    "pref.exh": "Taste ledger — example",
    "pref.ex1": "Weekly summaries on Friday afternoon, never Monday morning",
    "pref.ex2": "When a chart and a table both work, use the chart",
    "pref.ex3": "Deliverables go in the designated folder only — never the desktop",
    "pref.ex4": "Uncertain conclusions must be labeled \"not certain\"",
    "pref.privacy": "🔒 <strong>Preferences are personal data.</strong> The taste ledger and the rulebook itself live only in <strong>your private repository</strong>. Operating values shown on this page — model assignments, spending thresholds — are one person's real example; write your own in your own private repository. This page contains no personal information such as names, contact details or server addresses.",
    "start.kicker": "Get started",
    "start.h2": "Humans don't do the setup. Your agent does.",
    "start.lede": "Today's setup has three parts. Hand each one to your agent; step in only for the moments only you can do — payment, sign-in, permission consent.",
    "start.s1t": "Write the rules down in one place",
    "start.s1": "Put the three rule documents (judgment criteria, how-to, and the taste ledger) in one private repository, and have every agent read the summary at the start of each session (CLAUDE.md for Claude Code, AGENTS.md for Codex). Each rule lives in exactly one place; everything else points to it.",
    "start.s2t": "Turn on the traffic light",
    "start.s2": "Private repositories need a paid plan — GitHub Pro ($4 a month) for a personal account, Team or above for an organization; public repositories get this for free. Put server-side rules on every repository: pull requests required · zero human approvals · review conversations resolved · required checks green (published by GitHub Actions) · squash merges · linear history · no force-push and no deleting the main line · no bypass accounts · auto-merge allowed. Working alone, you can't approve your own pull request, so checks stand in for approvals — and repositories without checks yet still start with 'pull requests required'. Auto-merge is allowed at the repository level and switched on by the agent for each pull request. A squash merge records a bundle of changes as one entry. The agent configures; the human pays.",
    "start.s3t": "Staff the team",
    "start.s3": "In Claude Code, use Opus as the everyday command seat and Fable for heavy judgment calls, and connect the Codex that ships inside the ChatGPT desktop app as the labor seat. The Codex side runs on the ChatGPT subscription you already pay for — no separate API key. Work that spills past subscription limits into credits, and paid batch processing, is billed separately, so it is confirmed first. The connector script pins the model, requires a thinking depth on every call, and leaves a receipt for each call. It is not distributed here — the prompt below has your agent write a small one with the same guarantees. Short jobs (under 10 minutes) are called directly; long ones run in the background and are collected when done.",
    "start.s3chip": "the human moments: payment · sign-in · permission consent",
    "start.bootlabel": "Copy this one paragraph to your agent (e.g. Claude Code)",
    "start.bootsub": "Your agent reads this page, interviews you in your own language, and shows you the plan before changing anything. At the payment, sign-in and consent moments it walks you through the clicks. (Only the prompt is in English — the conversation itself happens in your language.)",
    "start.bootcopy": "Copy the prompt",
    "start.engine": "💡 <strong>Private repositories on GitHub Free?</strong> Server-side rules for private repositories need a paid plan. An open-source engine implements the same four devices as a bot and fills that gap — see <a href=\"#engine\">the appendix below</a> for how to install it.",
    "honest.kicker": "Honest status",
    "honest.h2": "What works, and what doesn't yet",
    "honest.lede": "A way of working that manages trust is finished the moment it oversells itself. So this separates what machines enforce from what is kept by discipline.",
    "honest.enfh": "✓ Enforced by machines",
    "honest.e1": "Main-line protection — required pull requests, required checks, resolved review conversations, squash, linear history, no force-push or main-line deletion (GitHub server rules)",
    "honest.e2": "Signature check — where it is a required check, an agent change missing any of the six trailers cannot merge",
    "honest.e3": "Codex calls through the approved connector script — model pinned, refused without an explicit thinking depth, a receipt for every call. Calls that bypass the script aren't mechanically blocked; an audit finds them",
    "honest.e4": "Paid batch de-duplication — the runner blocks resubmitting an identical request (Anthropic batches)",
    "honest.e5": "Model registry — model names live in one registry; the connector script refuses any model not in it",
    "honest.disch": "◐ Kept by discipline (not machine-enforced)",
    "honest.d1": "Review matched to the risk grade, plan consults, proportionality — the rulebook and skills guide behavior; no machine blocks a violation",
    "honest.d2": "Which model actually did the work — mostly only the requested model is on record; when the executed identity isn't visible, it is written down as 'unverified', never guessed",
    "honest.d3": "Deciding what needs pre-approval and which risk grade applies — the list and criteria are written down, but applying them is the command seat's judgment",
    "honest.d4": "Whether the rules actually work — being written down is not proof; it is checked against actual output",
    "honest.noth": "− Not yet (and not hidden)",
    "honest.n1": "Instant rule propagation — a change may not reach a session that is already open; each machine pulls the latest rules, applies and verifies them, and new sessions pick them up from there",
    "honest.n3": "A physical guarantee on the check definitions themselves — see the boundary below",
    "honest.bound": "⚖️ <strong>We are equally clear about the boundary:</strong> the traffic light is <strong>policy</strong>, not <strong>proof</strong> that code is safe. A signed change with green checks WILL merge — whether those checks are sufficient, or the code is correct, is not the light's call. Server rules alone cannot physically stop a change that rewrites the check definitions inside the same repository, so sensitive paths keep a checker separate from the maker as a matter of procedure. Attaching good checks remains your job, and your agents'.",
    "honest.line": "Refusing to claim what doesn't work is part of the same discipline.",
    "engine.kicker": "Private repositories on GitHub Free?",
    "engine.h2": "The same four devices as a bot — the open-source engine",
    "engine.lede": "If your repositories are private and paying for Pro is hard — or you want a bot to also match agent identities and run an approval inbox — there is this engine. It is how this discipline ran before moving to GitHub's server rules, and it still installs and works. The bot merges only after checking label, checks, freshness and signatures; critical decisions arrive as approval-inbox issues answered with a single 👍; and it handles post-merge re-checks and a 24-hour written-reason audit on emergency overrides. The standard install is delegation — hand the whole thing to your own AI agent. You act exactly twice.",
    "engine.more": "Show install steps · engine status · similar tools",
    "engine.s1t": "Answer the questions — in the wizard, or just in chat",
    "engine.s1": "Your GitHub account, the repos to protect, your preferences. The browser wizard processes everything locally (nothing is sent anywhere) and produces the 6 config files plus a delegation prompt for your agent — or skip it: with the bootstrap prompt below, your agent interviews you conversationally and builds the same 6 config files from your answers.",
    "engine.s2t": "Paste the prompt to your agent",
    "engine.s2": "Claude Code, Codex — any capable agent. It follows the official runbook (steps 0-9) from repo creation to final verification, checking its own work at every step.",
    "engine.s3t": "Act twice, yourself",
    "engine.s3": "① A few clicks on the GitHub App registration page ② the final \"turn it on for real\" confirmation. Everything in between — config, wiring, checks, the trial run — is your agent's job.",
    "engine.s3chip": "the only two human moments",
    "engine.bootlabel": "You don't even need the wizard — copy this one paragraph to your agent",
    "engine.bootsub": "Your agent interviews you in your own language, builds your config from the answers, and walks you click-by-click through the two human moments. (Only the prompt is in English — the conversation itself happens in your language.)",
    "engine.bootcopy": "Copy the prompt",
    "engine.cta1": "Start with the wizard (if you prefer forms)",
    "engine.cta2": "Read the runbook your agent follows",
    "engine.fine": "Apache-2.0 · no servers · runs entirely inside your GitHub account · nothing leaves it",
    "engine.stath": "Engine status (v1.5)",
    "engine.doesh": "✓ Works today",
    "engine.d1": "The traffic light (merge gate) — merges only after label, checks, freshness, and signatures",
    "engine.d2": "The approval inbox — only critical decisions arrive, answered with 👍 or /approve",
    "engine.d3": "Name tags — unsigned changes blocked (all five trailers); registry tool/model matching ships advisory, promotable to a hard block with one config line",
    "engine.d4": "Receipts — post-merge re-validation, 24-hour written-reason audit on overrides",
    "engine.d5": "Delegated agent install + the preference layer + the wizard",
    "engine.d6": "Automatic revert of a bad merge — the bot proposes a revert PR (opt-in; that PR must pass the traffic light too)",
    "engine.d7": "Korean mirror of all nine concept docs (English authoritative on conflict)",
    "engine.d8": "Setup verification report (verify-setup) — re-check your deployed gate anytime; a silently-dead cron becomes visible",
    "engine.d9": "Approval-inbox reminders — one nudge after a set time, the clock paused while you're away, one digest when you're back (v1.4, opt-in)",
    "engine.d10": "Completion receipt check — binds the registry, the main-line tip and the version declaration to exact commits and compares them (v1.5; it never 'approves' completion)",
    "engine.doesnth": "− Not yet (and not hidden)",
    "engine.n2": "GitLab / Bitbucket support (GitHub only)",
    "engine.n4": "One-line pip install (PyPI) — install via mirror for now",
    "fit.h": "How this relates to tools that look similar",
    "fit.c1": "Tool", "fit.c2": "What it does", "fit.c3": "Relation to this protocol",
    "fit.r1a": "AI orchestrators (AI Maestro, …)",
    "fit.r1b": "Run many agent sessions and let them talk to each other",
    "fit.r1c": "<strong>Complementary</strong> — they make agents productive; we guard what earns the right to merge. Use both.",
    "fit.r2a": "CI (your tests on GitHub Actions, …)",
    "fit.r2b": "Runs your code checks",
    "fit.r2c": "<strong>Complementary</strong> — we consume its results as a merge condition. The checks are yours; the traffic light is ours.",
    "fit.r3a": "GitHub Pro rulesets",
    "fit.r3b": "Built-in merge protection — paid for private repositories",
    "fit.r3c": "<strong>Today's default</strong> — if you can pay, it is simpler and sturdier, which is why this discipline moved onto it. Agent identity is added with a required signature check, approvals with the approval-boundary rules.",
    "engine.line": "The engine's full status matrix lives in <a href=\"https://github.com/donggun-jung/multiagent-protocol/blob/main/STATUS.md\" rel=\"noopener\">STATUS.md</a>.",
    "foot.line": "One human, many agents, one discipline.",
    "foot.updated": "Last updated 2026-12-23 · reflects current practice",
    "foot.docs": "Docs", "foot.wizard": "Setup wizard"
  };

  var current = "ko";
  var koCache = {}; // Korean lives in the markup itself; snapshotted on load.

  function snapshotKorean() {
    var nodes = document.querySelectorAll("[data-i18n],[data-i18n-html]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-i18n") || el.getAttribute("data-i18n-html");
      if (el.hasAttribute("data-i18n-html")) koCache[key] = el.innerHTML;
      else koCache[key] = el.textContent;
    }
  }

  function apply(lang) {
    var dict = lang === "en" ? EN : koCache;
    var nodes = document.querySelectorAll("[data-i18n],[data-i18n-html]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var isHtml = el.hasAttribute("data-i18n-html");
      var key = el.getAttribute(isHtml ? "data-i18n-html" : "data-i18n");
      var val = dict[key];
      if (val == null) continue;
      if (isHtml) el.innerHTML = val;
      else el.textContent = val;
    }
    document.documentElement.lang = lang;
    document.getElementById("lang-toggle").textContent = lang === "en" ? "한국어" : "EN";
    current = lang;
    try { localStorage.setItem("map_site_lang", lang); } catch (e) {}
  }

  snapshotKorean();
  document.getElementById("lang-toggle").addEventListener("click", function () {
    apply(current === "ko" ? "en" : "ko");
  });

  // Copy buttons: each names its prompt via data-copy-target.
  function wireCopy(btn) {
    btn.addEventListener("click", function () {
      var src = document.getElementById(btn.getAttribute("data-copy-target"));
      var text = src ? src.textContent : "";
      function flash(msg) {
        btn.textContent = msg;
        setTimeout(function () { apply(current); }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () { flash(current === "en" ? "✓ copied — paste it to your agent" : "✓ 복사됨 — 에이전트에게 붙여넣으세요"); },
          function () { flash(current === "en" ? "copy blocked — select the text manually" : "복사가 막혔습니다 — 직접 드래그해 주세요"); }
        );
      } else {
        flash(current === "en" ? "copy blocked — select the text manually" : "복사가 막혔습니다 — 직접 드래그해 주세요");
      }
    });
  }
  var copyBtns = document.querySelectorAll("[data-copy-target]");
  for (var b = 0; b < copyBtns.length; b++) wireCopy(copyBtns[b]);

  // Language resolution: ?lang=en|ko (or #en/#ko) > saved choice > browser language.
  var qlang = null;
  try {
    var m = window.location.search.match(/[?&]lang=(en|ko)\b/);
    if (m) qlang = m[1];
    else if (window.location.hash === "#en" || window.location.hash === "#ko") qlang = window.location.hash.slice(1);
  } catch (e) {}
  var saved = null;
  try { saved = localStorage.getItem("map_site_lang"); } catch (e) {}
  if (qlang) apply(qlang);
  else if (saved === "en") apply("en");
  else if (!saved && navigator.language && navigator.language.slice(0, 2) !== "ko") apply("en");
})();
