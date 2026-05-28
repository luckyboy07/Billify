# 🧾 FreelanceFlow — Invoice & Contract Manager

A full-stack SaaS application for freelancers to manage clients, invoices, contracts, and payments. Built with Laravel, Vue 3, Inertia.js, and Tailwind CSS.

---

## ✨ Features

- **Client Management** — Create and manage clients with per-client currency support
- **Invoice Builder** — Dynamic line items with live total calculation, tax, and discount support
- **Invoice Lifecycle** — Draft → Sent → Paid / Overdue tracking with email notifications
- **PDF Export** — Branded invoice PDFs with your logo and footer
- **Shareable Invoice Links** — Public read-only invoice view, no login required
- **Payment Logging** — Track payments with method (Wise, bank transfer, GCash, etc.) and reference numbers
- **Contract Management** — Draft and send contracts with e-signature placeholder
- **Project Grouping** — Group invoices and contracts under projects per client
- **Earnings Dashboard** — Monthly revenue chart, overdue alerts, recent activity
- **Filament Admin Panel** — Admin user management and platform overview
- **Auto Invoice Numbering** — Sequential invoice numbers (e.g. `INV-2026-0001`)

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Backend | Laravel 11, Fortify, Spatie Permission |
| Frontend | Vue 3, TypeScript, Inertia.js, Pinia |
| Styling | Tailwind CSS |
| Admin Panel | Filament v3 |
| PDF Generation | barryvdh/laravel-dompdf |
| Testing | Pest |
| Auth | Laravel Fortify (session-based, SPA) |
| Routing | Wayfinder (type-safe Laravel routes) |
| CI | GitHub Actions (lint + tests) |

---

## 🔐 Authentication

Powered by **Laravel Fortify** with the following features enabled:

- Register / Login / Logout
- Email verification
- Password reset via email
- Two-factor authentication (2FA) via `TwoFactorAuthenticationRequest`
- Profile management (update name, email, password)
- Account deletion

**Roles** (via Spatie Laravel-Permission):
- `admin` — access to Filament admin panel
- `freelancer` — default role, data scoped to their own account

---

## 📁 Project Structure

```
app/
├── Actions/
│   └── Fortify/              # CreateNewUser, ResetUserPassword
├── Concerns/                 # PasswordValidationRules, ProfileValidationRules
├── Console/Commands/         # CheckOverdueInvoices (scheduled)
├── Http/
│   ├── Controllers/
│   │   ├── Settings/         # ProfileController, SecurityController
│   │   ├── ClientController.php
│   │   ├── InvoiceController.php
│   │   ├── InvoiceItemController.php
│   │   ├── PaymentController.php
│   │   └── ContractController.php
│   ├── Middleware/
│   │   ├── HandleAppearance.php
│   │   └── HandleInertiaRequests.php
│   └── Requests/
│       ├── Settings/         # ProfileUpdateRequest, PasswordUpdateRequest, etc.
│       ├── StoreInvoiceRequest.php
│       ├── StoreClientRequest.php
│       └── StorePaymentRequest.php
├── Models/
│   ├── User.php
│   ├── Client.php
│   ├── Project.php
│   ├── Invoice.php
│   ├── InvoiceItem.php
│   ├── Payment.php
│   └── Contract.php
├── Providers/
│   ├── AppServiceProvider.php
│   └── FortifyServiceProvider.php
└── Services/
    ├── InvoiceNumberService.php
    └── PdfService.php

resources/js/
├── Pages/
│   ├── Dashboard.vue
│   ├── Clients/
│   │   ├── Index.vue
│   │   └── Show.vue
│   ├── Invoices/
│   │   ├── Index.vue
│   │   ├── Create.vue
│   │   └── Show.vue
│   ├── Contracts/
│   │   ├── Index.vue
│   │   └── Create.vue
│   └── Settings/
│       ├── Profile.vue
│       └── Security.vue
├── Components/
│   ├── InvoiceBuilder.vue
│   ├── InvoiceStatusBadge.vue
│   ├── PaymentModal.vue
│   ├── EarningsChart.vue
│   ├── ClientCard.vue
│   └── CurrencySelector.vue
├── Stores/
│   ├── useInvoiceStore.ts
│   ├── useClientStore.ts
│   └── useAuthStore.ts
└── Composables/
    ├── useCurrency.ts
    └── useInvoiceTotal.ts

database/migrations/
├── ..._create_clients_table.php
├── ..._create_projects_table.php
├── ..._create_invoices_table.php
├── ..._create_invoice_items_table.php
├── ..._create_payments_table.php
├── ..._create_contracts_table.php
└── ..._add_freelancer_fields_to_users_table.php
```

---

## 🚀 Getting Started

### Prerequisites

- PHP 8.2+
- Composer
- Node.js 20+
- MySQL / PostgreSQL

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/freelanceflow.git
cd freelanceflow

# Install PHP dependencies
composer install

# Install Node dependencies
npm install

# Copy environment file and configure
cp .env.example .env
php artisan key:generate

# Run migrations and seeders
php artisan migrate --seed

# Start development servers
composer run dev
```

### Environment Variables

```env
APP_NAME=FreelanceFlow
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_DATABASE=freelanceflow

MAIL_MAILER=smtp
MAIL_FROM_ADDRESS=hello@freelanceflow.test

FILESYSTEM_DISK=local
```

---

## 🧪 Testing

This project uses **Pest** for testing.

```bash
# Run all tests
php artisan test

# Run with coverage
php artisan test --coverage

# Run a specific test file
php artisan test tests/Feature/InvoiceTest.php
```

---

## ⚙️ GitHub Actions

Two workflows are configured under `.github/workflows/`:

| Workflow | Trigger | Description |
|---|---|---|
| `lint.yml` | Push / PR | Runs Prettier + ESLint on JS/TS files |
| `tests.yml` | Push / PR | Runs Pest test suite |

---

## 🗓 Scheduled Commands

```bash
# Checks for overdue invoices and updates their status + sends notifications
php artisan invoices:check-overdue
```

Register in `routes/console.php`:

```php
Schedule::command('invoices:check-overdue')->dailyAt('08:00');
```

---

## 📄 License

MIT
