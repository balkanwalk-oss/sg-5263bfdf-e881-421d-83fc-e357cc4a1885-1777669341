---
title: Design system + Navigation + Hero section
status: in_progress
priority: urgent
type: feature
tags: [foundation, design-system]
created_by: agent
created_at: 2026-05-01T15:37:54Z
position: 1
---

## Notes

Foundational setup: design system (colors, fonts), site navigation, homepage hero section with Evgenia's name, headline, subtext, and CTA buttons.

Colors: deep blue-gray primary (#2F3A44), muted blue-gray secondary (#5A6B7A), bright green accent (#7CFF6B) used sparingly, light blue-gray background (#F7F8FA).

Fonts: Newsreader (headings) + Source Serif 4 (body).

Hero content in Russian. Navigation links to sections/pages.

## Checklist

- [x] Set up design system in globals.css (custom color variables, font imports)
- [x] Configure tailwind.config.ts (register custom colors, fonts)
- [ ] Create Navigation component with links to Home, About, Projects, Media, Contact, EN
- [ ] Create Hero section: name "Евгения Тополова", headline, subtext, CTA buttons (Проекты, Связаться)
- [ ] Update index.tsx with Navigation + Hero
- [ ] Add subtle Möbius curve or ripple background pattern (SVG)

## Acceptance

- Colors and typography match the brief (deep blue-gray, bright green accent, Newsreader + Source Serif 4)
- Hero displays name, headline, subtext, and two CTA buttons clearly
- Navigation links are present and styled professionally