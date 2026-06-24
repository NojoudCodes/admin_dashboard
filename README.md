# 🛡️ Admin Dashboard

A secure admin dashboard built with **React**, **JavaScript**, **React Router**, and **Tailwind CSS** — featuring role-based authentication and protected routing to ensure only authorized admins can access the panel.

---

## 🚀 Tech Stack

| Technology | Purpose |
|---|---|
| React | UI component library |
| JavaScript (ES6+) | Core language |
| React Router v6 | Client-side routing & navigation |
| Tailwind CSS | Utility-first styling |

---

## ✨ Features

### 🔐 Authentication & Authorization
- Login page with admin role verification
- Users who are not admins are blocked from accessing the dashboard
- Unauthorized users are redirected back to the login page automatically

### 🔒 Route Protection
- **Protected Routes** — all dashboard routes are wrapped in a `ProtectedRoute` component
- **Manual URL manipulation is blocked** — typing `/dashboard` directly in the browser will not bypass the auth check; the user is immediately redirected to `/login` if they are not authenticated as an admin
- Session/auth state is persisted (e.g. via `localStorage` or `sessionStorage`) to survive page refreshes

---

## 🚦 Getting Started

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/admin-dashboard.git
cd admin-dashboard

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

---


## 📄 License

MIT © 2026
