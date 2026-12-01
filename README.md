# Montra Wife Hat ($MWH) — mwh.lat

Official website for **Montra Wife Hat ($MWH)** (`https://mwh.lat`), built for instant deployment on **GitHub + Vercel**.

## Customize Before Launch

Edit `COIN_CONFIG` at the top of `script.js`:
- `contractAddress`
- `links.buy`, `links.chart`, `links.twitter`, `links.telegram`

## Deploy via GitHub & Vercel

```bash
git init
git add .
git commit -m "Launch Montra Wife Hat ($MWH) website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/montra-wife-hat.git
git push -u origin main
```

Then import `montra-wife-hat` into Vercel (Framework Preset: **Other**).

## Connect Custom Domain (`mwh.lat`) on Vercel

1. In Vercel, open your project → **Settings → Domains**.
2. Add `mwh.lat` (and `www.mwh.lat` if you want it to redirect to `mwh.lat`).
3. Copy the DNS records shown by Vercel into your domain registrar's DNS panel (typically an `A` record for `@` and a `CNAME` record for `www`).
4. Wait a few minutes for DNS propagation and automatic HTTPS/SSL issuance.
