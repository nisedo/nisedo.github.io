# Website instructions

## Pages and URLs

- Each section lives in its own directory. Edit the corresponding index.html directly. The root index.html is the homepage only. The public paths are `/`, `/about/`, `/audits/`, `/bounties/`, `/talks/`, `/podcasts/`, `/writings/` and `/features/`. Use the plural `writings/` for the published list. Keep the local `writing/` drafts out of commits.
- Use root-relative links for site assets and navigation, with a trailing slash for section URLs. Put locally hosted articles in `writings/<slug>/index.html`. Use `/writings/<slug>/` for their public links and matching absolute canonical and Open Graph URLs. Preserve PDF paths. Use fragments only for anchors inside a document. Do not restore hash routing, old aliases or redirects for fragment bookmarks.
- Use normal links that work without JavaScript. Keep the dock order, header, social links, shared asset versions and navigation behavior consistent across all eight index pages. Set exactly one current dock link with `aria-current="page"`. If the shared shell changes, update every copy together.
- Keep five icon-only destinations on desktop and mobile in this order — Home, About, Security, Speaking and Writing. Retain accessible names and hover/focus tooltips. Use secondary links under Security (Audits and Bug bounties), Speaking (Talks and Podcasts & webinars) and Writing (Articles and Featured in). Mark the current secondary link with aria-current="page".
- Each page needs a distinct title and description, a matching absolute canonical and Open Graph URL on https://nisedo.xyz, and accurate share metadata. Keep only the relevant section in the HTML. Rely on shared CSS and command.js for presentation and enhancements.
- Preview from a local HTTP server at the repository root, for example `python3 -m http.server 8000 --bind 127.0.0.1`. Check direct requests, reloads, dock and home links, back and forward, and navigation with JavaScript disabled. After deployment verify all public paths directly.

## Design and layout

Design decisions confirmed by nisedo on 2026-12-18. Apply these rules to new entries, new pages and revisions.

- Preserve the lowercase nisedo identity, centered layout, quiet neutral backgrounds, fixed header, social links and floating dock. Keep the top fade only while scrolled, the bottom fade above the dock and enough end padding to read the final entry.
- Use Verdana throughout, including standalone articles, via --reading-font in theme.css with Geneva, Arial and sans-serif fallbacks. Use plain lowercase nisedo text on Home with a 16px role line.
- Keep the About column at 660px, entry lists at 840px and article prose at 680px maximum. Center article prose in one column on every screen. Start with the title and omit the label above it and the table of contents. Preserve section anchors. Use a single descriptive heading per section, without numbered labels. Start with a normal paragraph without a drop cap. Show only the month, year and reading time below the subtitle, e.g. “July 2026 · 21 min read”. Keep the emphasized opening of `whoami` and omit subheadings. Use 17px prose at 1.65 line height and 17px regular (400) item titles. On phones use 16px for both, 16px side margins, 25px section headings and balanced article headlines at 11vw (38–48px). Keep section and category headings at weight 700 and dates, metadata, resource links and tooltips at 14px. Use the existing spacing and responsive rules in `command.css`.
- All text links use one treatment from `theme.css`. Use #497383 on light and #448bb0 on dark. Underline on hover and keyboard focus, retain visible focus outlines and preserve forced-color support. Avoid permanent underlines, arrow suffixes, tinted backgrounds and button styling on ordinary links.
- Reuse the nearest entry in the same section. Keep one `li.entry-row` with `.entry-main`, `.item-title`, `.item-context` and optional `.item-links`. Put one `time.entry-date` with a machine-readable datetime first inside the context or, for Featured In, inside `.feature-outlets`. Use the shared 126px date column above 600px. On mobile keep audit dates to the left and other dates below their titles. Keep the rating and reward together in `.reward-details`, for example “High · $1,500”. Omit the repeated word “severity” from each entry. Use newest-first order within each group. Keep separators between resource links and avoid rules between individual entries.
- Group audits under Trail of Bits (with its logo) and Independent Security Researcher. Give each heading a brief role tooltip. Show the month and year on each row without year separators. Put linked collaborators or initiatives inline after a middle dot in `.audit-note`. Omit the note for solo work.
- Preserve hover and keyboard focus tooltips. Omit mobile details toggles, report filters and comparison controls.
- **Writing** shows only the linked title and one date. Keep the date alone in `.item-context`, with no separator, logo, publisher line or other metadata. Use the compact Writing spacing in `command.css`. End the title’s `data-context` tooltip with “Published on X.”, “Published on the Trail of Bits blog.”, “Published on nisedo.xyz.” or the corresponding verified publisher. Check hover and keyboard focus.
- Use verified local artwork from `assets/logos/` and record the source in `sources.json`. Use decorative empty alt text and the existing `.brand-mark` styles for project or program marks (21px) and metadata marks (15px). Keep the text label and preserve logo proportions. Include known co-hosts, including Soliditors. Use Avalanche’s mountain for AvalancheGo and Pashov Audit Group’s X avatar. If the identity is unclear, omit the mark. Check visibility on both backgrounds.
- Never name a client or product without a public report or explicit approval from nisedo. For undisclosed reviews use a muted 21px lock and a generic technical title. Wrap both in one trigger with `data-context="Client undisclosed"`. Do not expose identifying details in links, tooltips, image paths, alt text or other markup. Only show the firm and date when safe.

## Before publishing

- Check Home, all dock sections and standalone articles in both themes on mobile and desktop. Inspect wrapping around 600px, logo loading, date alignment, long titles, local links, article anchors, scrolling past the dock, hover, keyboard focus, Escape and navigation. Check for horizontal overflow and browser errors.
- Keep shared style and script cache versions consistent across pages. Update the version when assets change. Run `node --check command.js` and `git diff --check`. Review staged files individually and exclude local previews, drafts, editor settings and unrelated artifacts.
- Keep CNAME and HTTPS intact.

## Publication history

- Every authorized publication of nisedo.xyz must leave exactly one parentless commit on GitHub main and preserve the full history locally.
- Fetch and review the remote tip. Before rewriting history, save the previous remote tip and reviewed local commit chain on uniquely named local backup branches. Keep earlier backups. Never push backup branches or tags that expose prior history.
- Create a parentless commit from the exact reviewed tree and verify identical tree IDs. Push only that commit to main using `--force-with-lease=refs/heads/main:<reviewed-remote-sha>`. Reconcile any intervening changes before retrying.
- Sync local main without discarding local work. Verify the backups, the single commit on GitHub, the Pages deployment and the live pages and assets on https://nisedo.xyz/.

## Audit portfolio titles

- Use “Client Product” (or “Client Component”) whenever both are verified and can be named publicly. Keep a single name if it is already unambiguous or if the other part cannot be verified or published. Keep visible and accessible link titles in sync.

## Context tooltips

- Add a tooltip when it gives visitors useful context about a portfolio item or an unfamiliar term. Use the existing navigation tooltip style and show it on hover or keyboard focus. Keep tooltip triggers free of extra labels and help icons. Use the approved organization and project marks below.
- Follow references to the original material. If a search turns up only a headline, newsletter mention, or excerpt, keep looking for the full article, deck, recording, or report. If the original link is unavailable, check archived copies and the author’s own materials. For Featured In, read the coverage too, so you can verify what the outlet featured and how it credited nisedo. If you still lack enough context, skip the tooltip.
- Read the full source before writing. For a talk, review the full slide deck or recording. For an article, read the full piece. For an audit, read the public report’s scope or use public project documentation. Summarize the item as a whole. A concrete example should illustrate the overall scope without making one section, the opening slides, or a single technique sound like the entire subject.
- Write in the first person when describing nisedo’s work or role. Use “I was a guest,” “I moderated,” “I reviewed,” or “I wrote” where relevant. Use “we” for joint work and plain language for definitions. Describe the role the source supports.
- Tailor the tooltip to the section and rewrite it when the same work appears on more than one page.
  - **Home and About** have no content tooltips. The navigation tooltips still name their destinations.
  - In **Audit Portfolio**, start with “I reviewed” and name the publicly documented component or scope. Give a concrete detail about what it does. Put the verified name directly after “I reviewed,” without “part of,” “parts of,” or “a component of.” Name the specific component when known. Do not imply full-product coverage when the scope is narrower; if needed, state the broader project context separately or omit an unsupported tooltip. Include collaborators when useful and supported. Example: “I reviewed the contracts that handle ticket purchases and accounting for Arbitrum’s premium sequencer feed.”
  - In **Bug Bounties**, use a consistent project description grounded in public documentation. Example: “Ammalgam combines token swaps and lending in the same liquidity pools.”
  - In **Talks**, summarize the full talk and its main takeaways in the first person.
  - In **Podcasts & Webinars**, omit format labels such as “Podcast”, “Webinar” and “X Space” from entry metadata. Keep the date, host or series, and role. In the tooltip, state nisedo’s role and summarize the conversation as a whole. Use the recording or detailed episode notes. Example: “I moderated a panel on how DeFi teams make automation easier to use while keeping automated transactions safe.”
  - In **Writing**, summarize what the full piece covers and what a reader can take away. Example: “I compared Solidity’s runtime checks with Sui Move’s type guarantees, using DeepBook to show how a flash loan must be repaid within the transaction.”
  - In **Featured In**, explain what the outlet highlighted, republished, or credited. Give enough subject detail to identify the work. Example: “In ADAN’s member newsletter, iExec named me as a Soliditors speaker in its recap of the first Lyon iMeet on smart contract security.”
- Keep each tooltip to one concise sentence where possible. Skip it if all it would do is repeat the title or metadata, recite the outlet names already shown, or explain where a link goes.
- Verify the details against reliable sources. For audits and bug bounties, use only publicly available information. When the exact review scope or finding is private, use a useful public project description if one is available. Skip the tooltip only when you cannot verify enough public context to make it useful.
- When adding a new item, explicitly tell the user if it has no tooltip, whatever the reason. Name the item and explain why the tooltip was omitted. If a source or detail would make it possible to add one, say what is needed.

Approved example for “AI-Native Auditing in Five Minutes”

> I shared five techniques for AI-assisted audits, from setting a threat model and scoping reviews to comparing models, reassessing findings, and checking what code agents actually read.
