# Changelog

## v0.06
- Added small polish/flair throughout:
  - checkbox pops when a step is checked
  - step card gets a brief highlight flash when marked done
  - FAQ answers expand/collapse with a smooth slide instead of snapping open (JS-driven
    height animation, since the pure-CSS grid trick didn't reliably override the
    browser's native hide-on-close behavior)
  - copy button gives a small pop on "Copied!"
  - progress bar glows and the label swaps to a completion message once every step
    is checked

## v0.05
- Hardened the Project Instructions template (Step 4): added date grounding, a
  no-fabrication/no-padding rule for missing news, story ordering and de-dup rules, an
  "if uncertain, say so" rule, and a no-em-dash rule for generated reports - carried over
  from Ben's own working style, adapted for David's use case.
- Progress bar is now a rainbow gradient instead of a flat green fill, sized so
  completing steps reveals more of a fixed rainbow rather than stretching one to fit.

## v0.04
- Dropped the desktop app download/install steps (old Steps 3-4) - no functional
  advantage over using claude.ai directly in a browser for this workflow. Guide is now
  7 steps instead of 9, entirely browser-based.
- Added a note in the intro clarifying that reports are not automatic - David has to
  ask for a new one each time, there's no background schedule.
- Added guidance in the "run your first report" step on how to actually save a report
  (copy the text out - Claude doesn't save it as a file anywhere).
- Updated FAQ, README, and CLAUDE.md to match the browser-only flow.

## v0.03
- Deepened and muted the blue color palette across several passes for better contrast
  and a calmer feel.
- Fixed a bug where the sticky progress bar wasn't sticking (an `overflow-x: hidden` on
  `body` was breaking `position: sticky`; moved it to `html`).
- Fixed spacing so the gap between the sticky bar and the first step matches the gap
  between other steps.
- Replaced all em dashes with regular dashes project-wide.
- Added David's photo to the hero section as a circular avatar.
- Converted plain-text URL mentions into real links that open in new tabs, including a
  link to the Projects page in Step 5.
- Tuned link color for better visibility, then muted it slightly for balance.

## v0.02
- Reworked for a non-technical audience: dropped Claude Code/CLI/terminal steps entirely
  in favor of the Claude desktop app and its Projects feature (custom instructions
  replace the CLAUDE.md + agent file approach).
- Retitled to "Set up Claude on Your Computer."
- New light, calm, blue-toned color palette (previously dark brown), no longer tied to
  system dark-mode preference.
- Progress bar is now sticky to the top of the viewport on scroll; hero title/description
  scroll away normally.
- Reduced from 10 steps to 9 by merging preferences + report format into a single
  copy-paste "Project instructions" block.

## v0.01
- Initial release: one-page setup guide for David covering Claude.ai account creation,
  Pro subscription, Claude Code installation/auth, CLAUDE.md preferences template,
  report-template.md, and a `news-report` custom agent definition.
- Progress checklist (localStorage) and copy-to-clipboard code blocks for every
  copyable template.
- FAQ section for common setup snags.
