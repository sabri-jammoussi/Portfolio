/* ==========================================================================
   Sabri Jammoussi — Portfolio 2026 — i18n.js
   English strings only: the French text lives in index.html.
   Each key matches a data-i18n (text) or data-i18n-attr (attribute) there.
   A missing key simply leaves the French text in place.
   ========================================================================== */
window.I18N_EN = {
  /* ---------- Head ---------- */
  "meta.title": "Sabri Jammoussi — Full-Stack Developer | Vue.js · ASP.NET Core · Flutter",
  "meta.description": "Portfolio of Sabri Jammoussi, full-stack developer based in Sfax, Tunisia. 2 years of experience with Vue.js 3, ASP.NET Core and Flutter — high-performance, secure and tested web & mobile applications.",

  /* ---------- Shared ---------- */
  "common.location": "Location",
  "common.city": "Sfax, Tunisia",
  "common.phone": "Phone",

  /* ---------- Navigation ---------- */
  "nav.label": "Main navigation",
  "nav.home": "Home",
  "nav.about": "About",
  "nav.skills": "Skills",
  "nav.experience": "Experience",
  "nav.projects": "Projects",
  "nav.education": "Education",
  "nav.language": "Language",
  "nav.theme": "Switch theme",
  "nav.open": "Open menu",
  "nav.mobile": "Mobile menu",
  "nav.close": "Close menu",
  "nav.cv": "Download CV",

  /* ---------- Hero ---------- */
  "hero.badge": "Available for new opportunities",
  "hero.title": `Hello, I'm<br><span class="gradient-text">Sabri Jammoussi</span>`,
  "hero.roles": "Full-Stack Developer|Vue.js & .NET Developer|Flutter Developer|Software Engineer",
  "hero.lede": "I design and deliver high-performance web and mobile applications — from API design and database modeling to reactive interfaces, E2E testing and mobile deployment. Focused on code quality, application security and measurable impact.",
  "hero.contact": "Contact me",
  "hero.projects": "View my projects",
  "hero.scrollLabel": "Scroll down",
  "hero.scroll": "Scroll",

  /* ---------- About ---------- */
  "about.title": `A developer focused on <span class="gradient-text">quality &amp; impact</span>`,
  "about.p1": "Full-stack developer with 2 years of experience, specializing in <strong>Vue.js&nbsp;3</strong> and <strong>ASP.NET Core</strong>. I work across the whole development cycle: RESTful API design with a CQRS architecture, SQL Server database modeling, reactive interfaces with PrimeVue, automated E2E testing and deployment of Flutter mobile applications.",
  "about.p2": "Currently at <strong>APBS Groupe</strong> in Sfax, I contribute to the HR platform xHR and its mobile application, while strengthening application security and the automation of data flows.",
  "about.profile": "Profile",
  "about.degree": "Degree",
  "about.degreeValue": "Engineering (in progress)",
  "stats.years": "Years of experience",
  "stats.modules": "Frontend modules",
  "stats.tests": "E2E tests written",
  "stats.endpoints": "API endpoints",

  /* ---------- Skills ---------- */
  "skills.title": `My <span class="gradient-text">tech stack</span>`,
  "skills.intro": "The technologies I use every day to deliver robust, maintainable products.",
  "skills.databases": "Databases",
  "skills.testing": "Testing &amp; Quality",
  "skills.security": "Security",
  "skills.tools": "Tools",
  "skills.methods": "Methods",
  "skills.codeReview": "Code review",
  "skills.authorization": "Authorization",
  "skills.encryption": "Encryption",
  "skills.tokens": "Token management",

  /* ---------- Experience ---------- */
  "exp.eyebrow": "Professional background",
  "exp.title": `My <span class="gradient-text">experience</span>`,
  "exp.apbs": "APBS Groupe · Sfax, Tunisia",
  "exp.idSoftware": "ID Software Solutions · Sfax, Tunisia",

  "exp.sage.date": "Aug 2024 — Present",
  "exp.sage.title": "Full-Stack Developer — Sage Integration",
  "exp.sage.sync": "<strong>Sage 100 Paie synchronization agent</strong>: .NET Windows service connected to the xHR API through SignalR — two-way synchronization of employees and company structure data, access to PDF payslips.",
  "exp.sage.clock": "<strong>Time clock agent</strong>: .NET Windows service compatible with <strong>ZKTeco</strong> and <strong>Hikvision</strong> terminals — collects clock-in records on the client's network, keeps them in a local SQLite queue if the connection drops, and sends them to xHR through SignalR.",
  "exp.sage.web": "<strong>xHR web platform</strong> (Vue 3 / PrimeVue, .NET 9): modules for time management, recruitment, training, employee evaluation, workforce planning, leave and administrative requests.",
  "exp.sage.mobile": "<strong>xHR mobile application</strong> (Flutter, iOS/Android): 15 modules — GPS clock-in, leave, approvals, payslips, real-time notifications — with QR code sign-in, biometrics and role-based access.",
  "exp.sage.bhub": "<strong>BHub</strong>: modules integrated with Sage 100, webhooks and automation of accounting and HR data flows; <strong>Cypress E2E</strong> testing framework set up from scratch (50+ tests).",
  "exp.sage.api": "RESTful API in <strong>ASP.NET Core 9 / EF Core / CQRS</strong> (100+ endpoints) and Metabase dashboards (5+ HR metrics).",
  "exp.sage.security": "Security hardening: authorization policies, CORS, encryption, token whitelist/blacklist.",
  "exp.sage.agile": "Facilitation of Agile/Scrum ceremonies and 100+ code reviews through GitHub pull requests.",

  "exp.advanced.date": "Jul 2026 — Aug 2026",
  "exp.advanced.title": "Intern — IIT Advanced Internship",
  "exp.advanced.scope": "Internship for academic credit on the xHR mobile application, completed as part of my Full-Stack Developer position.",
  "exp.advanced.stack": "Stack: Flutter 3, GetX, SignalR, SQLite.",

  "exp.intro.date": "Jun 2025 — Aug 2025",
  "exp.intro.title": "Intern — IIT Introductory Internship",
  "exp.intro.leave": "Leave balance management module for the xHR web platform: 3 accrual types (none, monthly, yearly) with integrity rules.",
  "exp.intro.excel": "Excel import/export with automated validation, reducing manual processing time.",
  "exp.intro.stack": "Stack: Vue.js + PrimeVue, ASP.NET, SQL Server, Swagger.",

  "exp.final.date": "Feb 2024 — May 2024",
  "exp.final.title": "Intern — Final-Year Project",
  "exp.final.app": "Full-stack application for managing software license contracts (500+ records).",
  "exp.final.backend": "<strong>.NET Core 8</strong> backend (REST), responsive frontend with Nuxt.js.",
  "exp.final.data": "SQL Server data modeling and EF Core migrations for smooth versioning.",

  "exp.pos.date": "Jun 2023 — Jul 2023",
  "exp.pos.title": "Intern — Sage Solutions",
  "exp.pos.app": "Development of <strong>Caisse_Admin</strong>, a POS application with Vue.js 3 and Vuetify 3 (4 CRUD modules).",
  "exp.pos.auth": "Complete authentication flow (sign-in/sign-up) and role-based access control.",

  "exp.csharp.date": "Jan 2022 — Feb 2022",
  "exp.csharp.title": "Intern — C# Development",
  "exp.csharp.training": "2-month training program in C# application development in an Agile environment.",
  "exp.csharp.app": "Development of a desktop application for managing a library.",

  /* ---------- Projects ---------- */
  "projects.eyebrow": "My work",
  "projects.title": `Selected <span class="gradient-text">projects</span>`,
  "projects.intro": "Business web applications designed and developed in a professional setting.",
  "projects.client": "Client project",
  "projects.xhr.alt": "xHR logo",
  "projects.xhr.title": "xHR — HR Platform",
  "projects.xhr.text": "HR web platform integrated with Sage 100 Paie: time management, recruitment, training, employee evaluation, workforce planning, leave and administrative requests.",
  "projects.bhub.alt": "BHub logo",
  "projects.bhub.title": "BHub Platform",
  "projects.bhub.text": "Modules connected to Sage 100: synchronization of accounting and HR data flows, webhooks between applications and more than 50 automated E2E tests.",
  "projects.sofipeche.alt": "Sofipeche logo",
  "projects.sofipeche.title": "Sofipeche — Production &amp; Finance",
  "projects.sofipeche.text": "Web application that replaces a seafood company's Excel workbook: production, storage, finance, dashboards, Excel export, approval workflow and role-based permissions. Trilingual (FR/EN/AR) and installable (PWA).",
  "projects.licenses.alt": "Illustration of the client license list",
  "projects.licenses.title": "License Management",
  "projects.licenses.text": "Web application for managing client licenses: ASP.NET Core 8 (back end), Vue.js/Nuxt (front end), Vuetify.",
  "projects.pos.alt": "Illustration of the cash register list and a touchscreen terminal",
  "projects.pos.text": "Application for managing touchscreen cash registers with Vue.js 3 and Vuetify 3 — 4 CRUD modules &amp; role-based access.",

  /* ---------- Education ---------- */
  "edu.eyebrow": "Education &amp; distinctions",
  "edu.title": `My <span class="gradient-text">academic background</span>`,
  "edu.iit.alt": "International Institute of Technology",
  "edu.iit.title": "Engineering Degree in Computer Science",
  "edu.iit.school": "International Institute of Technology (IIT), Sfax",
  "edu.iit.text": "Engineering program in progress — 2nd year completed.",
  "edu.iset.alt": "ISET Sfax logo",
  "edu.iset.title": "Bachelor's Degree in Information Technology",
  "edu.iset.school": "ISET Sfax — Information Systems Development",
  "edu.iset.grade": "High Honors · 18/20",
  "edu.bac.alt": "Tunisian baccalaureate diploma",
  "edu.bac.title": "Technical Baccalaureate",
  "edu.bac.school": "Abou Kacem Chebbi High School, Sfax Teniour",
  "edu.bac.text": "National diploma giving access to higher education.",
  "edu.hackathon.date": "May 2023",
  "edu.hackathon.title": "GreenLab Hackathon",
  "edu.hackathon.school": "ISET Sfax · MTC Club — 24h",
  "edu.hackathon.text": "Team innovation challenge: ideation and prototyping of a sustainable solution.",
  "edu.js.title": "JavaScript Certification",
  "edu.js.school": "MTC Workshop — ISET Sfax",
  "edu.js.text": "Certification earned at the end of a workshop dedicated to JavaScript.",

  /* ---------- Passions ---------- */
  "passions.eyebrow": "Outside of code",
  "passions.title": `My <span class="gradient-text">passions</span>`,
  "passions.camping.label": "Camping video",
  "passions.camping.text": "Reconnecting with nature, far from the daily bustle — the calm of the forest, starry nights and a spirit of adventure.",
  "passions.padel.label": "Padel video",
  "passions.padel.text": "Sport, strategy and good company — every point is a challenge of coordination, speed and precision between partners.",

  /* ---------- Contact ---------- */
  "contact.title": `Let's work <span class="gradient-text">together</span>`,
  "contact.intro": "An opportunity, a project, or simply want to talk? Write to me.",
  "form.name": "Name",
  "form.namePlaceholder": "Your name",
  "form.nameError": "Please enter your name.",
  "form.emailPlaceholder": "you@example.com",
  "form.emailError": "Please enter a valid email.",
  "form.subject": "Subject",
  "form.subjectPlaceholder": "Subject of your message",
  "form.subjectError": "Please enter a subject.",
  "form.messagePlaceholder": "Your message…",
  "form.messageError": "Please write a message.",
  "form.send": "Send message",
  "form.note": "I reply directly by email.",
  "form.success": "Thank you! Your message has been sent.",
  "form.error": "Your message could not be sent. It has been kept:",
  "form.errorLink": "send it from your email app",

  /* ---------- Footer ---------- */
  "footer.made": "Designed &amp; built with passion in Sfax.",
  "footer.top": "Back to top",
};
