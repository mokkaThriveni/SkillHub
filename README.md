
# E‑Learning Platform(Skill hub) (React + Tailwind)

An interactive e-learning platform built with **React**, **Tailwind CSS**, and **JSON Server**.  
Includes modern UI, course filtering, protected student dashboard, enrollment & payment flow, and progress tracking.  
Deployed here 👉 [Skill Hub on Netlify](https://skill-hub-elearnplatform.netlify.app/)

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173
npm run server       # JSON Server on http://localhost:5186
```

## features&Pages
- Landing Page (/)
🎠 Eye-catching carousel highlighting features and promotions.

- Courses Listing (/coursesListeningpage)
🔍 Browse and filter courses with live search.

- Course Details (/coursesDetails/:id)
📑 Accordion-style syllabus — expand to view lessons and modules.

- Enrollment Page (/enrollment/:id)
🎓 Enroll in a course with a clean summary card before payment.

- Payment Page (/payment)
💳 Mock checkout page (demo payment process).

- Multi-Step Registration (/registerpage)
📝 Step-by-step sign-up with progress tracking.

- Login Page (/login)
🔐 Simulated authentication — login generates a demo token in localStorage.

- Student Dashboard (/studentDashboardpage)
👩‍🎓 Protected route — track enrolled courses, progress, and completion status.

- Dark Mode 🌙
Toggle between light and dark themes.

- Smooth Animations ✨
Seamless transitions powered by Framer Motion.
### Authentication (demo)
Registration generates a fake token saved in localStorage.

Access to the student dashboard is managed via a ProtectedRoute component that checks for this token.
### JSON Server
Data lives in `server/Corses.json`.
```bash
npm run server
# GET http://localhost:5186/courses
```

### Design System
Centralized styles via Tailwind config and src/styles/index.css.

Global design tokens (colors, typography, spacing).

Brand resources available at: /public/brand/brand_guide.pdf.
### Tech stack
React — Frontend UI

Tailwind CSS — Styling utility framework

Framer Motion — Enhanced UI animations

React Router v6 — App routing and protected routes

JSON Server — Local mock backend API

Local Storage — Demo authentication token

### Deploy
- **Vercel/Netlify:** 
asily deploy to platforms like Vercel or Netlify:

Build Command: npm run build

Publish Directory: `dist`