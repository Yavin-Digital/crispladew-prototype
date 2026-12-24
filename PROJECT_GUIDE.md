# Crisp-LaDew Fire Protection — Project Guide

- **Client:** Crisp-LaDew Fire Protection Co. Inc. (`CR8212`)
- **Primary Domain:** `https://crispladewfire.com` (Legacy parallel domain `https://crisp-ladew.com/` pending HOLD-5/31 301 consolidation)
- **Agency:** The Tribe Maker (`mike@thetribemaker.com`)
- **Build Target:** Off-WordPress static/Jamstack/Next.js commercial & industrial fire protection website
- **Prototype Directory:** `/workspace/crispladew-build/`

## Brand & Design System
- **Brand Guide:** `brand.html` + `CrispLaDew-Brand-Standards.pdf` (7-page Letter PDF)
- **Central Design Tokens:** `css/tokens.css`
  - `--brand`: `#0a0356` (Deep Navy)
  - `--accent`: `#e2383f` (Fire Red — primary CTAs & jewelry accents only)
  - `--accent-hover`: `#c60000` (Dark Red hover)
  - `--amber`: `#f9a120` (Safety Amber micro-accents)
  - `--ink`: `#0d1321` | `--paper`: `#f6f5f1` | `--surface`: `#ffffff`
- **Typography:** `Barlow` (display/headings), `Inter` (technical body copy), `JetBrains Mono` (NFPA codes & specs)
- **Layout Architecture:** MARCO method on a mobile-first 12-column grid (390px → 640px → 1024px → 1280px), full-bleed photo heroes with dark scrims, alternating architectural rooms, edge-to-edge card photography, and `prefers-reduced-motion`-safe scroll reveals (`js/site.js`).

## Information Architecture (83 Canonical KEEP URLs)
- **Home:** `/`
- **Services Hub:** `/crisp-ladew-products-services/`
- **Pillar 1 — Fire Sprinkler Systems (7 pages):** `/fire-sprinkler-systems/`, `/fire-sprinkler-inspection/`, `/fire-pump-testing-and-maintenance/`, `/expert-underground-fire-line-installation-and-repair-services/`, `/fire-sprinkler-systems-fire-hydrant-installationrepair/`, `/fire-sprinkler-systems-storage-tank-installationrepairinspections/`, `/corrosion-mitigation/`
- **Pillar 2 — Fire Alarms & Monitoring (5 pages):** `/fire-alarm-installation/`, `/fire-alarm-inspection/`, `/fire-alarm-repair/`, `/fire-alarm-monitoring/`, `/commercial-wireless-fire-alarms-dallas-fort-worth/`
- **Pillar 3 — Suppression, Extinguishers & Backflow (4 pages):** `/fire-suppression/`, `/vent-a-hood-system/`, `/fire-extinguishers-portables/`, `/back-flow-prevention-installation-testing-repair/`
- **Pillar 4 — Life Safety & Security (4 pages):** `/cctv-video-surveillance/`, `/access-control/`, `/emergency-lightingexit-signs/`, `/safety-security-products/`
- **Company, Proof, Forms & Utility (9 pages):** `/company-profile/`, `/crisp-ladew-history/`, `/crisp-ladew-profile/`, `/contact/`, `/blog/`, `/join-the-team-of-fire/`, `/employment-application/`, `/privacy-policy/`, `/copyright-notice/`
- **Compliance Resources / Blog (52 canonical live articles):** Preserved at exact live `/{category}/{post-slug}/` canonical URLs with topic filter & search on `/blog/`.
- **External Utility Portal:** Fire Pro Go (`https://www.crisp-solutions.com/fpg/home.php`).

## Technical SEO, AEO & Analytics
- **GA4 Restored:** `G-PTCWTFBNDJ` in `<head>` across all 83 pages.
- **Structured Data (JSON-LD):** `LocalBusiness` on all pages; `Service` + `FAQPage` on all 20 service pages; `FAQPage` on Home; `Article` + `BreadcrumbList` on all 52 blog posts.
- **Crawl & Redirect Infrastructure:** `sitemap.xml` (83 canonical URLs), `robots.txt`, `_redirects`, and `references/redirects.json` documenting all 301 MERGE and 410 DROP rules.
- **Prototype-Only Elements to Remove in Phase 3/4:** Remove `#proto-banner` and `#proto-perf-modal` in production.

## Open Client-Confirmation HOLDs (25 Items)
All 25 HOLDs from `/workspace/Crisp-LaDew/PROTOTYPE-BRIEF.md` remain strictly respected (no invented Texas SCR/ECR/ACR/FEL license numbers, no unconfirmed 24/7 dispatch claim, no "over 7,500 fire systems", no unverified GBP rating counts, no "since 1909" / "Since 1931"). Confirm with Cullen Crisp & Mike Montes before production launch.
