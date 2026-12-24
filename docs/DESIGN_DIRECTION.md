# Velozenith — interface design

Use [DESIGN.md](../DESIGN.md) for the current Material 3 Expressive interface. The sections below preserve the earlier Track Ledger proposal.

## Previous direction — Track Ledger

## 1. Strategy snapshot

Audience: the owner using a private athlete and student workspace. The offer is a local record of training, study, recovery and personal context. The primary action is Add a record; the secondary action is Review my context. There is no commercial signup, pricing or public launch.

Main objections: Is this saved? Is app data really connected? Is personal context reliable? Can I understand the interface without technical knowledge? Address these with explicit local-storage labels, source status, self-report provenance and plain-language help. The tone is practical, precise and calm. Above the fold, show what the workspace covers, where records live and the next useful action.

## 2. Three creative directions

### Track Ledger

Core idea: borrow the ordered structure of a race program and training log. Give each task a clear place and let actual records provide the content.

Visual style: fixed navigation rail, oversized condensed headings, medium-density ruled lists and a contrasting summary band. Warm white, ink and a restrained red action color; rectangular controls with small corner radii. No decorative photography or illustration is needed. Inspiration comes from athletics programs, start lists and editorial sports typography.

Why it fits: the primary record action is prominent and source status is easy to scan. Tradeoff: condensed type becomes tiring if used for paragraphs, so body copy uses a system sans serif.

### Training Journal

Core idea: a reflective notebook centered on observations and weekly reviews. Date-led pages connect training with school and recovery.

Visual style: single editorial column, generous line spacing, serif titles, sans-serif controls, paper-white with graphite and muted green. Use genuine personal training photos only if supplied; otherwise rely on typography and dated entries. Inspiration comes from field notebooks and long-form sporting journals.

Why it fits: makes writing an observation approachable. Tradeoff: lengthy narrative pages make cross-source comparison slower.

### Timing Console

Core idea: a compact instrument panel that separates measured observations from unavailable inputs. Source and recording status are the main visual anchors.

Visual style: tightly aligned rows, monospace labels, plain sans-serif body copy, black/white with a single amber status color. Squared controls and explicit states, with no decorative imagery. Inspiration comes from timing equipment, laboratory instruments and the restrained monochrome language associated with Nothing.

Why it fits: frequent users can scan status quickly. Tradeoff: with no imported measurements, it can feel intimidating or empty; never fill that space with fake telemetry.

## 3. Chosen direction

Track Ledger best balances the sporting identity with everyday usability. It works with the records available today and can grow into source comparisons without requiring a new visual language. This is an original design direction, not a claim to implement a particular Material or Nothing OS version.

## 4. Website build

| Section | Copy and purpose | Layout |
| --- | --- | --- |
| Navigation | Overview, Sources, Records, About me, Coach, Settings, How it works | Numbered rail on desktop; wrapping navigation on phones |
| Utility line | Your private workspace / Saved on this Mac | Thin rule; no decorative badges |
| Hero | Training, in context. | Condensed display type, two lines |
| Supporting copy | Skating, running, cycling and the rest of your week. Keep a record before you look for a pattern. | Readable system text |
| Actions | Add a record / Review my context | Solid primary button and underlined secondary link |
| Workflow | Record / Review / Connect later | Desktop numbered list explaining existing behavior |
| Summary | Completed sessions / Notes & plans / App data: not connected | Dark horizontal band; only loaded local counts |
| Source list | Every app keeps its name. | Ruled rows, explicit Not connected status |
| Recent records | A record, not a score. | Actual entries with dates and self-report labels |
| Data explanation | Manual entries are self-reported. Missing values stay unknown. No readiness score without evidence. | Plain text under the record column |

Other views use the same typography and rules. Sources explains preparation, Records supports filters, About me exposes local context with provenance, Coach prepares Codex requests, Settings includes appearance and backup, and How it works explains the project.

Palette: warm white #f4f3ed, ink #181918, action red #b92d18. Dark mode uses charcoal surfaces and a lighter red action with dark text. Typography: locally available Impact / Arial Narrow for display; system sans serif for reading and controls. No external font or image requests. Controls have 4–5px corners, visible keyboard focus and restrained hover color changes. Respect reduced-motion preferences.

On phones, the sidebar becomes top navigation, the workflow explanation is hidden, the summary wraps and sources/records stack. Forms become one column. All seven navigation destinations remain available. Do not hide the primary action on small screens.

Trust comes from true status and inspectable records, not testimonials or invented performance improvements. Existing APIs, local storage, unknown-value handling and profile approval boundaries remain in place. Import buttons prepare requests; they do not connect accounts. This redesign does not implement vendor sync or automatic coaching.
