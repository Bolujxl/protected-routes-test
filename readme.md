# Protected Routes — React + Vite

Client-side React app with global auth state, role-based routing, and GitHub API integration.

## Features

- **Context-based auth** (`AuthContext`) — login, register, logout with localStorage persistence
- **Role-based routing** — students and admins see different dashboards via hash routing (`#/student`, `#/admin`)
- **Protected routes** — `ProtectedRoute` wrapper redirects unauthenticated users to login
- **Access control** — students hitting `#/admin` get "Access Denied", admins hitting `#/student` get the same, invalid hashes show 404
- **Issue tracker** — students submit issues, admins filter, update status, and respond
- **TanStack Query + `useEffect`** — GitHub trending repos fetched with caching, search history persisted via `useEffect` → localStorage, scroll reset on new data
- **Light/dark mode** — follows system preference

## Stack

| Layer | Tool |
|---|---|
| Build | Vite |
| UI | React 19 |
| Data fetching | `@tanstack/react-query` |
| Auth state | React Context + `useState` / `useEffect` |
| Storage | `localStorage` (users, issues, search history) |

## Quick start

```bash
npm install
npm run dev
```

## Routes

| Hash | Who | Page |
|---|---|---|
| `#/` | Unauthenticated | Login |
| `#/register` | Unauthenticated | Register |
| `#/student` | Student | Dashboard + issues + GitHub |
| `#/admin` | Admin | All issues + respond |
| Any other | Any | 404 Not Found |
