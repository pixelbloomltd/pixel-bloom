# Pixel Bloom - Quick Start Guide

## What's Included

This deployment package contains your complete Pixel Bloom website with:

✅ **All your content**:
- 2 team members (Gilbert Allotey, Emmanuel Adjei)
- 6 portfolio items (4 waterfall photography projects + 2 others)
- Updated footer with BLOOM Framework messaging
- Ghana contact information (info@pixelbloomltd.com, +233 (0) 50 695 6992)

✅ **PostgreSQL database support**: Ready for Fly.io deployment

✅ **All features working**: Work portfolio, Team section, About page, Services, etc.

## Quick Deployment Steps

1. **Extract the zip file** to your local machine

2. **Open terminal** and navigate to the extracted folder:
   ```bash
   cd /path/to/pixel-bloom-local
   ```

3. **Follow the DEPLOYMENT_GUIDE.md** file inside the folder for complete step-by-step instructions

## Key Commands Summary

```bash
# 1. Login to Fly.io
flyctl auth login

# 2. Destroy old app (optional)
flyctl apps destroy pixel-bloom

# 3. Launch new app
flyctl launch --name pixel-bloom-site --region lhr --no-deploy

# 4. Set database URL
flyctl secrets set DATABASE_URL="<YOUR_DB_URL>" -a pixel-bloom-site

# 5. Deploy
flyctl deploy --remote-only --ha=false -a pixel-bloom-site

# 6. Run migrations
flyctl ssh console -a pixel-bloom-site -C "pnpm migrate"

# 7. Open your site
flyctl open -a pixel-bloom-site
```

## Need Help?

- Full deployment guide: See `DEPLOYMENT_GUIDE.md` in the project folder
- Local development: See `LOCAL-DEVELOPMENT.md` in the project folder

## Your Website URL

After deployment, your site will be available at:
**https://pixel-bloom-site.fly.dev**

---

**Package created by**: Manus AI
**Date**: December 26, 2025
