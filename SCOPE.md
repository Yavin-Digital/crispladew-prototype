# Crisp-LaDew Fire Protection — Phase 1–2 Scope & Development Target

- **Client:** Crisp-LaDew Fire Protection Co. Inc. (`CR8212`)
- **Live Site Replaced:** `https://crispladewfire.com` (migrating completely off WordPress)
- **Agency:** The Tribe Maker

## In-Scope Deliverables Built in Phase 1
1. **Brand Gate:** `brand.html` + 7-page Letter `CrispLaDew-Brand-Standards.pdf` + `css/tokens.css`.
2. **Complete 83-Page Static Prototype:**
   - 31 core pages (Home, Services Hub, 20 commercial service pages across 4 pillars, Company Profile, History, Portfolio, Intent-Routed Contact Form, Careers, Employment Application, Blog Hub with topic filter & search, Privacy Policy, Copyright Notice).
   - 52 canonical live blog posts preserved at exact `/{category}/{post-slug}/` URLs with cleaned HTML, contextual service CTAs, and related articles.
3. **Migration & Cleanup Scope:**
   - **301 Redirects (`_redirects` & `references/redirects.json`):** All legacy flat-root blog URLs, duplicate service slugs (`/fire-alarms/`, `/fire-sprinkler-installations/`, `/back-flow-prevention/`, `/crisp-ladew-company-profile/`, etc.), and the 2 Oct 2018 `-2` duplicate posts.
   - **410 / Removed (36 URLs):** All 11 wrong-client Freedom Place `/member/` pages, `/start-here-template/`, `/sign-in/`, 3 agency `/author/` archives, broken `/how-it-works/` CTA, 3 broken relative links, and indexed media/pagination junk.
   - **Plugin Cleanup:** Zero Search Atlas / OTTO post-footer keyword-stuffing injections; clean native HTML/JSON-LD SEO/AEO; Search Atlas to be disconnected upon off-WordPress launch (HOLD-8).
4. **Forms & Lead Routing (Phase 3 Backend Wiring Target):**
   - `/contact/` intent-routed commercial inquiry form (Inspection/ITM, New Construction/Bid/Plans, Repair/Service, General Inquiry) — currently simulated client-side; Rath to wire server-side POST routing + spam protection in Phase 3/4.
   - `/employment-application/` — currently simulated client-side; Rath to wire HR email/ATS delivery in Phase 3/4.

## Out of Scope / Pending Client Confirmation
- Final Texas SFMO/ACR/ECR/FEL license numbers (HOLD-1), 24/7 dispatch claim (HOLD-2), residential scope decision (HOLD-3), legacy `crisp-ladew.com` DNS 301 consolidation (HOLD-5/31), client logo permissions (HOLD-6), authentic field/team photography (HOLD-20), vector SVG logo master (HOLD-22), and public contact email confirmation (HOLD-24).
