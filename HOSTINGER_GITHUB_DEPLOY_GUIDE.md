# Deploying www.drashiq.com v2.2 to Hostinger Business Web Hosting via GitHub Auto-Deploy

1. Create a **Private** repository named `drashiq-website` on `https://github.com/drashiqps` and upload all files from this ZIP to `main`.
2. In **Hostinger hPanel → Websites → drashiq.com → File Manager**, back up your old `public_html` as a ZIP, then clear `public_html`.
3. Go to **hPanel → Advanced → Git**, connect `drashiqps/drashiq-website` (`main` branch, install path blank), click **Create**, and copy the **Auto Deployment Webhook URL**.
4. In GitHub → `drashiq-website` → **Settings → Webhooks → Add webhook**, paste the URL (`application/x-www-form-urlencoded`) and save.
