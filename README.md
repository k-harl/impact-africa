# Impact.Africa — demo website

A static demo site for Impact.Africa, built from the 2027 company profile.

**Change & emancipation, for the African race.**

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `who-we-are.html` | Executive summary, vision, mission, core values, founder's message |
| `priorities.html` | 2027 Priorities |
| `join.html` | Join us |
| `contact.html` | Contact |

## Notes

- Plain HTML, CSS and JavaScript. No build step.
- Forms are demo only: they validate input and show a thank-you message, but nothing is sent or stored.
- Motion: CSS scroll-driven animations with an IntersectionObserver fallback, cross-page view transitions, and a still version for visitors who prefer reduced motion.
- Security: Content Security Policy (scripts from this site only, no inline scripts or styles), strict referrer policy, no third-party trackers. The site is marked `noindex` because it is a demo.

## Hosting

Served with GitHub Pages from the `main` branch root.
