# Changelog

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
