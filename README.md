# Al Furqan Website (Next.js)

Converted from React + Vite + React Router to Next.js (App Router).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Route map

| Vite / React Router        | Next.js                                      |
| -------------------------- | -------------------------------------------- |
| `/`                        | `src/app/(main)/page.tsx`                    |
| `/debate/directory`        | `src/app/(main)/debate/directory/page.tsx`   |
| `/debate/create`           | `src/app/(main)/debate/create/page.tsx`      |
| `/debate/:titleSlug`       | `src/app/(main)/debate/[titleSlug]/page.tsx` |
| `/auth/login`, `signup`, `verify-otp` | `src/app/(auth)/auth/*/page.tsx`  |

`MainLayout` / `AuthLayout` became the `(main)` / `(auth)` route-group layouts; `App` + `ThemeContextProvider` live in `src/app/layout.tsx`.
