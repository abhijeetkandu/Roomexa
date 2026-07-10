# Roomexa

A production-quality frontend for a hotel booking platform, built with React 19, Vite, Tailwind CSS, React Router, TanStack Query, React Hook Form, and Zod.

## Getting started

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` to point at your Spring Boot backend.

## Architecture

- `src/services` — the only place API calls are made (Axios). Each domain (auth, hotels, rooms, bookings, reviews, users, admin) has its own isolated service file. Swap endpoint paths here once the backend contract is final.
- `src/components/ui` — reusable, unopinionated UI primitives (Button, Input, Modal, Table, Toast, etc).
- `src/components/features` — domain components composed from `ui` primitives (HotelCard, RoomCard, BookingCard, ReviewCard, StatCard).
- `src/components/common` — app chrome: Navbar, Footer, Sidebar, ProtectedRoute, ScrollToTop.
- `src/layouts` — PublicLayout, UserLayout, AdminLayout.
- `src/pages` — route-level screens, grouped by `public`, `user`, `admin`.
- `src/routes/AppRoutes.jsx` — single source of routing truth, all pages lazy-loaded.
- `src/context` + `src/hooks` — Auth and Toast providers and their hooks.
- `src/utils/mockAssets.js` — placeholder imagery/data used only until the real backend is connected; safe to delete once live data flows through `services`.

## Status

All public, user, and admin pages are implemented and wired into routing. Every list/detail page calls its
service method first and falls back to inline placeholder data only if the request fails (i.e. no backend yet),
so connecting a real Spring Boot API is a matter of implementing the endpoints already called in `src/services`.

## Notes

- Auth state persists via `roomexa_token` in localStorage; `ProtectedRoute` guards `/account/*` and `requireAdmin` guards `/admin/*`.
- Tailwind theme (indigo/slate/coral) lives in `tailwind.config.js`.
