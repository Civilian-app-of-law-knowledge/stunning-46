# Civilian Law of Knowledge

A mobile-first civic-tech application (Expo / React Native + TypeScript) that empowers individuals and their families with accessible, plain-language information about the US justice system.

---

## How to Run

### Prerequisites

- [Node.js 18+](https://nodejs.org/)
- [pnpm 9](https://pnpm.io/installation)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (`npx expo`)

### Install Dependencies

```bash
pnpm install
```

### Start the Development Server

```bash
# Start both the Metro bundler (web) and backend API server
pnpm dev

# Mobile only (no backend)
pnpm dev:metro

# Open on iOS Simulator
pnpm ios

# Open on Android Emulator
pnpm android
```

The web app is available at `http://localhost:8081` by default.

### Type Checking & Linting

```bash
pnpm check   # TypeScript
pnpm lint    # ESLint (Expo config)
```

### Run Tests

```bash
pnpm test    # Vitest
```

---

## App Structure

```
app/                    # Expo Router screens (file-based routing)
  (tabs)/               # Bottom-tab navigation
    index.tsx           # Home – quick-action tiles
    search.tsx          # Search – inmate locator + state portals
    family.tsx          # Family – phone, commissary, visitation
    rights.tsx          # Rights – constitutional rights library
    assistant.tsx       # Ask AI – chat UI (stubbed AI service)
    profile.tsx         # Profile – user info + privacy toggles  ← NEW
  my-case/              # My Case screens (case list + add case)
  legal-wallet.tsx      # Legal Wallet – document upload/list   ← NEW
  grievances.tsx        # Grievances – file + list
  expungement.tsx       # Clear Your Record wizard
  ...                   # 40+ additional resource screens

src/                    # Core MVP modules                       ← NEW
  models/index.ts       # Typed data models (profile, docs, cases, grievances, chat)
  store/
    profile-store.ts    # AsyncStorage profile persistence
    document-store.ts   # AsyncStorage document persistence
    grievance-store.ts  # AsyncStorage grievance persistence
    chat-store.ts       # AsyncStorage chat history persistence
  data/
    charge-tiers.ts     # Seeded charge tier definitions (Summary → F1)
    law-library.ts      # Seeded law library (Amendments + statutes)
  services/
    ai-service.ts       # Placeholder AI service (canned responses)
  screens/              # (reserved for future screen extractions)
  components/           # (reserved for future shared components)

components/             # Shared UI components
  footer.tsx            # Legal disclaimer footer
  screen-container.tsx
  ...

data/
  legal-content.ts      # Comprehensive legal content DB (rights, facilities, FAQs…)
```

---

## What's Stubbed / Not Yet Implemented

| Feature | Status |
|---|---|
| **AI backend** | Stubbed — `src/services/ai-service.ts` returns keyword-matched canned responses. Wire up a real LLM API (OpenAI, Anthropic, etc.) to the `askQuestion` function. |
| **Document file viewing** | The Legal Wallet stores file metadata (URI, type, size) but does not open files inline. Implement with `expo-file-system` + `expo-web-browser`. |
| **Authentication / accounts** | OAuth scaffolding exists (`lib/_core/auth.ts`) but is not enforced. Profile data is stored locally only. |
| **Push notifications** | Scaffolded in `lib/notifications.ts` but not triggered by in-app events. |
| **Calendar sync** | `lib/calendar-sync.ts` exists; court-date export is wired but requires device permission flow. |
| **Case sharing / QR** | `lib/case-sharing.ts` and QR generation script exist but the share-case screen is a stub. |
| **tRPC backend** | Server routers exist under `server/routers/`. The AI router (`ai.ts`) is the one most relevant to replace the stub. |
| **Database (Drizzle/MySQL)** | Schema migrations exist (`drizzle/`) but the DB is optional for the MVP — all client data uses AsyncStorage. |

---

## Next Steps

1. **Wire up a real AI backend** – Replace `src/services/ai-service.ts` with a tRPC mutation that calls OpenAI or Anthropic.
2. **Add document viewing** – Use `expo-file-system` + `expo-sharing` to open/share stored documents.
3. **User authentication** – Complete the OAuth flow so profiles sync across devices.
4. **Notification triggers** – Send reminders for upcoming court dates using `expo-notifications`.
5. **Expand the Law Library** – Add full-text search with a backend index; seed more statutes and case law.
6. **State-specific charge tiers** – The current charge tier data uses a PA-based model; expand to all 50 states.
7. **Lawyer directory integration** – Replace the static list with a live API (e.g., State Bar APIs).
8. **Accessibility audit** – Ensure WCAG 2.1 AA compliance for visually impaired users.

---

## Legal Disclaimer

> The information provided in this application is for **general educational purposes only** and does **not** constitute legal advice. Every case is unique and laws vary by jurisdiction. Always consult with a qualified attorney for advice specific to your situation. This app is not a substitute for professional legal counsel.
