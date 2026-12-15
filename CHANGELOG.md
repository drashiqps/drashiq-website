# Changelog — www.drashiq.com (Dr. Md. Ashiqur Rahman)

All notable architecture, SEO, clinical compliance, visual, and asset updates are recorded here chronologically.

## [v3.0.6] — 2026-12-16
### Changed
- **Academy Branding Refined:** Renamed *"DrPlastica Academy"* to **"Dr. Ashiq Academy — Surgical Education & Patient Guides"** (Bangla: **"ডা. আশিক অ্যাকাডেমি"**) across titles, headings, breadcrumbs, and footers while preserving `@DrPlastica` YouTube channel links.
- **Full 54-Page In-Page Interactive Demo:** Upgraded the Canvas live preview to bundle **all 54 EN & বাংলা pages** so every *"Read full clinical guide →"*, pillar, language toggle, and footer link navigates directly inside the same webpage view with zero dead links.

## [v3.0.5] — 2026-12-16
### Changed
- **Bangla Tagline Refinement:** Updated Bangla hero tagline and About clinical philosophy heading to *"পুনর্গঠন ও নান্দনিকতার নিখুঁত মেলবন্ধন।"* (replacing the literal phrasing) across `/bn/` and `/bn/about-dr-ashiq/`.
- **Permanent Changelog Added:** Added `CHANGELOG.md` to repository root for step-by-step version tracking.

## [v3.0.4] — 2026-12-16
### Changed
- **New Hero Portrait & Open Graph Card:** Replaced `hero.jpg`, `hero.webp` (`1360×765`), and `og-drashiq-1200x630.jpg` (`1200×630`) with Dr. Ashiq's user-edited **Sample 2** executive chamber portrait (`im_78da373e99b9610a_f6017d7d.jpg`), framed at `16:10` so face, glasses, tablet, hardcover textbooks, and wall artwork remain cleanly visible.

## [v3.0.3] — 2026-12-16
### Fixed
- **P0 Publication Citation Fix (ChatGPT Audit):** Corrected Cross-Finger Flap publication DOI from `10.18203/2320-6012.ijrms20240836` to verified **`10.18203/2320-6012.ijrms20240832`** across both English and Bangla `/research-publications/` pages (`0` remaining stale DOI occurrences).
- **Keloid EN/BN Clinical Parity Verified:** Confirmed both English (`45%–100%`) and Bangla (`৪৫%–১০০%`) Keloid guides report the excision-alone recurrence range consistently.

## [v3.0.2] — 2026-12-16
### Changed
- **Option 2 Color Theme Applied:** Updated `/assets/css/site.css` across all 54 pages to Dark Olive Green (`#3D4F22`/`#273616`) hero & page banners, Deep Navy (`#0B1F3A`/`#071529`) chamber strip & dark sections, Deep Crimson Red (`#8B1E24`) appointment CTAs, Metallic Gold (`#D4AF37`) borders/accents, and Crisp Pure White (`#FFFFFF`) content canvas.

## [v3.0.1] — 2026-12-15
### Added
- **All 4 Signature Portraits Visibly Placed (Zero Existing Photos Removed):**
  - `or_microscope.jpg` & `.webp` — Homepage 3-card Academic & Editorial Showcase + Reconstructive Microsurgery pillar.
  - `or_hero.jpg` & `.webp` (surgical loupes) — Homepage Profile Film poster + visible Reconstructive Microsurgery feature banner.
  - `keynote.jpg` & `.webp` — Homepage 3-card showcase + Research & Publications conference banner + DrPlastica Academy banner.
  - `monochrome.jpg` & `.webp` — Homepage 3-card showcase + About Dr. Ashiq 3:4 editorial portrait section.

## [v3.0.0] — 2026-12-15
### Added
- **Pre-Rendered Static Multi-Page Bilingual Architecture:** 54 crawlable static HTML pages (`27 EN + 27 BN`) + branded `404.html`, zero-JS dependency for all 17 procedure guides, visible `<h3>` FAQs, publications, training timeline, certificates, and legal pages (`/privacy-policy/`, `/medical-disclaimer/`).
- **Technical SEO, Schema & AI-Search Readiness:**
  - `.htaccess` (301 redirect to `https://www.drashiq.com/`, explicit `404` on `/vite.svg`, security headers, GZIP, cache-control).
  - `robots.txt` explicitly allowing Google, Bing, Apple, OpenAI, Claude, and Perplexity search bots.
  - `sitemap.xml` with 54 canonical URLs and reciprocal `xhtml:link` `hreflang` (`en`, `bn`, `x-default`).
  - `112` validated JSON-LD blocks (`WebSite`, `WebPage`, `Person`, `Physician` with `containedInPlace` for Times Multicare, `MedicalWebPage`, `BreadcrumbList`, `VideoObject`; zero `AggregateRating`, zero deprecated `FAQPage`).
- **Compliance & Brand Hygiene:**
  - `0` mentions of Minerva Hospital, Smile Train, `"world-class"`, `"FACS"`, or sensitive WhatsApp pre-filled wording.
  - Standardized Times Multicare Hospital Kakrail address, visiting hours (`Sat–Thu, 5:00 PM – 7:00 PM`), phone/WhatsApp (`+880-188-6644830`), hotline (`+8809639117788`), BMDC `A-62144`, and 1:48 HD `profile-film.mp4`.
