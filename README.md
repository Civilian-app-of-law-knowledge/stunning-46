# Civilian Law of Knowledge

> Knowledge is power. Providing clear, structured information about the justice system for civilians and families.

## Overview

Civilian Law of Knowledge is a comprehensive civilian-accessible justice platform designed to:

- **Educate the public on legal rights** - Constitutional protections and legal information
- **Help families locate and support incarcerated loved ones** - Inmate search, facility information, and family resources
- **Track law changes** - Stay updated on legal developments
- **Provide AI-powered legal Q&A** - Get answers to legal questions (educational purposes only)

## Features

### Core Features
- 🔍 **Inmate Search** - Find inmates by name, docket number, or case number across all 50 states
- ⚖️ **Know Your Rights** - Comprehensive legal rights information
- 👨‍👩‍👧‍👦 **Family Support Hub** - Resources for families of incarcerated individuals
- 🤖 **AI Legal Assistant** - Get answers to legal questions (disclaimer: not legal advice)
- 📚 **Legal Resources** - Extensive database of legal aid organizations, reentry programs, and support services

### Additional Features
- 📱 **My Case Manager** - Securely store and track case information
- 📅 **Court Date Reminders** - Calendar sync and push notifications
- 📄 **Document Storage** - Securely store case-related documents
- 🔄 **QR Code Sharing** - Share case information securely
- 📖 **Expungement Guide** - Learn about record expungement
- 🏛️ **Facility Directory** - Find jails and prisons nationwide
- 💼 **Job Resources** - Second chance employers and employment help
- 🎓 **Education Programs** - GED, college courses, and certifications

## Technology Stack

- **Framework**: React Native with Expo
- **Routing**: Expo Router
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **State Management**: TanStack Query (React Query)
- **API**: tRPC
- **Database**: Drizzle ORM with MySQL
- **Backend**: Express.js
- **Type Safety**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm 9.12.0+
- For iOS development: macOS with Xcode
- For Android development: Android Studio

### Installation

1. Clone the repository:
```bash
git clone https://github.com/robbturnb-web/civilian-law-knowledge.git
cd civilian-law-knowledge
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Set up the database:
```bash
pnpm db:push
```

### Development

Run the development server:

```bash
# Start both metro bundler and backend server
pnpm dev

# Or run them separately:
pnpm dev:metro   # Frontend (Expo)
pnpm dev:server  # Backend (Express + tRPC)
```

Access the app:
- **Web**: http://localhost:8081
- **iOS**: Press `i` in the terminal or scan QR code with Camera app
- **Android**: Press `a` in the terminal or scan QR code with Expo Go app

### Build

```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

### Testing

```bash
# Run tests
pnpm test

# Type checking
pnpm check

# Linting
pnpm lint

# Format code
pnpm format
```

## Deployment

### Web (PWA)

The app is configured as a Progressive Web App (PWA) with:
- Service worker for offline functionality
- Web manifest for installability
- Responsive design for all screen sizes

To deploy as a static site:

```bash
# Build static export
npx expo export -p web

# Deploy the dist/ folder to your hosting provider
```

### iOS

1. Configure app in `app.config.ts`
2. Build with EAS:
```bash
npx eas build --platform ios
```

### Android

1. Configure app in `app.config.ts`
2. Build with EAS:
```bash
npx eas build --platform android
```

## Accessibility

This app is designed to be accessible to all users:

- ✅ Screen reader support with proper ARIA labels
- ✅ Keyboard navigation
- ✅ High contrast mode support
- ✅ Adjustable text sizes
- ✅ Focus indicators
- ✅ Semantic HTML structure

## Security

- 🔒 Encrypted local storage for sensitive data
- 🔒 Content Security Policy headers
- 🔒 XSS protection
- 🔒 HTTPS enforcement
- 🔒 Secure external link handling
- 🔒 Regular security audits with CodeQL

## Legal Disclaimer

**Important**: This app is for educational and informational purposes only. It does NOT provide legal advice and should not be relied upon as such. The information provided may not be current or complete. Laws vary by jurisdiction and change frequently.

**Always consult with a qualified attorney** for legal advice specific to your situation. Using this app does not create an attorney-client relationship.

## Privacy

We take privacy seriously:
- Case information is encrypted and stored locally on your device
- We do not sell your personal information
- Minimal data collection
- See [Privacy Policy](./app/privacy-policy.tsx) for details

## Contributing

We welcome contributions! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Support

- 📧 Email: support@civilianlaw.org
- 💬 In-app support features
- 📖 [FAQ](./app/faq.tsx)

## License

Copyright © 2026 Civilian Law of Knowledge. All rights reserved.

## Acknowledgments

This app provides links to numerous legal resources and organizations. We are grateful for their public service and commitment to justice.

### Key Resources Linked
- ACLU - American Civil Liberties Union
- Legal Services Corporation - Find Legal Aid
- NAACP Legal Defense Fund
- Innocence Project
- National Reentry Resource Center
- State Department of Corrections (all 50 states)
- VINELink - Victim Information and Notification Everyday
- And many more...

## Project Structure

```
civilian-law-knowledge/
├── app/                    # Expo Router screens
│   ├── (tabs)/            # Tab navigation screens
│   ├── my-case/           # Case management features
│   └── ...                # Other screens
├── components/            # Reusable components
├── lib/                   # Utilities and shared logic
├── server/                # Backend API (tRPC + Express)
├── data/                  # Static data and content
├── assets/                # Images and static assets
├── public/                # Public web assets (PWA manifest, service worker)
└── tests/                 # Test files
```

## Roadmap

- [ ] Multi-language support (Spanish, other languages)
- [ ] Offline mode enhancements
- [ ] Real-time law change notifications
- [ ] Community forum
- [ ] Legal professional directory expansion
- [ ] Mobile app optimization
- [ ] Enhanced AI assistant capabilities

---

**Made with ❤️ for justice and equality**
