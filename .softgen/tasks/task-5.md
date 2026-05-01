---
title: English version structure at /en
status: done
priority: low
type: feature
tags: [i18n, pages]
created_by: agent
created_at: 2026-05-01T15:37:54Z
position: 5
---

## Notes

Create English version pages at /en/* routes. Content can be shorter than Russian version, but structure should be complete.

Pages: /en (home), /en/about, /en/projects, /en/contact

Each page includes its own navigation and footer with language toggle to corresponding Russian page.

## Checklist

- [x] Create /en/index.tsx with hero and key sections
- [x] Create /en/about.tsx with abbreviated bio
- [x] Create /en/projects.tsx with project cards
- [x] Create /en/contact.tsx with contact info
- [x] Add navigation with RU/EN language toggle to each page
- [x] Navigation correctly highlights active page
- [x] Language toggle in Navigation switches between / and /en

## Acceptance

- All /en/* pages are accessible and display English content
- Language toggle in Navigation switches between / and /en
- All /en/* pages render with English content