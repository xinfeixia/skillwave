# Online Training H5 Mini App - Feature Notes

## Audience and Goals
- Adult learners seeking upskilling and certification.
- Corporate L&D teams needing onboarding and compliance programs.
- Ensure frictionless onboarding, clear course discovery, and progress motivation.

## Core Screens
1. Home (hero banner, quick actions, course categories, testimonials)
2. Course Catalog (filters, search, course cards)
3. Course Detail (syllabus, instructors, learning outcomes, enrollment CTA)
4. Learning Dashboard (enrolled courses, progress tracker, upcoming sessions)
5. Live Session / Event Schedule (calendar of upcoming live classes)
6. Support & FAQ (contact, chat entry point, top questions)

## Key Interactions
- Email / phone quick enrollment CTA from hero section.
- Search bar with debounce suggestions.
- Category filters updating course list dynamically.
- Persisted learner progress data mock (local storage in H5).
- Feedback micro-interactions: toast notifications after actions.

## Content Management Considerations
- JSON-based catalog for rapid edits.
- Instructor profiles reused across courses.
- Highlight badges (hot/new/certified) per course.
- Configurable testimonials, banners, and partner logos.

## Visual Direction
- Clean, modern layout with accent color for CTAs.
- Card-based grid responsive down to mobile portrait.
- Sticky bottom bar for enroll CTA on mobile.

## Analytics Hooks (placeholders)
- Page view tracking per section.
- Conversion events: enroll click, video preview click.
- Engagement events: progress update, resource download.

## Future Enhancements (Beyond MVP)
- Integration with live chat / CRM.
- Payment gateway for premium courses.
- Gamified achievements & leaderboards.
- Localization and RTL support.


