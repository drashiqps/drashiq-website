# Hostinger GitHub Auto-Deploy & Post-Launch SEO Guide (`www.drashiq.com` v3.0)

## 1. Deploy to GitHub (`github.com/drashiqps/drashiq-website`)
1. Unzip `drashiq-website-v3.zip` and replace the root contents of your local `drashiq-website` repository (keeping `.git/` intact).
2. Ensure hidden files `.htaccess` and `.github/workflows/youtube-sync.yml` are included in your commit.
3. Commit and push to your Hostinger-connected branch (`main`):
   ```bash
   git add -A
   git commit -m "Upgrade www.drashiq.com to v3.0 pre-rendered bilingual static architecture"
   git push origin main
   ```
4. Hostinger Business GitHub Auto-Deploy will publish all 54 pre-rendered static HTML pages, `.htaccess`, `robots.txt`, `404.html`, and `sitemap.xml` directly without requiring a Node build step.

## 2. Post-Deploy Verification & Search Console Checklist
- **HTTPS & Canonical Redirect Test:** Verify `http://drashiq.com` and `https://drashiq.com` both 301-redirect to `https://www.drashiq.com/`, and `/vite.svg` returns HTTP `404`.
- **Google Search Console:**
  1. Submit `https://www.drashiq.com/sitemap.xml` under **Sitemaps**.
  2. Use **URL Inspection -> Request Indexing** on `/`, `/bn/`, `/chamber-appointment-kakrail/`, and the 6 priority procedure pages.
  3. Confirm legacy `/vite.svg` drops out as `404` during recrawl.
- **Bing Webmaster Tools:** Verify `https://www.drashiq.com/` and submit `https://www.drashiq.com/sitemap.xml` (critical for ChatGPT/Copilot search indexing).
- **Hostinger Email Alias:** Create `appointments@drashiq.com` forwarding to `drashiqps@gmail.com` in hPanel -> Emails; once live and tested, update `email` in `v3_data.py` if desired.
- **Domain Renewal Reminder:** Renew `drashiq.com` before `2026-12-28` to prevent downtime.
