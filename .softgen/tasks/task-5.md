---
title: English version structure at /en
status: todo
priority: low
type: feature
tags: [i18n, english]
created_by: agent
created_at: 2026-05-01T15:37:54Z
position: 5
---

## Notes

Create English version structure at /en route. Content can be shorter/minimal — just structure and key information in English.

Pages: /en, /en/about, /en/projects, /en/media, /en/contact

Reuse components, provide English translations for key content. Navigation should have language toggle (RU/EN).

## Checklist

- [ ] Create /en/index.tsx with English hero + main sections
- [ ] Create /en/about.tsx with English bio
- [ ] Create /en/projects.tsx with English project descriptions
- [ ] Create /en/media.tsx
- [ ] Create /en/contact.tsx
- [ ] Add language toggle to Navigation (RU/EN links)
- [ ] Ensure routing works between Russian and English versions

## Acceptance

- /en route displays homepage in English
- Language toggle in Navigation switches between / and /en
- All /en/* pages render with English content