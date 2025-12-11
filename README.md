# MyFinance Check

A polished, single-page personal finance cockpit built with vanilla HTML/CSS/JS. Everything runs in the browser—no backend required.

![Interface Preview](photos/max_profil.png)

## Overview
MyFinance Check gives a quick, visual snapshot of monthly finances, combining incomes, fixed expenses, and credit schedules into a clear dashboard. Profiles are stored locally; optional password protection and encrypted exports keep data private.

## Core Features
- Multi-profile support with avatars and optional profile passwords
- Base and display currency selection with auto FX refresh and offline fallbacks
- Income tracking (monthly, yearly, one-off) with date ranges
- Expense tracking with categories (rent, mobile, food, transport, insurance, other; monthly or one-off)
- Credit tracking with installments, interest, and remaining volume
- Summary KPIs plus doughnut, line, and bar charts powered by Chart.js
- 12-month forecast table showing income, expenses, credits, and savings trajectory
- Theme toggle (dark/light) and responsive layout

## Tech Stack
- HTML, CSS (`css/styles.css`), JavaScript (`js/app.js`)
- Chart.js for visualizations
- LocalStorage for persistence; optional password-based encryption (Web Crypto API)

## Project Structure
- `index.html` — application shell and layout
- `css/styles.css` — styling, themes, and layout system
- `js/app.js` — state management, profile logic, FX handling, charts, and rendering
- `photos/` — UI assets (includes `max_profil.png` demo screenshot)

## Data Model (per profile)
- `currency`, `displayCurrencyCode`, `currencies[]` with `rateToBase`
- `incomes[]`: `label`, `amount`, `frequency` (`monthly|yearly|once`), `currencyCode`, optional start/end dates
- `expenses[]`: category, label, amount, frequency (`monthly|once`), currencyCode, optional start/end
- `credits[]`: name, lender, startDate, monthlyRate, totalInstallments, interestRate, currencyCode
- Optional `avatarId`, `passwordHash`, `passwordSalt` for protected profiles

## Getting Started
Open `index.html` directly or serve the folder with any static server (e.g., `python -m http.server 8000`) and visit `http://localhost:8000`.

## Export / Import
- Plain JSON exports (`type: "plain-profile"`) for quick backups
- Encrypted exports (`type: "encrypted-profile"`, AES-GCM via Web Crypto) when a profile password is set

## License
No license is included by default. Add one if you plan to distribute or open-source the project.
