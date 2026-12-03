# Hand-off: The Troubles of Bisleri v1

Read-aloud pass: pending
Reader pass: pending   (not authorised: readers are subagents; leave as the user's decision)
Unproven: the lint score (85/100) only says the declared structure matches the text; nothing was heard, read aloud or tested on viewers; the story is live (nothing is decided in court, nationwide results are not out, no sales or FY25 figure was verified), and the thesis is flagged in the script as "my reading".

## Stage reached

S6 (a full first draft: hook, eight loops, close, with the fact base, chain and ledger). Lint **85/100, 6 FAIL, 14 WARN** (`lint/lint-v1.md`). Not `BAR MET`. Stages S7 (texture and voice passes) to S10 (read-aloud, readers) were not done. The damage test errors out on this chain (`spine closed too early: Cannot read properties of undefined (reading 'closed_in')`): its mutation assumes the Jet-style loop list; I did not touch the tool.

## What the remaining FAILs are, and why I left them

| Rule | What it says | Why it stays |
|---|---|---|
| A2 | 6 quantities in one 30 s window (B4 to B5, 6:02) | the dates and figures of Sep 2025 are the content; I cut figures from the hook and B6 but not here. Worth a person's look |
| I6 | Ramesh Chauhan appears in 2 beats (needs 4) | this is a live regulator story with no single protagonist; forcing him into four beats would invent his part. He opens B1 and closes B9 |
| G3 | B5 holds three glosses in one beat ("mixed figures") | the three glosses (bromate, PAHs, referral lab) are what the viewer needs to follow the Goa case; split them across B4 and B5 if you want it quiet |
| O2 | the rise gets 13% of the words (needs 14%) | the rise is short on purpose; the story is the present |
| CL1 | the hook: motive before obstacle, reason with a belief word, lazy guess, credibility, question with a contradictory condition | partly my honesty choice: I did not write "Bisleri believed/knew..." because no source gives its belief; the credibility line is the regulator's own "one batch", not a figure (A3 allows two figures in the hook) |
| the WARNs | C3, A4, D7, D8, B1 (contractions 1.1 per 100 words; no person for 98 s) and others | read each; the contractions and person gaps are real edits for the voice pass (S7) |

I did not edit `rules.json` or the linter. The pipeline was built for company collapses; several rules (protagonist across four beats, a witness who pays, a rise share, a governing metaphor) fit a live regulatory dispute badly. That is a finding for `learnings.md`, not a reason to change a number after one script.

## Decisions for the user

- **Title and the title/evidence tension.** You asked for "the current troubles". The evidence shows two disputed prosecution sanctions, a cost squeeze and a cheaper rival, not a fall: FY24 was a record, no later result or sales figure is published, and FSSAI says one batch is affected. So the working title is "The Troubles of Bisleri" (alternates in the script); "fall", "banned", "unsafe", "poison", "cancer" and "Reliance" are the words that outrun the proof. Say if you want the "Fall of X" series name anyway.
- **The hook's two stories.** The poison and the Reliance theories are what rival videos run on. The script names Reliance once, to say no source ties the cases to it. Decide if naming a person (Mukesh Ambani) in a hook is acceptable; he is a public figure and the line only reports the online claim and denies the link.
- **Timing.** The nationwide results are due "in a month or two" from 25 Nov 2026. The script is out of date the day they arrive, and the Goa case may move in court. Decide whether to publish now or hold for them.
- **Reader pass:** not run (needs subagents). **Commit / push:** the script and research are in the new public repo (below); nothing is committed in the main repo.

## Open items before filming

See `script/SCRIPT-v1.md` section 7 and `research/TIMELINE-AND-TRIVIA.md` ("Open items"). The main ones: FY25 and FY26 results (not verified; aggregators disagree), FSSAI's own announcement (only secondary copies saved), which PAH compounds were found, whether FSSAI answered the "no notice received" claim, any sales data after 22 Nov 2026 (none found), and the claim (Open magazine, one source) that Indian standards do not permit PAHs.

"I" lines in the script that must be true of whoever records: "I found no source that says so" (B0), "I won't call that a scandal" (B2), "my reading" (B3, B6, B9). The first is true of the research here: I searched and found no source tying either case to Reliance.

## What this run found about the rival videos (past year)

160 Bisleri videos were found in the past year; nearly all are from the last two weeks. I pulled twelve transcripts (Hindi, one Tamil). Most open on a railway-platform scene, ask "is your bottle unsafe", then "is Ambani behind it". One (Cause and Curious) says plainly there is no proof of the Reliance link and puts the BIS change and the high-risk order forward instead. The March 2026 price rise and the FY24 record appear in none of them. Raw transcripts stay local and are not in the repo.

## Viewer trace
(Not done: the read-aloud pass is pending.)

| Beat | What I expect next | What is open | Interest 1-5 | Where I would stop or get lost |
|---|---|---|---|---|
