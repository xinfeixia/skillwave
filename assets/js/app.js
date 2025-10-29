const SkillwaveApp = (() => {
  const STORAGE_KEY = "skillwave-h5-state-v1";

  const locales =   {
    "en": {
      "brandName": "Skillwave Academy",
      "localeToggle": [
        {
          "code": "en",
          "label": "EN"
        },
        {
          "code": "zh",
          "label": "\u4e2d\u6587"
        }
      ],
      "localeToggleLabel": "Language",
      "nav": [
        {
          "label": "Overview",
          "target": "#home"
        },
        {
          "label": "Courses",
          "target": "#courses"
        },
        {
          "label": "Dashboard",
          "target": "#dashboard"
        },
        {
          "label": "Live sessions",
          "target": "#schedule"
        },
        {
          "label": "Success stories",
          "target": "#success"
        },
        {
          "label": "Talk to us",
          "target": "#cta",
          "className": "nav__cta"
        }
      ],
      "hero": {
        "tag": "New - Skillwave H5 mini program",
        "title": "Online training that moves teams forward",
        "subtitle": "Blend live coaching, project-based learning, and self-paced micro lessons into a single H5 experience designed for scale.",
        "bullets": [
          "Adaptive microlearning journeys",
          "Real-time mentoring and office hours",
          "Skills verification with shareable certificates"
        ],
        "actions": {
          "primaryLabel": "Book a demo",
          "primaryTarget": "#cta",
          "secondaryLabel": "Explore catalog",
          "secondaryTarget": "#courses"
        },
        "card": {
          "title": "Manager cohort live now",
          "meta": "48 participants - 92% completion rate",
          "points": [
            "Instant nudges keep teams on track",
            "Mentor notes sync to Slack and email",
            "Tap to join live office hours"
          ],
          "ctaLabel": "View learner view",
          "ctaTarget": "#dashboard"
        }
      },
      "stats": [
        {
          "value": "24K+",
          "label": "Learners trained"
        },
        {
          "value": "92%",
          "label": "Completion rate"
        },
        {
          "value": "180+",
          "label": "Enterprise clients"
        },
        {
          "value": "4.8 / 5",
          "label": "Average satisfaction"
        }
      ],
      "categories": [
        {
          "id": "data-science",
          "title": "Data Science"
        },
        {
          "id": "product",
          "title": "Product & Growth"
        },
        {
          "id": "leadership",
          "title": "Leadership"
        },
        {
          "id": "cyber",
          "title": "Cybersecurity"
        },
        {
          "id": "design",
          "title": "Design & Content"
        }
      ],
      "sections": {
        "courses": {
          "title": "Course catalog",
          "subtitle": "Mix live workshops, micro lessons, and certifications tailored to your teams."
        },
        "dashboard": {
          "title": "Learner dashboard preview",
          "subtitle": "Enrolled courses, progress streaks, and upcoming milestones at a glance."
        },
        "schedule": {
          "title": "Live sessions this week",
          "subtitle": "Interactive labs, mentor clinics, and peer circles keep momentum high."
        },
        "instructors": {
          "title": "Meet the faculty",
          "subtitle": "Industry practitioners and certified coaches lead every program."
        },
        "success": {
          "title": "Customer stories",
          "subtitle": "Trusted across finance, robotics, logistics, and retail."
        },
        "cta": {
          "title": "Launch your academy in days, not months",
          "subtitle": "Get a tailored walkthrough, content blueprint, and rollout plan for your organisation."
        }
      },
      "ui": {
        "categoriesAll": "All topics",
        "searchPlaceholder": "Search by skill, instructor, or format",
        "courseCount": {
          "single": "1 course",
          "plural": "{{count}} courses"
        },
        "noCourses": "No courses match your filters yet. Try another keyword or view all topics.",
        "courseMetaStat": "Rating {{rating}} - {{learners}} learners",
        "metaLabels": {
          "duration": "Duration",
          "format": "Format",
          "level": "Level",
          "lessons": "Lessons"
        },
        "cardButtons": {
          "viewDetails": "View details",
          "enroll": "Enroll now",
          "continue": "Continue learning"
        },
        "progressMeta": "Progress {{progress}}% - {{lessons}} lessons",
        "dashboardEmptyTitle": "No active enrollments yet",
        "dashboardEmptyCopy": "Pick a course from the catalog to preview learner progress tracking and coaching nudges.",
        "dashboardEmptyCta": "Browse courses",
        "dashboardProgressLabel": "Mark +10% complete",
        "dashboardLessonsLabel": "{{lessons}} lessons",
        "scheduleCta": "Reserve seat",
        "scheduleFacilitator": "Host: {{name}}",
        "scheduleDuration": "Duration: {{duration}}",
        "toastEnrolled": "Course added to your dashboard.",
        "toastWelcomeBack": "Welcome back! Loading your dashboard.",
        "toastProgress": "Progress updated. Keep the momentum going!",
        "modalOutcomesTitle": "What you will unlock",
        "modalSyllabusTitle": "Syllabus snapshot",
        "modalEnrollCta": "Add to my dashboard",
        "footerContact": "Contact",
        "footerBackToTop": "Back to top"
      },
      "courses": [
        {
          "id": "ds-pro",
          "title": "Data Science Professional",
          "subtitle": "From analytics to production ML in eight weeks",
          "category": "data-science",
          "description": "Master data storytelling, feature engineering, and deployment-ready machine learning through weekly live labs and capstone mentorship.",
          "level": "Intermediate",
          "duration": "8 weeks",
          "format": "Live + Self-paced",
          "badgeLabel": "Most popular",
          "badgeTone": "accent",
          "tags": [
            "Python",
            "Machine learning",
            "MLOps"
          ],
          "instructors": [
            "Amelia Chen"
          ],
          "rating": 4.9,
          "enrolledCount": 1280,
          "lessonCount": 42,
          "sprints": 4,
          "progressSeed": 30,
          "outcomes": [
            "Design production-ready ML pipelines",
            "Deploy models with CI/CD best practices",
            "Translate insights into executive narratives"
          ],
          "syllabus": [
            "Week 1: Analytics leadership and framing business problems",
            "Week 2: Feature stores and automated pipelines",
            "Week 4: Applied experimentation workshop",
            "Week 6: Responsible AI and governance",
            "Capstone showcase with executive panel"
          ],
          "nextMilestone": "Capstone proposal due in 5 days"
        },
        {
          "id": "pm-blueprint",
          "title": "Product Strategy Blueprint",
          "subtitle": "Customer discovery to roadmap execution",
          "category": "product",
          "description": "Learn structured discovery, north star metrics, and stakeholder alignment with templates used by high-growth product teams.",
          "level": "Intermediate",
          "duration": "6 weeks",
          "format": "Cohort live",
          "badgeLabel": "New",
          "badgeTone": "primary",
          "tags": [
            "Discovery",
            "Roadmaps",
            "Analytics"
          ],
          "instructors": [
            "Luis Hartono"
          ],
          "rating": 4.7,
          "enrolledCount": 860,
          "lessonCount": 28,
          "sprints": 3,
          "progressSeed": 10,
          "outcomes": [
            "Run continuous discovery interviews",
            "Model roadmap trade-offs",
            "Build KPI dashboards for product loops"
          ],
          "syllabus": [
            "Kickoff: Research frameworks that scale",
            "Sprint 1: Journey mapping workshop",
            "Sprint 2: Prioritisation masterclass",
            "Sprint 3: Launch analytics playbook"
          ],
          "nextMilestone": "Foundations sprint starts Monday"
        },
        {
          "id": "leader-lab",
          "title": "Emerging Leader Lab",
          "subtitle": "Manager essentials for hybrid teams",
          "category": "leadership",
          "description": "Interactive simulations on feedback, coaching, and decision making for first-time managers.",
          "level": "Beginner",
          "duration": "4 weeks",
          "format": "Live workshops",
          "badgeLabel": "Team favorite",
          "badgeTone": "success",
          "tags": [
            "Coaching",
            "Feedback",
            "Team rituals"
          ],
          "instructors": [
            "Grace Miller"
          ],
          "rating": 4.9,
          "enrolledCount": 1720,
          "lessonCount": 16,
          "sprints": 4,
          "progressSeed": 60,
          "outcomes": [
            "Run impactful 1:1s",
            "Deliver constructive feedback",
            "Design hybrid rituals that stick"
          ],
          "syllabus": [
            "Week 1: Trust building fundamentals",
            "Week 2: Coaching role play lab",
            "Week 3: Decision-making under pressure",
            "Week 4: Building inclusive rituals"
          ],
          "nextMilestone": "Peer coaching circle tomorrow"
        },
        {
          "id": "zero-trust",
          "title": "Zero Trust Foundations",
          "subtitle": "Secure architecture and incident playbooks",
          "category": "cyber",
          "description": "Codify zero trust principles, instrument cloud posture, and rehearse incident response with tabletop drills.",
          "level": "Advanced",
          "duration": "5 weeks",
          "format": "Self-paced + live drills",
          "badgeLabel": "Certificate included",
          "badgeTone": "primary",
          "tags": [
            "Zero trust",
            "DevSecOps",
            "Incident response"
          ],
          "instructors": [
            "Sean Patel"
          ],
          "rating": 4.8,
          "enrolledCount": 540,
          "lessonCount": 24,
          "sprints": 5,
          "progressSeed": 0,
          "outcomes": [
            "Assess maturity with zero trust scorecards",
            "Implement continuous verification controls",
            "Lead cross-functional incident playbooks"
          ],
          "syllabus": [
            "Module 1: Identity-centric design",
            "Module 2: Micro segmentation lab",
            "Module 3: Observability deep dive",
            "Module 4: Incident rehearsal toolkit"
          ],
          "nextMilestone": "Live drill registration open"
        },
        {
          "id": "ux-story",
          "title": "UX Storytelling Studio",
          "subtitle": "Elevate design narratives and prototypes",
          "category": "design",
          "description": "Craft persuasive design narratives and ship prototypes validated through rapid user testing.",
          "level": "Intermediate",
          "duration": "3 weeks",
          "format": "Live studio",
          "badgeLabel": "Waitlist moving fast",
          "badgeTone": "accent",
          "tags": [
            "Persona mapping",
            "Prototype",
            "Narrative design"
          ],
          "instructors": [
            "Leah Watkins"
          ],
          "rating": 4.6,
          "enrolledCount": 420,
          "lessonCount": 18,
          "sprints": 3,
          "progressSeed": 0,
          "outcomes": [
            "Build stakeholder-ready design narratives",
            "Run moderated usability tests",
            "Tie design choices to business impact"
          ],
          "syllabus": [
            "Studio 1: Story framework canvas",
            "Studio 2: Rapid prototyping drills",
            "Studio 3: Executive narrative review"
          ],
          "nextMilestone": "Studio kickoff on 6 Nov"
        },
        {
          "id": "analytics-ops",
          "title": "Analytics Ops Bootcamp",
          "subtitle": "Modern data stack automation",
          "category": "data-science",
          "description": "Automate data quality, CI testing, and stakeholder reporting with dbt and reverse ETL workflows.",
          "level": "Intermediate",
          "duration": "5 weeks",
          "format": "Blended",
          "badgeLabel": "Certificate",
          "badgeTone": "success",
          "tags": [
            "dbt",
            "Reverse ETL",
            "Data quality"
          ],
          "instructors": [
            "Amelia Chen"
          ],
          "rating": 4.8,
          "enrolledCount": 960,
          "lessonCount": 25,
          "sprints": 4,
          "progressSeed": 20,
          "outcomes": [
            "Design end-to-end analytics workflows",
            "Automate data testing and alerts",
            "Operationalise value with stakeholder playbooks"
          ],
          "syllabus": [
            "Week 1: Warehouse architecture refresher",
            "Week 2: dbt automation lab",
            "Week 3: Reverse ETL use cases",
            "Week 4: Stakeholder delivery mechanisms"
          ],
          "nextMilestone": "Automation lab published"
        }
      ],
      "schedule": [
        {
          "id": "sched-1",
          "title": "Live lab: Deploying ML pipelines",
          "date": "Tue - 5 Nov",
          "time": "19:30 CST",
          "type": "Live lab",
          "facilitator": "Amelia Chen",
          "duration": "75 min",
          "blurb": "Hands-on session building CI/CD pipelines for models."
        },
        {
          "id": "sched-2",
          "title": "Product discovery clinic",
          "date": "Thu - 7 Nov",
          "time": "12:00 CST",
          "type": "Mentor office hour",
          "facilitator": "Luis Hartono",
          "duration": "45 min",
          "blurb": "Get feedback on discovery scripts and interview synthesis."
        },
        {
          "id": "sched-3",
          "title": "Manager coaching circle",
          "date": "Fri - 8 Nov",
          "time": "09:00 CST",
          "type": "Peer forum",
          "facilitator": "Grace Miller",
          "duration": "60 min",
          "blurb": "Role play live feedback scenarios with facilitators."
        }
      ],
      "testimonials": [
        {
          "id": "t-1",
          "quote": "Skillwave gave us a turnkey academy. Completion jumped from 48% to 87% because live coaching and micro lessons sit in one place.",
          "name": "Liya Zhang",
          "title": "Learning Manager - Polaris Bank"
        },
        {
          "id": "t-2",
          "quote": "The dashboard lets our leaders see cohort progress at a glance. We can intervene early when a team falls behind.",
          "name": "Trevor Mills",
          "title": "VP People - Nova Robotics"
        },
        {
          "id": "t-3",
          "quote": "From onboarding to compliance, we launched new paths in under a week. Templates, assets, and analytics are ready out of the box.",
          "name": "Chen Wei",
          "title": "Head of Training - SkyLink Logistics"
        }
      ],
      "partners": [
        "Aster Labs",
        "Nova Robotics",
        "Polaris Bank",
        "SkyLink Logistics",
        "Brightline Retail"
      ],
      "instructors": [
        {
          "id": "inst-1",
          "name": "Amelia Chen",
          "title": "Lead Data Scientist - Atlas AI",
          "focus": "Machine learning systems and MLOps scale-ups",
          "highlights": [
            "Scaled analytics academy to 3 regions",
            "Mentor for Women in Data"
          ],
          "sessions": "Hosts ML labs every Tuesday"
        },
        {
          "id": "inst-2",
          "name": "Luis Hartono",
          "title": "Principal Product Coach - GrowthGuild",
          "focus": "Product discovery, monetisation, and analytics storytelling",
          "highlights": [
            "Ex-Director of Product at Tidewave",
            "Author of Outcome Roadmaps"
          ],
          "sessions": "Weekly discovery clinics and AMAs"
        },
        {
          "id": "inst-3",
          "name": "Grace Miller",
          "title": "Leadership Partner - PeopleCraft",
          "focus": "Hybrid management, coaching models, inclusive facilitation",
          "highlights": [
            "ICF certified coach",
            "Built manager academy for 6k leaders"
          ],
          "sessions": "Live simulations on Fridays"
        }
      ],
      "contact": {
        "email": "hello@skillwave.com",
        "phone": "+86-10-1234-5678"
      },
      "footer": {
        "note": "Skillwave Academy \u00a9 {{year}} - Powered by blended learning experts."
      }
    },
    "zh": {
      "brandName": "Skillwave \u5b66\u4e60\u5b66\u9662",
      "localeToggle": [
        {
          "code": "en",
          "label": "EN"
        },
        {
          "code": "zh",
          "label": "\u4e2d\u6587"
        }
      ],
      "localeToggleLabel": "\u8bed\u8a00",
      "nav": [
        {
          "label": "\u6982\u89c8",
          "target": "#home"
        },
        {
          "label": "\u8bfe\u7a0b",
          "target": "#courses"
        },
        {
          "label": "\u5b66\u4e60\u770b\u677f",
          "target": "#dashboard"
        },
        {
          "label": "\u76f4\u64ad\u6d3b\u52a8",
          "target": "#schedule"
        },
        {
          "label": "\u5ba2\u6237\u6848\u4f8b",
          "target": "#success"
        },
        {
          "label": "\u9884\u7ea6\u6f14\u793a",
          "target": "#cta",
          "className": "nav__cta"
        }
      ],
      "hero": {
        "tag": "\u65b0\u4e0a\u7ebf - Skillwave H5 \u5c0f\u7a0b\u5e8f",
        "title": "\u8ba9\u4f01\u4e1a\u57f9\u8bad\u771f\u6b63\u9a71\u52a8\u4e1a\u52a1\u589e\u957f",
        "subtitle": "\u628a\u76f4\u64ad\u8f85\u5bfc\u3001\u9879\u76ee\u5b9e\u8df5\u4e0e\u788e\u7247\u5316\u81ea\u5b66\u6574\u5408\u5728\u4e00\u4e2a H5 \u4f53\u9a8c\u91cc\uff0c\u5feb\u901f\u89c4\u6a21\u5316\u8d4b\u80fd\u56e2\u961f\u3002",
        "bullets": [
          "\u81ea\u9002\u5e94\u5fae\u8bfe\u5b66\u4e60\u8def\u5f84",
          "\u5b9e\u65f6\u5bfc\u5e08\u8f85\u5bfc\u4e0e\u7b54\u7591",
          "\u7ed3\u4e1a\u8ba4\u8bc1\u53ef\u5206\u4eab\u81f3\u793e\u4ea4\u5e73\u53f0"
        ],
        "actions": {
          "primaryLabel": "\u9884\u7ea6\u6f14\u793a",
          "primaryTarget": "#cta",
          "secondaryLabel": "\u67e5\u770b\u8bfe\u7a0b\u76ee\u5f55",
          "secondaryTarget": "#courses"
        },
        "card": {
          "title": "\u7ecf\u7406\u4eba\u52a0\u901f\u8425\u6b63\u5728\u8fdb\u884c",
          "meta": "48 \u4f4d\u5b66\u5458 - \u5b8c\u8bfe\u7387 92%",
          "points": [
            "\u667a\u80fd\u63d0\u9192\u5e2e\u52a9\u56e2\u961f\u4fdd\u6301\u8282\u594f",
            "\u5bfc\u5e08\u70b9\u8bc4\u540c\u6b65\u5230 Slack \u4e0e\u90ae\u7bb1",
            "\u4e00\u952e\u8fdb\u5165\u76f4\u64ad\u7b54\u7591\u6559\u5ba4"
          ],
          "ctaLabel": "\u67e5\u770b\u5b66\u5458\u7aef\u754c\u9762",
          "ctaTarget": "#dashboard"
        }
      },
      "stats": [
        {
          "value": "24K+",
          "label": "\u7d2f\u8ba1\u57f9\u8bad\u5b66\u5458"
        },
        {
          "value": "92%",
          "label": "\u5e73\u5747\u5b8c\u8bfe\u7387"
        },
        {
          "value": "180+",
          "label": "\u4f01\u4e1a\u5ba2\u6237"
        },
        {
          "value": "4.8 / 5",
          "label": "\u5b66\u4e60\u6ee1\u610f\u5ea6"
        }
      ],
      "categories": [
        {
          "id": "data-science",
          "title": "\u6570\u636e\u79d1\u5b66"
        },
        {
          "id": "product",
          "title": "\u4ea7\u54c1\u4e0e\u589e\u957f"
        },
        {
          "id": "leadership",
          "title": "\u9886\u5bfc\u529b"
        },
        {
          "id": "cyber",
          "title": "\u7f51\u7edc\u5b89\u5168"
        },
        {
          "id": "design",
          "title": "\u8bbe\u8ba1\u4e0e\u5185\u5bb9"
        }
      ],
      "sections": {
        "courses": {
          "title": "\u8bfe\u7a0b\u76ee\u5f55",
          "subtitle": "\u76f4\u64ad\u3001\u5fae\u8bfe\u4e0e\u8ba4\u8bc1\u7ec4\u5408\uff0c\u6ee1\u8db3\u4e0d\u540c\u56e2\u961f\u7684\u53d1\u5c55\u8282\u594f\u3002"
        },
        "dashboard": {
          "title": "\u5b66\u5458\u5b66\u4e60\u770b\u677f\u9884\u89c8",
          "subtitle": "\u62a5\u540d\u8bfe\u7a0b\u3001\u5b66\u4e60\u8fdb\u5ea6\u4e0e\u4e0b\u4e00\u6b65\u63d0\u9192\u4e00\u76ee\u4e86\u7136\u3002"
        },
        "schedule": {
          "title": "\u672c\u5468\u76f4\u64ad\u6d3b\u52a8",
          "subtitle": "\u5b9e\u64cd\u5b9e\u9a8c\u3001\u5bfc\u5e08\u8bca\u5ba4\u4e0e\u540c\u4f34\u5171\u5b66\uff0c\u6301\u7eed\u6fc0\u53d1\u53c2\u4e0e\u5ea6\u3002"
        },
        "instructors": {
          "title": "\u91d1\u724c\u5bfc\u5e08\u9635\u5bb9",
          "subtitle": "\u6765\u81ea\u4e00\u7ebf\u884c\u4e1a\u7684\u5b9e\u8df5\u8005\u4e0e\u8ba4\u8bc1\u6559\u7ec3\u5168\u7a0b\u966a\u8dd1\u3002"
        },
        "success": {
          "title": "\u5ba2\u6237\u6210\u529f\u6545\u4e8b",
          "subtitle": "\u91d1\u878d\u3001\u5236\u9020\u3001\u7269\u6d41\u4e0e\u96f6\u552e\u884c\u4e1a\u7684\u4e00\u81f4\u9009\u62e9\u3002"
        },
        "cta": {
          "title": "\u51e0\u5929\u5185\u5feb\u901f\u4e0a\u7ebf\u60a8\u7684\u57f9\u8bad\u5b66\u9662",
          "subtitle": "\u83b7\u53d6\u4e13\u5c5e\u6f14\u793a\u3001\u5185\u5bb9\u84dd\u56fe\u4e0e\u843d\u5730\u8ba1\u5212\u3002"
        }
      },
      "ui": {
        "categoriesAll": "\u5168\u90e8\u4e3b\u9898",
        "searchPlaceholder": "\u641c\u7d22\u6280\u80fd\u3001\u8bb2\u5e08\u6216\u5f62\u5f0f",
        "courseCount": {
          "single": "1 \u95e8\u8bfe\u7a0b",
          "plural": "{{count}} \u95e8\u8bfe\u7a0b"
        },
        "noCourses": "\u6682\u65e0\u7b26\u5408\u7b5b\u9009\u7684\u8bfe\u7a0b\uff0c\u53ef\u4ee5\u5c1d\u8bd5\u5176\u4ed6\u5173\u952e\u8bcd\u6216\u5207\u6362\u5206\u7c7b\u3002",
        "courseMetaStat": "\u8bc4\u5206 {{rating}} - {{learners}} \u4f4d\u5b66\u5458",
        "metaLabels": {
          "duration": "\u5b66\u4e60\u5468\u671f",
          "format": "\u6388\u8bfe\u5f62\u5f0f",
          "level": "\u96be\u5ea6",
          "lessons": "\u8bfe\u8282"
        },
        "cardButtons": {
          "viewDetails": "\u67e5\u770b\u8be6\u60c5",
          "enroll": "\u7acb\u5373\u52a0\u5165",
          "continue": "\u7ee7\u7eed\u5b66\u4e60"
        },
        "progressMeta": "\u8bfe\u7a0b\u8fdb\u5ea6 {{progress}}% - \u5171 {{lessons}} \u8282",
        "dashboardEmptyTitle": "\u5c1a\u672a\u9009\u62e9\u8bfe\u7a0b",
        "dashboardEmptyCopy": "\u4ece\u8bfe\u7a0b\u76ee\u5f55\u6311\u9009\u4e00\u95e8\uff0c\u4f53\u9a8c\u5b66\u4e60\u770b\u677f\u3001\u8fdb\u5ea6\u63d0\u9192\u4e0e\u8f85\u5bfc\u63d0\u793a\u3002",
        "dashboardEmptyCta": "\u6d4f\u89c8\u8bfe\u7a0b",
        "dashboardProgressLabel": "\u8fdb\u5ea6 +10%",
        "dashboardLessonsLabel": "\u5171 {{lessons}} \u8282",
        "scheduleCta": "\u9884\u7ea6\u5e2d\u4f4d",
        "scheduleFacilitator": "\u4e3b\u8bb2\u4eba: {{name}}",
        "scheduleDuration": "\u65f6\u957f: {{duration}}",
        "toastEnrolled": "\u5df2\u52a0\u5165\u5b66\u4e60\u770b\u677f\u3002",
        "toastWelcomeBack": "\u6b22\u8fce\u56de\u6765\uff0c\u6b63\u5728\u8f7d\u5165\u5b66\u4e60\u770b\u677f\u3002",
        "toastProgress": "\u8fdb\u5ea6\u5df2\u66f4\u65b0\uff0c\u7ee7\u7eed\u4fdd\u6301\u8282\u594f\uff01",
        "modalOutcomesTitle": "\u5b66\u4e60\u6536\u83b7",
        "modalSyllabusTitle": "\u8bfe\u7a0b\u5927\u7eb2\u9884\u89c8",
        "modalEnrollCta": "\u52a0\u5165\u6211\u7684\u770b\u677f",
        "footerContact": "\u8054\u7cfb\u6211\u4eec",
        "footerBackToTop": "\u8fd4\u56de\u9876\u90e8"
      },
      "courses": [
        {
          "id": "ds-pro",
          "title": "\u6570\u636e\u79d1\u5b66\u4e13\u5bb6\u8425",
          "subtitle": "8 \u5468\u5b8c\u6210\u5206\u6790\u5230\u751f\u4ea7\u7ea7\u673a\u5668\u5b66\u4e60",
          "category": "data-science",
          "description": "\u901a\u8fc7\u6bcf\u5468\u76f4\u64ad\u5b9e\u9a8c\u4e0e\u5bfc\u5e08\u5e26\u6559\uff0c\u638c\u63e1\u6570\u636e\u53d9\u4e8b\u3001\u7279\u5f81\u5de5\u7a0b\u4e0e\u53ef\u90e8\u7f72\u7684\u673a\u5668\u5b66\u4e60\u5de5\u4f5c\u6d41\u3002",
          "level": "\u8fdb\u9636",
          "duration": "8 \u5468",
          "format": "\u76f4\u64ad + \u81ea\u4e3b\u8fdb\u5ea6",
          "badgeLabel": "\u70ed\u95e8\u8bfe\u7a0b",
          "badgeTone": "accent",
          "tags": [
            "Python",
            "\u673a\u5668\u5b66\u4e60",
            "MLOps"
          ],
          "instructors": [
            "Amelia Chen"
          ],
          "rating": 4.9,
          "enrolledCount": 1280,
          "lessonCount": 42,
          "sprints": 4,
          "progressSeed": 30,
          "outcomes": [
            "\u8bbe\u8ba1\u53ef\u4e0a\u7ebf\u7684\u673a\u5668\u5b66\u4e60\u6d41\u6c34\u7ebf",
            "\u8fd0\u7528 CI/CD \u5b9e\u8df5\u90e8\u7f72\u6a21\u578b",
            "\u5c06\u6d1e\u5bdf\u8f6c\u5316\u4e3a\u9ad8\u5c42\u51b3\u7b56\u8bed\u8a00"
          ],
          "syllabus": [
            "\u7b2c 1 \u5468: \u4e1a\u52a1\u95ee\u9898\u62c6\u89e3\u4e0e\u6570\u636e\u9886\u5bfc\u529b",
            "\u7b2c 2 \u5468: \u7279\u5f81\u5b58\u50a8\u4e0e\u81ea\u52a8\u5316\u6d41\u6c34\u7ebf",
            "\u7b2c 4 \u5468: \u5b9e\u9a8c\u8bbe\u8ba1\u4e0eAB\u6d4b\u8bd5",
            "\u7b2c 6 \u5468: \u8d1f\u8d23\u4efb\u7684\u4eba\u5de5\u667a\u80fd\u6cbb\u7406",
            "\u7ed3\u8425\u7b54\u8fa9: \u9ad8\u7ba1\u8bc4\u5ba1\u5c55\u793a"
          ],
          "nextMilestone": "\u6bd5\u4e1a\u9879\u76ee\u63d0\u6848 5 \u5929\u540e\u622a\u6b62"
        },
        {
          "id": "pm-blueprint",
          "title": "\u4ea7\u54c1\u6218\u7565\u84dd\u56fe\u8425",
          "subtitle": "\u4ece\u7528\u6237\u6d1e\u5bdf\u5230\u8def\u7ebf\u56fe\u843d\u5730",
          "category": "product",
          "description": "\u638c\u63e1\u7ed3\u6784\u5316\u7528\u6237\u8c03\u7814\u3001\u5317\u6781\u661f\u6307\u6807\u8bbe\u8ba1\u4e0e\u8de8\u90e8\u95e8\u534f\u540c\u6a21\u677f\uff0c\u590d\u7528\u9ad8\u901f\u589e\u957f\u56e2\u961f\u7684\u65b9\u6cd5\u8bba\u3002",
          "level": "\u8fdb\u9636",
          "duration": "6 \u5468",
          "format": "\u5c0f\u73ed\u76f4\u64ad",
          "badgeLabel": "\u5168\u65b0\u4e0a\u7ebf",
          "badgeTone": "primary",
          "tags": [
            "\u7528\u6237\u6d1e\u5bdf",
            "\u8def\u7ebf\u56fe",
            "\u6570\u636e\u5206\u6790"
          ],
          "instructors": [
            "Luis Hartono"
          ],
          "rating": 4.7,
          "enrolledCount": 860,
          "lessonCount": 28,
          "sprints": 3,
          "progressSeed": 10,
          "outcomes": [
            "\u6301\u7eed\u63a8\u8fdb\u5ba2\u6237\u8bbf\u8c08\u4e0e\u9a8c\u8bc1",
            "\u6784\u5efa\u8def\u7ebf\u56fe\u4f18\u5148\u7ea7\u6a21\u578b",
            "\u642d\u5efa\u4ea7\u54c1\u5faa\u73af\u7684 KPI \u4eea\u8868\u76d8"
          ],
          "syllabus": [
            "\u5f00\u8425: \u53ef\u89c4\u6a21\u5316\u7684\u8c03\u7814\u6846\u67b6",
            "\u51b2\u523a 1: \u5ba2\u6237\u65c5\u7a0b\u5730\u56fe\u5de5\u4f5c\u574a",
            "\u51b2\u523a 2: \u4f18\u5148\u7ea7\u51b3\u7b56\u5927\u5e08\u8bfe",
            "\u51b2\u523a 3: \u4e0a\u7ebf\u540e\u6570\u636e\u95ed\u73af"
          ],
          "nextMilestone": "\u57fa\u7840\u51b2\u523a\u5c06\u4e8e\u5468\u4e00\u5f00\u542f"
        },
        {
          "id": "leader-lab",
          "title": "\u65b0\u4efb\u7ecf\u7406\u9886\u5bfc\u529b\u5b9e\u9a8c\u5ba4",
          "subtitle": "\u6df7\u5408\u529e\u516c\u65f6\u4ee3\u7684\u7ba1\u7406\u5fc5\u4fee\u8bfe",
          "category": "leadership",
          "description": "\u901a\u8fc7\u4e92\u52a8\u60c5\u666f\u6a21\u62df\uff0c\u7ec3\u4e60\u53cd\u9988\u3001\u8f85\u5bfc\u4e0e\u51b3\u7b56\uff0c\u5e2e\u52a9\u9996\u6b21\u5e26\u56e2\u961f\u7684\u7ecf\u7406\u4eba\u5feb\u901f\u6210\u957f\u3002",
          "level": "\u5165\u95e8",
          "duration": "4 \u5468",
          "format": "\u76f4\u64ad\u5de5\u4f5c\u574a",
          "badgeLabel": "\u56e2\u961f\u63a8\u8350",
          "badgeTone": "success",
          "tags": [
            "\u8f85\u5bfc\u6280\u5de7",
            "\u53cd\u9988\u5bf9\u8bdd",
            "\u56e2\u961f\u4eea\u5f0f"
          ],
          "instructors": [
            "Grace Miller"
          ],
          "rating": 4.9,
          "enrolledCount": 1720,
          "lessonCount": 16,
          "sprints": 4,
          "progressSeed": 60,
          "outcomes": [
            "\u9ad8\u6548\u5f00\u5c55\u4e00\u5bf9\u4e00\u6c9f\u901a",
            "\u7ed9\u51fa\u5efa\u8bbe\u6027\u53cd\u9988\u5e76\u8ddf\u8fdb",
            "\u6253\u9020\u9002\u5408\u6df7\u5408\u56e2\u961f\u7684\u8282\u594f\u4eea\u5f0f"
          ],
          "syllabus": [
            "\u7b2c 1 \u5468: \u5efa\u7acb\u4fe1\u4efb\u7684\u57fa\u7840\u52a8\u4f5c",
            "\u7b2c 2 \u5468: \u6559\u7ec3\u5f0f\u5bf9\u8bdd\u5b9e\u6218",
            "\u7b2c 3 \u5468: \u538b\u529b\u4e0b\u7684\u51b3\u7b56\u6f14\u7ec3",
            "\u7b2c 4 \u5468: \u5305\u5bb9\u6027\u56e2\u961f\u4eea\u5f0f\u8bbe\u8ba1"
          ],
          "nextMilestone": "\u660e\u65e5\u8fdb\u884c\u540c\u4f34\u8f85\u5bfc\u5708"
        },
        {
          "id": "zero-trust",
          "title": "\u96f6\u4fe1\u4efb\u5b89\u5168\u57fa\u77f3",
          "subtitle": "\u6253\u9020\u5b89\u5168\u67b6\u6784\u4e0e\u4e8b\u4ef6\u6f14\u7ec3\u624b\u518c",
          "category": "cyber",
          "description": "\u68b3\u7406\u96f6\u4fe1\u4efb\u539f\u5219\uff0c\u91cf\u5316\u4e91\u5b89\u5168\u6001\u52bf\uff0c\u5e76\u901a\u8fc7\u60c5\u666f\u6f14\u7ec3\u63d0\u5347\u4e8b\u4ef6\u54cd\u5e94\u80fd\u529b\u3002",
          "level": "\u9ad8\u7ea7",
          "duration": "5 \u5468",
          "format": "\u81ea\u5b66 + \u76f4\u64ad\u6f14\u7ec3",
          "badgeLabel": "\u542b\u5b98\u65b9\u8bc1\u4e66",
          "badgeTone": "primary",
          "tags": [
            "\u96f6\u4fe1\u4efb",
            "DevSecOps",
            "\u4e8b\u4ef6\u54cd\u5e94"
          ],
          "instructors": [
            "Sean Patel"
          ],
          "rating": 4.8,
          "enrolledCount": 540,
          "lessonCount": 24,
          "sprints": 5,
          "progressSeed": 0,
          "outcomes": [
            "\u4f7f\u7528\u96f6\u4fe1\u4efb\u8bc4\u5206\u5361\u8bc4\u4f30\u6210\u719f\u5ea6",
            "\u90e8\u7f72\u6301\u7eed\u9a8c\u8bc1\u7684\u8bbf\u95ee\u63a7\u5236",
            "\u4e3b\u5bfc\u8de8\u90e8\u95e8\u7684\u4e8b\u4ef6\u6f14\u7ec3"
          ],
          "syllabus": [
            "\u6a21\u5757 1: \u4ee5\u8eab\u4efd\u4e3a\u4e2d\u5fc3\u7684\u67b6\u6784\u8bbe\u8ba1",
            "\u6a21\u5757 2: \u5fae\u5206\u6bb5\u5b9e\u6218",
            "\u6a21\u5757 3: \u53ef\u89c2\u6d4b\u6027\u6df1\u5ea6\u5256\u6790",
            "\u6a21\u5757 4: \u4e8b\u4ef6\u6f14\u7ec3\u5de5\u5177\u5305"
          ],
          "nextMilestone": "\u76f4\u64ad\u6f14\u7ec3\u62a5\u540d\u5df2\u5f00\u542f"
        },
        {
          "id": "ux-story",
          "title": "UX \u53d9\u4e8b\u5de5\u4f5c\u574a",
          "subtitle": "\u6253\u9020\u6709\u8bf4\u670d\u529b\u7684\u8bbe\u8ba1\u6545\u4e8b\u4e0e\u539f\u578b",
          "category": "design",
          "description": "\u6784\u5efa\u5177\u6709\u5f71\u54cd\u529b\u7684\u8bbe\u8ba1\u53d9\u4e8b\uff0c\u5e76\u501f\u52a9\u5feb\u901f\u7528\u6237\u6d4b\u8bd5\u9a8c\u8bc1\u539f\u578b\uff0c\u5f97\u5230\u4e1a\u52a1\u65b9\u8ba4\u53ef\u3002",
          "level": "\u8fdb\u9636",
          "duration": "3 \u5468",
          "format": "\u76f4\u64ad\u5de5\u4f5c\u5ba4",
          "badgeLabel": "\u7b49\u4f4d\u5feb\u901f\u586b\u6ee1",
          "badgeTone": "accent",
          "tags": [
            "\u4eba\u7269\u753b\u50cf",
            "\u539f\u578b\u8bbe\u8ba1",
            "\u53d9\u4e8b\u8bbe\u8ba1"
          ],
          "instructors": [
            "Leah Watkins"
          ],
          "rating": 4.6,
          "enrolledCount": 420,
          "lessonCount": 18,
          "sprints": 3,
          "progressSeed": 0,
          "outcomes": [
            "\u8f93\u51fa\u8ba9\u9ad8\u5c42\u4e70\u5355\u7684\u8bbe\u8ba1\u6545\u4e8b",
            "\u5f00\u5c55\u6709\u4e3b\u6301\u7684\u53ef\u7528\u6027\u6d4b\u8bd5",
            "\u5c06\u8bbe\u8ba1\u51b3\u7b56\u4e0e\u4e1a\u52a1\u6307\u6807\u6302\u94a9"
          ],
          "syllabus": [
            "\u7b2c 1 \u6b21\u5de5\u4f5c\u5ba4: \u53d9\u4e8b\u6846\u67b6\u642d\u5efa",
            "\u7b2c 2 \u6b21\u5de5\u4f5c\u5ba4: \u5feb\u901f\u539f\u578b\u51b2\u523a",
            "\u7b2c 3 \u6b21\u5de5\u4f5c\u5ba4: \u9ad8\u5c42\u8bc4\u5ba1\u6f14\u7ec3"
          ],
          "nextMilestone": "11 \u6708 6 \u65e5\u5f00\u542f\u9996\u573a\u5de5\u4f5c\u5ba4"
        },
        {
          "id": "analytics-ops",
          "title": "\u5206\u6790\u8fd0\u8425\u5b9e\u6218\u8425",
          "subtitle": "\u73b0\u4ee3\u6570\u636e\u6808\u81ea\u52a8\u5316",
          "category": "data-science",
          "description": "\u5229\u7528 dbt \u4e0e\u53cd\u5411 ETL\uff0c\u81ea\u52a8\u5316\u6570\u636e\u8d28\u91cf\u3001\u6d4b\u8bd5\u4e0e\u4e1a\u52a1\u62a5\u544a\u4ea4\u4ed8\u3002",
          "level": "\u8fdb\u9636",
          "duration": "5 \u5468",
          "format": "\u6df7\u5408\u5f0f",
          "badgeLabel": "\u8bc1\u4e66\u8bfe\u7a0b",
          "badgeTone": "success",
          "tags": [
            "dbt",
            "\u53cd\u5411 ETL",
            "\u6570\u636e\u8d28\u91cf"
          ],
          "instructors": [
            "Amelia Chen"
          ],
          "rating": 4.8,
          "enrolledCount": 960,
          "lessonCount": 25,
          "sprints": 4,
          "progressSeed": 20,
          "outcomes": [
            "\u642d\u5efa\u7aef\u5230\u7aef\u7684\u6570\u636e\u8fd0\u8425\u6d41\u7a0b",
            "\u81ea\u52a8\u5316\u6570\u636e\u6d4b\u8bd5\u4e0e\u9884\u8b66",
            "\u7528\u542f\u7528\u624b\u518c\u5b9e\u73b0\u4e1a\u52a1\u4ef7\u503c\u843d\u5730"
          ],
          "syllabus": [
            "\u7b2c 1 \u5468: \u6570\u4ed3\u67b6\u6784\u56de\u987e",
            "\u7b2c 2 \u5468: dbt \u81ea\u52a8\u5316\u5b9e\u9a8c",
            "\u7b2c 3 \u5468: \u53cd\u5411 ETL \u573a\u666f",
            "\u7b2c 4 \u5468: \u4e1a\u52a1\u4ea4\u4ed8\u673a\u5236"
          ],
          "nextMilestone": "\u81ea\u52a8\u5316\u5b9e\u9a8c\u8bfe\u4ef6\u5df2\u53d1\u5e03"
        }
      ],
      "schedule": [
        {
          "id": "sched-1",
          "title": "\u76f4\u64ad\u5b9e\u9a8c: \u90e8\u7f72\u673a\u5668\u5b66\u4e60\u6d41\u6c34\u7ebf",
          "date": "11 \u6708 5 \u65e5 \u5468\u4e8c",
          "time": "19:30 CST",
          "type": "\u76f4\u64ad\u5b9e\u8bad",
          "facilitator": "Amelia Chen",
          "duration": "75 \u5206\u949f",
          "blurb": "\u52a8\u624b\u642d\u5efa\u6a21\u578b CI/CD \u6d41\u7a0b\uff0c\u89e3\u51b3\u4e0a\u7ebf\u75db\u70b9\u3002"
        },
        {
          "id": "sched-2",
          "title": "\u4ea7\u54c1\u53d1\u73b0\u8bca\u6240",
          "date": "11 \u6708 7 \u65e5 \u5468\u56db",
          "time": "12:00 CST",
          "type": "\u5bfc\u5e08\u7b54\u7591",
          "facilitator": "Luis Hartono",
          "duration": "45 \u5206\u949f",
          "blurb": "\u73b0\u573a\u70b9\u8bc4\u8bbf\u8c08\u811a\u672c\u4e0e\u6d1e\u5bdf\u68b3\u7406\u65b9\u6cd5\u3002"
        },
        {
          "id": "sched-3",
          "title": "\u7ecf\u7406\u8f85\u5bfc\u5708",
          "date": "11 \u6708 8 \u65e5 \u5468\u4e94",
          "time": "09:00 CST",
          "type": "\u540c\u4f34\u8bba\u575b",
          "facilitator": "Grace Miller",
          "duration": "60 \u5206\u949f",
          "blurb": "\u89d2\u8272\u626e\u6f14\u5b9e\u65f6\u53cd\u9988\u60c5\u666f\uff0c\u4e0e\u5bfc\u5e08\u5171\u540c\u590d\u76d8\u3002"
        }
      ],
      "testimonials": [
        {
          "id": "t-1",
          "quote": "Skillwave \u4e3a\u6211\u4eec\u63d0\u4f9b\u4e86\u4e00\u7ad9\u5f0f\u5b66\u9662\uff0c\u5b8c\u8bfe\u7387\u4ece 48% \u63d0\u5347\u5230 87%\uff0c\u56e0\u4e3a\u76f4\u64ad\u8f85\u5bfc\u4e0e\u5fae\u8bfe\u90fd\u96c6\u4e2d\u5728\u540c\u4e00\u4e2a\u5165\u53e3\u3002",
          "name": "Liya Zhang",
          "title": "\u5b66\u4e60\u53d1\u5c55\u7ecf\u7406 - Polaris Bank"
        },
        {
          "id": "t-2",
          "quote": "\u770b\u677f\u8ba9\u7ba1\u7406\u5c42\u968f\u65f6\u638c\u63e1\u6bcf\u671f\u73ed\u7ea7\u7684\u8fdb\u5ea6\uff0c\u53d1\u73b0\u6389\u961f\u56e2\u961f\u65f6\u53ef\u4ee5\u53ca\u65f6\u5e72\u9884\u3002",
          "name": "Trevor Mills",
          "title": "\u4eba\u529b\u526f\u603b\u88c1 - Nova Robotics"
        },
        {
          "id": "t-3",
          "quote": "\u4ece\u5165\u804c\u57f9\u8bad\u5230\u5408\u89c4\u5b66\u4e60\uff0c\u6211\u4eec\u5728\u4e00\u5468\u5185\u4e0a\u7ebf\u65b0\u7684\u5b66\u4e60\u8def\u5f84\uff0c\u6a21\u677f\u3001\u7d20\u6750\u4e0e\u6570\u636e\u5206\u6790\u90fd\u5f00\u7bb1\u5373\u7528\u3002",
          "name": "Chen Wei",
          "title": "\u57f9\u8bad\u8d1f\u8d23\u4eba - SkyLink Logistics"
        }
      ],
      "partners": [
        "Aster Labs",
        "Nova Robotics",
        "Polaris Bank",
        "SkyLink Logistics",
        "Brightline Retail"
      ],
      "instructors": [
        {
          "id": "inst-1",
          "name": "Amelia Chen",
          "title": "Atlas AI \u9996\u5e2d\u6570\u636e\u79d1\u5b66\u5bb6",
          "focus": "\u673a\u5668\u5b66\u4e60\u7cfb\u7edf\u4e0e MLOps \u89c4\u6a21\u5316\u5b9e\u8df5",
          "highlights": [
            "\u5728 3 \u4e2a\u5730\u533a\u642d\u5efa\u5206\u6790\u5b66\u9662",
            "Women in Data \u5bfc\u5e08"
          ],
          "sessions": "\u6bcf\u5468\u4e8c\u4e3b\u6301\u673a\u5668\u5b66\u4e60\u5b9e\u9a8c"
        },
        {
          "id": "inst-2",
          "name": "Luis Hartono",
          "title": "GrowthGuild \u4ea7\u54c1\u6559\u7ec3\u5408\u4f19\u4eba",
          "focus": "\u4ea7\u54c1\u53d1\u73b0\u3001\u5546\u4e1a\u5316\u4e0e\u6570\u636e\u5316\u53d9\u4e8b",
          "highlights": [
            "\u524d Tidewave \u4ea7\u54c1\u603b\u76d1",
            "\u300aOutcome Roadmaps\u300b\u4f5c\u8005"
          ],
          "sessions": "\u6bcf\u5468\u4e3e\u529e\u53d1\u73b0\u8bca\u6240\u4e0e AMA"
        },
        {
          "id": "inst-3",
          "name": "Grace Miller",
          "title": "PeopleCraft \u9886\u5bfc\u529b\u987e\u95ee",
          "focus": "\u6df7\u5408\u56e2\u961f\u7ba1\u7406\u3001\u6559\u7ec3\u6a21\u578b\u4e0e\u5305\u5bb9\u6027\u5f15\u5bfc",
          "highlights": [
            "ICF \u8ba4\u8bc1\u6559\u7ec3",
            "\u4e3a 6000 \u540d\u7ecf\u7406\u642d\u5efa\u57f9\u8bad\u4f53\u7cfb"
          ],
          "sessions": "\u6bcf\u5468\u4e94\u76f4\u64ad\u60c5\u666f\u6f14\u7ec3"
        }
      ],
      "contact": {
        "email": "hello@skillwave.com",
        "phone": "+86-10-1234-5678"
      },
      "footer": {
        "note": "Skillwave \u5b66\u4e60\u5b66\u9662 \u00a9 {{year}} - \u7531\u6df7\u5408\u5f0f\u5b66\u4e60\u4e13\u5bb6\u63d0\u4f9b\u652f\u6301\u3002"
      }
    }
  };

  let data = locales.en;

  const state = {
    selectedCategory: "all",
    searchQuery: "",
    enrolledCourseIds: new Set(),
    progressByCourse: {},
    locale: "en"
  };

  const dom = {};
  let searchDebounce;
  let toastTimer;
  let eventsBound = false;

  function supportsLocalStorage() {
    try {
      const testKey = "__skillwave_test__";
      window.localStorage.setItem(testKey, "1");
      window.localStorage.removeItem(testKey);
      return true;
    } catch (err) {
      return false;
    }
  }

  function loadState() {
    if (!supportsLocalStorage()) {
      data = locales[state.locale] || locales.en;
      return;
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      data = locales[state.locale] || locales.en;
      return;
    }
    try {
      const parsed = JSON.parse(raw);
      state.selectedCategory = parsed.selectedCategory || "all";
      state.searchQuery = parsed.searchQuery || "";
      state.enrolledCourseIds = new Set(parsed.enrolledCourseIds || []);
      state.progressByCourse = parsed.progressByCourse || {};
      if (parsed.locale && locales[parsed.locale]) {
        state.locale = parsed.locale;
      }
    } catch (error) {
      console.warn("Failed to restore saved state", error);
    }
    data = locales[state.locale] || locales.en;
  }

  function saveState() {
    if (!supportsLocalStorage()) {
      return;
    }
    const payload = {
      selectedCategory: state.selectedCategory,
      searchQuery: state.searchQuery,
      enrolledCourseIds: Array.from(state.enrolledCourseIds),
      progressByCourse: state.progressByCourse,
      locale: state.locale
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (error) {
      console.warn("Unable to persist state", error);
    }
  }

  function setLocale(locale) {
    if (!locales[locale] || state.locale == locale) {
      return;
    }
    state.locale = locale;
    data = locales[state.locale] || locales.en;
    renderAppShell();
    cacheDom();
    bindEvents();
    updateChipStates();
    renderCourseList();
    renderDashboard();
    renderSchedule();
    renderTestimonials();
    renderInstructors();
    saveState();
  }

  function renderAppShell() {
    data = locales[state.locale] || locales.en;
    const navMarkup = data.nav
      .map((item) => {
        const classAttr = item.className ? ` class="${item.className}"` : "";
        return `<a href="${item.target}"${classAttr}>${escapeHtml(item.label)}</a>`;
      })
      .join("");

    const localeMarkup = data.localeToggle
      .map((opt) => {
        const active = state.locale === opt.code ? " locale-toggle__btn--active" : "";
        return `<button class="locale-toggle__btn${active}" data-action="set-locale" data-locale="${opt.code}">${escapeHtml(opt.label)}</button>`;
      })
      .join("");

    const statsMarkup = data.stats
      .map((item) => `<div class="stat-card"><h3>${escapeHtml(item.value)}</h3><span>${escapeHtml(item.label)}</span></div>`)
      .join("");

    const bulletMarkup = data.hero.bullets
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join("");

    const heroCardPoints = data.hero.card.points
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join("");

    const partnerMarkup = data.partners
      .map((partner) => `<span class="partner-chip">${escapeHtml(partner)}</span>`)
      .join("");

    const chips = ["all", ...data.categories.map((item) => item.id)]
      .map((categoryId) => {
        const category = data.categories.find((item) => item.id === categoryId);
        const label = category ? category.title : data.ui.categoriesAll;
        return `<button class="filter-chip" data-category="${categoryId}">${escapeHtml(label)}</button>`;
      })
      .join("");

    const markup = `
      <header class="header" id="top">
        <div class="header__inner">
          <div class="brand">
            <span class="brand__logo">SW</span>
            ${escapeHtml(data.brandName)}
          </div>
          <div class="nav-group">
            <nav class="nav">${navMarkup}</nav>
            <div class="locale-toggle" role="group" aria-label="${escapeHtml(data.localeToggleLabel)}">
              ${localeMarkup}
            </div>
          </div>
        </div>
      </header>
      <main class="page">
        <section id="home">
          <div class="hero">
            <div>
              <span class="hero__tag">${escapeHtml(data.hero.tag)}</span>
              <h1 class="hero__title">${escapeHtml(data.hero.title)}</h1>
              <p class="hero__desc">${escapeHtml(data.hero.subtitle)}</p>
              <ul class="hero__bullets">${bulletMarkup}</ul>
              <div class="hero__actions">
                <button class="btn btn--primary" data-action="scroll-to" data-target="${data.hero.actions.primaryTarget}">${escapeHtml(data.hero.actions.primaryLabel)}</button>
                <button class="btn btn--ghost" data-action="scroll-to" data-target="${data.hero.actions.secondaryTarget}">${escapeHtml(data.hero.actions.secondaryLabel)}</button>
              </div>
              <div class="stats">${statsMarkup}</div>
            </div>
            <div class="hero__visual">
              <article class="hero-card">
                <header>
                  <h3>${escapeHtml(data.hero.card.title)}</h3>
                  <p>${escapeHtml(data.hero.card.meta)}</p>
                </header>
                <ul>${heroCardPoints}</ul>
                <button class="btn btn--primary" data-action="scroll-to" data-target="${data.hero.card.ctaTarget}">${escapeHtml(data.hero.card.ctaLabel)}</button>
              </article>
            </div>
          </div>
        </section>
        <section id="courses" class="section--surface">
          <div class="section__title">
            <div>
              <h2>${escapeHtml(data.sections.courses.title)}</h2>
              <p class="section__subtitle">${escapeHtml(data.sections.courses.subtitle)}</p>
            </div>
            <div id="course-count" class="course-count"></div>
          </div>
          <div class="filter-bar">
            <div class="filter-chips">${chips}</div>
            <div class="search-input">
              <svg viewBox="0 0 24 24"><path fill="currentColor" d="M10.5 3a7.5 7.5 0 0 1 5.918 12.195l4.193 4.194-1.414 1.414-4.194-4.193A7.5 7.5 0 1 1 10.5 3zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11z"/></svg>
              <input id="course-search" type="search" placeholder="${escapeHtml(data.ui.searchPlaceholder)}" value="${escapeHtml(state.searchQuery)}" />
            </div>
          </div>
          <div class="course-grid" id="course-grid"></div>
        </section>
        <section id="dashboard">
          <div class="section__title">
            <div>
              <h2>${escapeHtml(data.sections.dashboard.title)}</h2>
              <p class="section__subtitle">${escapeHtml(data.sections.dashboard.subtitle)}</p>
            </div>
          </div>
          <div class="dashboard-cards" id="dashboard-cards"></div>
        </section>
        <section id="schedule" class="section--surface">
          <div class="section__title">
            <div>
              <h2>${escapeHtml(data.sections.schedule.title)}</h2>
              <p class="section__subtitle">${escapeHtml(data.sections.schedule.subtitle)}</p>
            </div>
          </div>
          <div class="schedule-list" id="schedule-list"></div>
        </section>
        <section id="instructors">
          <div class="section__title">
            <div>
              <h2>${escapeHtml(data.sections.instructors.title)}</h2>
              <p class="section__subtitle">${escapeHtml(data.sections.instructors.subtitle)}</p>
            </div>
          </div>
          <div class="instructor-grid" id="instructor-list"></div>
        </section>
        <section id="success" class="section--surface">
          <div class="section__title">
            <div>
              <h2>${escapeHtml(data.sections.success.title)}</h2>
              <p class="section__subtitle">${escapeHtml(data.sections.success.subtitle)}</p>
            </div>
          </div>
          <div class="testimonials" id="testimonial-list"></div>
          <div class="partners">${partnerMarkup}</div>
        </section>
        <section id="cta">
          <div class="section--surface">
            <div class="cta">
              <h2>${escapeHtml(data.sections.cta.title)}</h2>
              <p>${escapeHtml(data.sections.cta.subtitle)}</p>
              <div class="hero__actions">
                <a class="btn btn--primary" href="mailto:${data.contact.email}">${escapeHtml(data.contact.email)}</a>
                <a class="btn btn--ghost" href="tel:${data.contact.phone.replace(/[^0-9+]/g, "")}">${escapeHtml(data.contact.phone)}</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer class="footer">
        <p>${escapeHtml(formatString(data.footer.note, { year: String(new Date().getFullYear()) }))}</p>
        <p><a href="mailto:${data.contact.email}">${escapeHtml(data.ui.footerContact)}</a> - <a href="#top" data-action="scroll-to" data-target="#top">${escapeHtml(data.ui.footerBackToTop)}</a></p>
      </footer>
      <div class="modal" id="course-modal" role="dialog" aria-modal="true" aria-labelledby="course-modal-title">
        <div class="modal__container">
          <button class="modal__close" data-action="close-modal" aria-label="Close">
            <span aria-hidden="true">x</span>
          </button>
          <div id="course-modal-body"></div>
        </div>
      </div>
      <div class="toast" id="toast" role="status" aria-live="polite"></div>
    `;

    const appShell = document.getElementById("app");
    if (appShell) {
      appShell.innerHTML = markup;
      appShell.classList.add("hydrated");
    }
  }

  function cacheDom() {
    dom.courseGrid = document.getElementById("course-grid");
    dom.courseCount = document.getElementById("course-count");
    dom.searchInput = document.getElementById("course-search");
    dom.modal = document.getElementById("course-modal");
    dom.modalBody = document.getElementById("course-modal-body");
    dom.toast = document.getElementById("toast");
    dom.dashboard = document.getElementById("dashboard-cards");
    dom.schedule = document.getElementById("schedule-list");
    dom.testimonials = document.getElementById("testimonial-list");
    dom.instructors = document.getElementById("instructor-list");
  }

  function bindEvents() {
    if (!eventsBound) {
      document.addEventListener("click", handleDocumentClick);
      window.addEventListener("keydown", handleKeydown);
      eventsBound = true;
    }
    if (dom.searchInput) {
      dom.searchInput.addEventListener("input", handleSearchInput);
    }
  }

  function handleDocumentClick(event) {
    const target = event.target;
    const categoryEl = target.closest("[data-category]");
    if (categoryEl) {
      const categoryId = categoryEl.getAttribute("data-category");
      if (categoryId) {
        setCategory(categoryId);
      }
    }

    const actionEl = target.closest("[data-action]");
    if (!actionEl) {
      if (dom.modal && dom.modal.classList.contains("is-visible") && target === dom.modal) {
        closeModal();
      }
      return;
    }

    const action = actionEl.getAttribute("data-action");
    const courseId = actionEl.getAttribute("data-course");
    const targetSelector = actionEl.getAttribute("data-target");
    const localeCode = actionEl.getAttribute("data-locale");

    switch (action) {
      case "toggle-enroll":
        if (courseId) {
          toggleEnrollment(courseId);
        }
        break;
      case "view-course":
        if (courseId) {
          openModal(courseId);
        }
        break;
      case "close-modal":
        closeModal();
        break;
      case "advance-progress":
        if (courseId) {
          advanceProgress(courseId);
        }
        break;
      case "scroll-to":
        if (targetSelector) {
          scrollToSection(targetSelector);
        }
        break;
      case "set-locale":
        if (localeCode) {
          setLocale(localeCode);
        }
        break;
      default:
        break;
    }
  }

  function handleKeydown(event) {
    if (event.key === "Escape" && dom.modal && dom.modal.classList.contains("is-visible")) {
      closeModal();
    }
  }

  function handleSearchInput(event) {
    const value = event.target.value || "";
    state.searchQuery = value.trim().toLowerCase();
    if (searchDebounce) {
      clearTimeout(searchDebounce);
    }
    searchDebounce = setTimeout(() => {
      renderCourseList();
      saveState();
    }, 160);
  }

  function setCategory(categoryId) {
    state.selectedCategory = categoryId;
    updateChipStates();
    renderCourseList();
    saveState();
  }

  function updateChipStates() {
    const chipNodes = document.querySelectorAll("[data-category]");
    chipNodes.forEach((chip) => {
      const id = chip.getAttribute("data-category");
      chip.classList.toggle("is-active", id === state.selectedCategory);
    });
  }

  function getFilteredCourses() {
    return data.courses.filter((course) => {
      const matchesCategory = state.selectedCategory === "all" || course.category === state.selectedCategory;
      if (!matchesCategory) {
        return false;
      }
      if (!state.searchQuery) {
        return true;
      }
      const haystack = [
        course.title,
        course.subtitle,
        course.description,
        course.level,
        course.format,
        course.instructors.join(" "),
        course.tags.join(" "),
        course.nextMilestone || ""
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(state.searchQuery);
    });
  }

  function renderCourseList() {
    if (!dom.courseGrid || !dom.courseCount) {
      return;
    }
    const filtered = getFilteredCourses();
    const countLabel = filtered.length === 1 ? data.ui.courseCount.single : data.ui.courseCount.plural;
    dom.courseCount.textContent = formatString(countLabel, { count: String(filtered.length) });
    if (!filtered.length) {
      dom.courseGrid.innerHTML = `<p>${escapeHtml(data.ui.noCourses)}</p>`;
      return;
    }
    dom.courseGrid.innerHTML = filtered.map(renderCourseCard).join("");
  }

  function renderCourseCard(course) {
    const enrolled = state.enrolledCourseIds.has(course.id);
    const progress = state.progressByCourse[course.id] ?? course.progressSeed ?? 0;
    const badgeTone = course.badgeTone === "accent" ? "badge--accent" : course.badgeTone === "success" ? "badge--success" : "";
    const badgeMarkup = course.badgeLabel ? `<span class="badge ${badgeTone}">${escapeHtml(course.badgeLabel)}</span>` : "";
    const tagMarkup = course.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");
    const outcomesMarkup = course.outcomes
      .slice(0, 2)
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    const metaLabels = data.ui.metaLabels;
    const progressMarkup = enrolled
      ? `
        <div>
          <div class="progress-bar"><div class="progress-bar__fill" style="width: ${formatPercent(progress)}"></div></div>
          <small class="course-progress-meta">${escapeHtml(formatString(data.ui.progressMeta, { progress: String(progress), lessons: String(course.lessonCount) }))}</small>
        </div>
      `
      : "";

    const enrollLabel = enrolled ? data.ui.cardButtons.continue : data.ui.cardButtons.enroll;
    const learnerCount = formatNumber(course.enrolledCount);

    return `
      <article class="course-card" data-course="${course.id}">
        <div class="course-card__header">
          ${badgeMarkup}
          <span class="course-meta__stat">${escapeHtml(formatString(data.ui.courseMetaStat, { rating: course.rating.toFixed(1), learners: learnerCount }))}</span>
        </div>
        <h3 class="course-card__title">${escapeHtml(course.title)}</h3>
        <p class="course-card__subtitle">${escapeHtml(course.subtitle)}</p>
        <p>${escapeHtml(course.description)}</p>
        <div class="course-meta">
          <span>${escapeHtml(metaLabels.duration)}: ${escapeHtml(course.duration)}</span>
          <span>${escapeHtml(metaLabels.format)}: ${escapeHtml(course.format)}</span>
          <span>${escapeHtml(metaLabels.level)}: ${escapeHtml(course.level)}</span>
        </div>
        <div class="tag-list">${tagMarkup}</div>
        <ul class="course-outcomes">${outcomesMarkup}</ul>
        ${progressMarkup}
        <div class="card-actions">
          <button class="btn btn--secondary" data-action="view-course" data-course="${course.id}">${escapeHtml(data.ui.cardButtons.viewDetails)}</button>
          <button class="btn btn--primary" data-action="toggle-enroll" data-course="${course.id}">${escapeHtml(enrollLabel)}</button>
        </div>
      </article>
    `;
  }

  function toggleEnrollment(courseId) {
    if (state.enrolledCourseIds.has(courseId)) {
      showToast(data.ui.toastWelcomeBack);
    } else {
      state.enrolledCourseIds.add(courseId);
      if (state.progressByCourse[courseId] == null) {
        const course = data.courses.find((item) => item.id === courseId);
        state.progressByCourse[courseId] = course ? course.progressSeed : 0;
      }
      showToast(data.ui.toastEnrolled);
    }
    renderCourseList();
    renderDashboard();
    saveState();
  }

  function advanceProgress(courseId) {
    const current = state.progressByCourse[courseId] ?? 0;
    const updated = Math.min(100, current + 10);
    state.progressByCourse[courseId] = updated;
    showToast(data.ui.toastProgress);
    renderCourseList();
    renderDashboard();
    saveState();
  }

  function renderDashboard() {
    if (!dom.dashboard) {
      return;
    }
    if (!state.enrolledCourseIds.size) {
      dom.dashboard.innerHTML = `
        <article class="dashboard-card dashboard-card--empty">
          <div>
            <h3>${escapeHtml(data.ui.dashboardEmptyTitle)}</h3>
            <p>${escapeHtml(data.ui.dashboardEmptyCopy)}</p>
          </div>
          <button data-action="scroll-to" data-target="#courses">${escapeHtml(data.ui.dashboardEmptyCta)}</button>
        </article>
      `;
      return;
    }
    const cards = Array.from(state.enrolledCourseIds)
      .map((courseId) => data.courses.find((course) => course.id === courseId))
      .filter(Boolean)
      .map((course) => {
        const progress = state.progressByCourse[course.id] ?? course.progressSeed ?? 0;
        const lessonsLabel = formatString(data.ui.dashboardLessonsLabel, { lessons: String(course.lessonCount) });
        return `
          <article class="dashboard-card">
            <div>
              <h3>${escapeHtml(course.title)}</h3>
              <p>${escapeHtml(course.nextMilestone)}</p>
            </div>
            <div class="progress-bar"><div class="progress-bar__fill" style="width: ${formatPercent(progress)}"></div></div>
            <div class="dashboard-card__meta">
              <span>${escapeHtml(formatString(data.ui.progressMeta, { progress: String(progress), lessons: String(course.lessonCount) }))}</span>
              <span>${escapeHtml(lessonsLabel)}</span>
            </div>
            <button data-action="advance-progress" data-course="${course.id}">${escapeHtml(data.ui.dashboardProgressLabel)}</button>
          </article>
        `;
      })
      .join("");
    dom.dashboard.innerHTML = cards;
  }

  function renderSchedule() {
    if (!dom.schedule) {
      return;
    }
    dom.schedule.innerHTML = data.schedule
      .map(
        (item) => `
          <article class="schedule-item">
            <div class="schedule-item__time">
              <strong>${escapeHtml(item.date)}</strong><br />${escapeHtml(item.time)}
            </div>
            <div class="schedule-item__info">
              <h4>${escapeHtml(item.title)}</h4>
              <p>${escapeHtml(item.blurb)}</p>
            </div>
            <div class="schedule-item__meta">
              <span>${escapeHtml(item.type)}</span><br />
              <span>${escapeHtml(formatString(data.ui.scheduleFacilitator, { name: item.facilitator }))}</span><br />
              <span>${escapeHtml(formatString(data.ui.scheduleDuration, { duration: item.duration }))}</span>
            </div>
            <button class="btn btn--secondary" data-action="scroll-to" data-target="#cta">${escapeHtml(data.ui.scheduleCta)}</button>
          </article>
        `
      )
      .join("");
  }

  function renderTestimonials() {
    if (!dom.testimonials) {
      return;
    }
    dom.testimonials.innerHTML = data.testimonials
      .map(
        (item) => `
          <article class="testimonial-card">
            <p class="testimonial-card__quote">"${escapeHtml(item.quote)}"</p>
            <p class="testimonial-card__author">${escapeHtml(item.name)} - ${escapeHtml(item.title)}</p>
          </article>
        `
      )
      .join("");
  }

  function renderInstructors() {
    if (!dom.instructors) {
      return;
    }
    dom.instructors.innerHTML = data.instructors
      .map(
        (instructor) => `
          <article class="instructor-card">
            <div class="instructor-card__header">
              <h3>${escapeHtml(instructor.name)}</h3>
              <span>${escapeHtml(instructor.title)}</span>
            </div>
            <p>${escapeHtml(instructor.focus)}</p>
            <ul class="instructor-card__list">
              ${instructor.highlights.map((highlight) => `<li>${escapeHtml(highlight)}</li>`).join("")}
            </ul>
            <p class="instructor-card__footer">${escapeHtml(instructor.sessions)}</p>
          </article>
        `
      )
      .join("");
  }

  function openModal(courseId) {
    const course = data.courses.find((item) => item.id === courseId);
    if (!course || !dom.modal || !dom.modalBody) {
      return;
    }
    dom.modalBody.innerHTML = renderModalContent(course);
    dom.modal.classList.add("is-visible");
  }

  function closeModal() {
    if (!dom.modal) {
      return;
    }
    dom.modal.classList.remove("is-visible");
  }

  function renderModalContent(course) {
    const outcomeMarkup = course.outcomes.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    const syllabusMarkup = course.syllabus.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    const instructorList = course.instructors.join(", ");
    const metaLabels = data.ui.metaLabels;
    return `
      <header>
        <h2 id="course-modal-title" class="modal__title">${escapeHtml(course.title)}</h2>
        <p>${escapeHtml(course.subtitle)}</p>
      </header>
      <div class="modal__meta">
        <span>${escapeHtml(metaLabels.duration)}: ${escapeHtml(course.duration)}</span>
        <span>${escapeHtml(metaLabels.format)}: ${escapeHtml(course.format)}</span>
        <span>${escapeHtml(metaLabels.level)}: ${escapeHtml(course.level)}</span>
        <span>${escapeHtml(instructorList)}</span>
      </div>
      <section>
        <h3>${escapeHtml(data.ui.modalOutcomesTitle)}</h3>
        <ul class="modal__list">${outcomeMarkup}</ul>
      </section>
      <section>
        <h3>${escapeHtml(data.ui.modalSyllabusTitle)}</h3>
        <ul class="modal__list">${syllabusMarkup}</ul>
      </section>
      <footer>
        <button class="btn btn--primary" data-action="toggle-enroll" data-course="${course.id}">${escapeHtml(data.ui.modalEnrollCta)}</button>
      </footer>
    `;
  }

  function showToast(message) {
    if (!dom.toast) {
      return;
    }
    dom.toast.textContent = message;
    dom.toast.classList.add("is-visible");
    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(() => {
      dom.toast.classList.remove("is-visible");
    }, 2600);
  }

  function scrollToSection(targetSelector) {
    const el = document.querySelector(targetSelector);
    if (!el) {
      return;
    }
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function formatPercent(value) {
    const safe = Math.max(0, Math.min(100, Number(value) || 0));
    return `${safe}%`;
  }

  function formatNumber(value) {
    const localeTag = state.locale === "zh" ? "zh-CN" : "en-US";
    try {
      return Number(value).toLocaleString(localeTag);
    } catch (error) {
      return String(value);
    }
  }

  function formatString(template, replacements) {
    if (!template) {
      return "";
    }
    return Object.keys(replacements || {}).reduce((acc, key) => {
      const value = replacements[key];
      const regex = new RegExp(`{{${key}}}`, "g");
      return acc.replace(regex, value);
    }, template);
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function init() {
    loadState();
    renderAppShell();
    cacheDom();
    bindEvents();
    updateChipStates();
    renderCourseList();
    renderDashboard();
    renderSchedule();
    renderTestimonials();
    renderInstructors();
  }

  return { init };
})();

document.addEventListener("DOMContentLoaded", () => {
  SkillwaveApp.init();
});

