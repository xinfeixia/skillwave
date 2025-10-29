# Skillwave Academy H5 Mini Program

Skillwave Academy is a responsive single-page web experience showcasing how an online training provider can deliver catalog discovery, learner dashboards, and live session schedules inside an H5 environment.

## Quick start

1. Open `index.html` directly in a modern browser, or serve the folder with any static web server (for example `npx serve`).
2. Interact with course filters, search, and modal details to explore the catalog.
3. Click **Enroll now** on any course to preview learner dashboard cards and progress tracking. Progress is persisted locally via `localStorage`.

## Included sections

- **Hero overview** - highlights the blended learning value proposition and key metrics.
- **Course catalog** - filterable, searchable grid with badges, tags, and enrollment CTAs.
- **Learner dashboard** - shows enrolled programs, progress bars, and milestone nudges.
- **Live session schedule** - upcoming labs and clinics with host information.
- **Faculty showcase** - instructor bios and credentials.
- **Success stories** - testimonials and partner logos for social proof.
- **Call to action** - contact shortcuts for demo booking.

## Key interactions & patterns

- Category chips and search input dynamically update the course grid.
- Course cards open detail modals with outcomes and syllabus highlights.
- Enrollment toggles sync with the dashboard and trigger toast feedback.
- Progress controls simulate learner advancement and persist between sessions.
- Smooth scrolling connects navigation links and CTAs.

## Customising

- Update course data inside `assets/js/app.js` (`data.courses`) to reflect your catalog.
- Adjust branding colors and typography in `assets/css/style.css`.
- Extend sections or integrate with APIs by replacing the static data structures with live fetch calls.

## Next ideas

- Wire the enrollment actions to backend APIs for real accounts.
- Embed real analytics tracking (Mixpanel, GA4) in action handlers.
- Add authentication, role-based content, and quiz assessments for deeper interactivity.


