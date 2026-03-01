# Deployment Guide

This guide covers deploying Civilian Law of Knowledge to various platforms.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Web Deployment (PWA)](#web-deployment-pwa)
- [iOS Deployment](#ios-deployment)
- [Android Deployment](#android-deployment)
- [Backend Deployment](#backend-deployment)
- [Environment Configuration](#environment-configuration)
- [Post-Deployment](#post-deployment)

## Prerequisites

Before deploying, ensure you have:

- [x] All tests passing (`pnpm test`)
- [x] No TypeScript errors (`pnpm run check`)
- [x] No linting errors (`pnpm run lint`)
- [x] Security vulnerabilities fixed
- [x] Build succeeds (`pnpm run build`)
- [x] Environment variables configured
- [x] Database migrations ready

## Web Deployment (PWA)

The app is configured as a Progressive Web App with offline support.

### Option 1: Static Hosting (Vercel, Netlify, etc.)

1. **Build the static site:**
   ```bash
   npx expo export -p web
   ```

2. **The output will be in `dist/`:**
   ```
   dist/
   ├── _expo/
   ├── assets/
   ├── index.html
   └── manifest.json
   ```

3. **Deploy to Vercel:**
   ```bash
   npm i -g vercel
   vercel --prod
   ```

4. **Or deploy to Netlify:**
   ```bash
   npm i -g netlify-cli
   netlify deploy --prod --dir=dist
   ```

### Option 2: Node.js Hosting

1. **Build the backend:**
   ```bash
   pnpm run build
   ```

2. **Set environment variables on your hosting platform**

3. **Start the server:**
   ```bash
   NODE_ENV=production node dist/index.js
   ```

4. **Popular Node.js hosting options:**
   - **Railway**: Easy deployment with automatic HTTPS
   - **Render**: Free tier available
   - **Heroku**: Classic PaaS option
   - **DigitalOcean App Platform**: Managed hosting
   - **AWS Elastic Beanstalk**: Scalable AWS option

### Service Worker Configuration

The service worker is already configured in `public/service-worker.js`. It provides:

- Offline functionality
- Asset caching
- Background sync capabilities

To update the cache:
1. Increment version in `service-worker.js`
2. Rebuild and redeploy

## iOS Deployment

### Using Expo Application Services (EAS)

1. **Install EAS CLI:**
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo:**
   ```bash
   eas login
   ```

3. **Configure EAS Build:**
   ```bash
   eas build:configure
   ```

4. **Build for iOS:**
   ```bash
   eas build --platform ios
   ```

5. **Submit to App Store:**
   ```bash
   eas submit --platform ios
   ```

### App Store Requirements

Before submitting:

- [ ] App icons (all sizes)
- [ ] Screenshots (required sizes)
- [ ] App description
- [ ] Keywords
- [ ] Privacy policy URL
- [ ] Support URL
- [ ] Age rating
- [ ] App Store Connect account

### iOS-Specific Configuration

In `app.config.ts`:

```typescript
ios: {
  supportsTablet: true,
  bundleIdentifier: "your.bundle.id",
  infoPlist: {
    ITSAppUsesNonExemptEncryption: false
  }
}
```

## Android Deployment

### Using EAS

1. **Build for Android:**
   ```bash
   eas build --platform android
   ```

2. **Submit to Play Store:**
   ```bash
   eas submit --platform android
   ```

### Manual Build

1. **Generate Android project:**
   ```bash
   npx expo prebuild --platform android
   ```

2. **Build APK:**
   ```bash
   cd android
   ./gradlew assembleRelease
   ```

3. **Build AAB (for Play Store):**
   ```bash
   ./gradlew bundleRelease
   ```

### Play Store Requirements

Before submitting:

- [ ] Signed APK/AAB
- [ ] App icons
- [ ] Feature graphic
- [ ] Screenshots
- [ ] App description
- [ ] Privacy policy URL
- [ ] Content rating
- [ ] Google Play Console account

### Android-Specific Configuration

In `app.config.ts`:

```typescript
android: {
  package: "your.package.name",
  permissions: ["POST_NOTIFICATIONS"],
  adaptiveIcon: {
    backgroundColor: "#E6F4FE",
    foregroundImage: "./assets/images/android-icon-foreground.png"
  }
}
```

## Backend Deployment

### Database Setup

1. **Create production database:**
   - MySQL 8.0+
   - PostgreSQL (if switching from MySQL)

2. **Run migrations:**
   ```bash
   pnpm db:push
   ```

3. **Verify tables created:**
   ```sql
   SHOW TABLES;
   ```

### Environment Variables

Required environment variables:

```bash
# Database
DATABASE_URL=mysql://user:pass@host:port/database

# Server
NODE_ENV=production
PORT=3000

# Optional: AI Assistant
OPENAI_API_KEY=your-key-here

# Optional: Analytics
ANALYTICS_ID=your-id-here
```

### Docker Deployment (Optional)

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile

COPY . .
RUN pnpm run build

EXPOSE 3000

CMD ["node", "dist/index.js"]
```

Build and run:
```bash
docker build -t civilian-law .
docker run -p 3000:3000 --env-file .env civilian-law
```

## Environment Configuration

### Development

Create `.env.development`:
```bash
DATABASE_URL=mysql://localhost:3306/civilian_law_dev
NODE_ENV=development
```

### Production

Set environment variables on your hosting platform:

**Vercel:**
```bash
vercel env add DATABASE_URL production
```

**Railway:**
- Use the Railway dashboard to add variables

**Render:**
- Add in "Environment" section of service settings

## Post-Deployment

### Verification Checklist

After deployment, verify:

- [ ] Homepage loads correctly
- [ ] All navigation works
- [ ] External links open properly
- [ ] Search functionality works
- [ ] AI assistant responds
- [ ] Forms submit successfully
- [ ] Images load
- [ ] Service worker registers
- [ ] PWA can be installed
- [ ] Offline mode works
- [ ] Mobile responsive
- [ ] Accessibility features work

### Performance Testing

1. **Lighthouse Score:**
   - Run Lighthouse in Chrome DevTools
   - Target: 90+ in all categories

2. **Web Vitals:**
   - LCP (Largest Contentful Paint): < 2.5s
   - FID (First Input Delay): < 100ms
   - CLS (Cumulative Layout Shift): < 0.1

3. **Mobile Performance:**
   - Test on real devices
   - Use Chrome DevTools device emulation

### Security Checks

- [ ] HTTPS enabled
- [ ] Security headers configured
- [ ] CSP headers active
- [ ] No exposed secrets
- [ ] API endpoints secured
- [ ] Rate limiting enabled

### Monitoring

Set up monitoring for:

1. **Error Tracking:**
   - Sentry
   - Rollbar
   - Bugsnag

2. **Analytics:**
   - Google Analytics (privacy-compliant)
   - Plausible Analytics
   - Matomo

3. **Uptime Monitoring:**
   - UptimeRobot
   - Pingdom
   - StatusCake

### Maintenance

Regular tasks:

- **Weekly:**
  - Check error logs
  - Monitor performance metrics
  - Review user feedback

- **Monthly:**
  - Update dependencies (`pnpm update`)
  - Run security audit (`pnpm audit`)
  - Check link validity (`pnpm run check-links`)

- **Quarterly:**
  - Review and update legal content
  - Update external resource links
  - Review privacy policy

## Troubleshooting

### Build Failures

**Problem:** Build fails with TypeScript errors
```bash
# Solution:
pnpm run check
# Fix all TypeScript errors before deploying
```

**Problem:** Missing dependencies
```bash
# Solution:
pnpm install
# Ensure all dependencies are installed
```

### Runtime Issues

**Problem:** Database connection fails
- Check DATABASE_URL is correct
- Verify database is accessible
- Check firewall rules

**Problem:** Service worker not updating
- Increment cache version in service-worker.js
- Clear browser cache
- Rebuild and redeploy

### Mobile App Issues

**Problem:** App rejected from stores
- Review store guidelines
- Check privacy policy is accessible
- Ensure all required metadata is provided

**Problem:** Crashes on device
- Check native logs
- Test on multiple devices
- Review crash reports

## Support

For deployment issues:

- Check [README.md](README.md) for setup instructions
- Review [CONTRIBUTING.md](CONTRIBUTING.md) for development guidelines
- Contact: support@civilianlaw.org

## Quick Reference

**Build Commands:**
```bash
pnpm run build          # Build backend
npx expo export -p web  # Build web/PWA
eas build -p ios        # Build iOS
eas build -p android    # Build Android
```

**Test Commands:**
```bash
pnpm test              # Run tests
pnpm run check         # Type check
pnpm run lint          # Lint code
pnpm run check-links   # Validate links
```

**Deploy Commands:**
```bash
vercel --prod          # Deploy to Vercel
netlify deploy --prod  # Deploy to Netlify
eas submit -p ios      # Submit to App Store
eas submit -p android  # Submit to Play Store
```

---

Last Updated: February 17, 2026
