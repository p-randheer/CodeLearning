# Randheer Ponnamkunnath — Personal Brand Site PRD

## Original problem statement
Premium personal brand website for Randheer Ponnamkunnath, senior product leader and digital transformation expert in Rotterdam, NL. SEO + AI-search optimised. Target: C-suite, VPs of Product, CDOs, innovation leaders, scale-up founders.

## Architecture
- Frontend: React (CRA), Tailwind, shadcn/ui, Cormorant Garamond + Outfit fonts
- Backend: FastAPI + Motor (async MongoDB), Gmail SMTP (graceful fallback when app password blank)
- Theme: Deep Navy #0A1628, White, Gold #C9A84C — editorial luxury / Swiss minimal

## User personas
- C-suite / Chief Digital Officers — booking executive mentoring
- VPs of Product / founders — booking Strategy Sprint
- Mid-career PMs — Product Coaching Programme
- Recruiters / general visitors — About, Experience, Contact

## Core static requirements
- SEO: title, meta description, JSON-LD Person schema, semantic HTML, LinkedIn sameAs
- 10 sections: Hero → About → Experience → Skills → Case Studies → Testimonials → Education → Services → Thought Leadership → Contact + Footer
- Booking modal with intake form (name, email, company, role, challenge, referral)
- Contact form (name, email, message)

## What's been implemented (2026-04-19)
- [DONE] Premium navy/gold/white editorial design with Cormorant Garamond + Outfit
- [DONE] Hero with circular photo + gold ring + CTAs + LinkedIn
- [DONE] About paragraph + 4-stat strip
- [DONE] Vertical timeline with expandable roles (Wolters Kluwer / prior / early career)
- [DONE] Skills badge grid (5 categorised groups)
- [DONE] 3 case study articles (Challenge/Approach/Outcome + Pexels/Unsplash imagery)
- [DONE] Testimonials carousel (auto-rotate + prev/next + dots)
- [DONE] Education & Certifications grid (MBA, PSPO, PSM, GP Strategies)
- [DONE] Services section with 3 pricing cards (€350 / €500 / €600) and BookingDialog
- [DONE] Thought Leadership grid (3 placeholder posts linking to LinkedIn)
- [DONE] Contact section with form posting to /api/contact
- [DONE] Footer with tagline, links, social, back-to-top
- [DONE] Backend: /api/contact, /api/bookings (POST+GET), /api/health, Gmail SMTP with graceful degrade
- [DONE] JSON-LD Person + ProfessionalService schema in <head>
- [DONE] Mobile-first responsive + sticky nav with mobile menu
- [DONE] All interactive elements tagged with data-testid

## Backlog (P1/P2)
- [P1] Activate Gmail app password in /app/backend/.env for real email notifications
- [P1] Replace placeholder Case Study 3, earlier career roles, and 3rd testimonial with real content
- [P2] Real Stripe checkout integration for paid services (currently placeholder booking)
- [P2] Calendly embed in booking flow
- [P2] Admin page to view contact/booking submissions
- [P2] Real LinkedIn article feed (RSS or manual curation) for Thought Leadership
- [P2] Blog / long-form article sub-pages
- [P3] i18n (Dutch translation)
