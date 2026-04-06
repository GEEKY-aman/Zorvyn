# Zorvyn Vault: Enterprise Finance SaaS

**Zorvyn Vault** is a high-end, production-ready financial management platform designed for modern enterprises. Built with a focus on deep data visualization, global accessibility, and premium user experience, it transforms raw transaction data into actionable intelligence.

### 🌐 Live Deployment
**[https://zorvyn-vault-zeta.vercel.app](https://zorvyn-vault-zeta.vercel.app)**

---

## 🚀 Key Features

### 1. Global Intelligence & Multi-Currency
- **Real-Time Conversion**: Native support for **INR (₹), USD ($), and EUR (€)**. Switch global context instantly to update all metrics, charts, and ledgers based on real-time parity.
- **Dynamic Formatting**: Automatic locale-aware currency formatting using the `Intl` API.

### 2. Multi-Page SaaS Architecture
- **Robust Navigation**: A standard collapsible sidebar layout with dedicated routes for deep-dive management.
- **Command Palette (⌘+K)**: A global search hub (simulated) for instant access to metrics, transactions, and system settings.
- **Route persistence**: Full browser history support and stateful navigation across sections.

### 3. Advanced Financial Views
- **Dashboard Hub**: A high-level nerve center featuring automated summary cards with **interactive sparklines**.
- **Deep Analytics**: Specialized charting for **Balance Trajectories** (Area Charts) and **Expenditure Velocity** (Bar Charts).
- **Virtual Assets**: A premium banking interface for managing **Glassmorphic Virtual Cards**, credit limits, and security protocols.
- **Enterprise Ledger**: A high-density transaction table with searchable, filterable, and exportable (PDF) audit logs.

### 4. Admin & Security
- **Atomic Role Switching**: Toggle between "Viewer" and "Admin" to unlock administrative tools, including manual transaction entries and system audit logs.
- **Audit Trails**: A dedicated activity feed tracking vault backups, role updates, and system-level events.

---

## 🎨 Design System

Zorvyn Vault utilizes a curated **"Indigo/Slate"** design palette implemented strictly with **Vanilla CSS**:
- **Glassmorphism**: Layered elevation with `backdrop-filter` and HSL-based semantic colors.
- **Motion-Driven UX**: Fluid transitions powered by `Framer Motion` for page loads and sidebar interactions.
- **Typography**: Leveraging the high-readability **"Outfit"** font family for a premium feel.

---

## 🛠️ Technical Stack

- **Core**: React 19 (via Vite)
- **Navigation**: React Router 7
- **Styling**: Modern CSS Variables & Responsive Grid Systems
- **Charts**: Recharts (with sparkline integration)
- **Icons**: Lucide React
- **Notifications**: Sonner (Rich, system-integrated toasts)
- **State**: React Context API synchronized with `localStorage` persistence.

---

## ⚡ Setup Instructions

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation
1. Clone or navigate to the project directory.
2. Install the enterprise dependencies:
   ```bash
   npm install
   ```
3. Launch the development server:
   ```bash
   npm run dev
   ```
4. Access the vault at `http://localhost:5173/`.

---

© 2026 Zorvyn Vault. Money never sleeps, but it should be tracked.
