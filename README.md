# MyFinance Check

Your personal finance cockpit — clean, fast, and fully local.

MyFinance Check is a polished single‑page app built with vanilla HTML/CSS/JS. Track income, expenses, and credits; see instant monthly KPIs and a 12‑month outlook — all in your browser, with no backend.

Live demo: https://ultrich-ea2.github.io/Myfinance_check/

![MyFinance Check — preview](photos/max_profil.png)

## Why this exists
- **Clarity in one screen**: income, fixed costs, credit payments, and savings potential.
- **Local-first privacy**: profiles are stored in your browser (LocalStorage).
- **Practical forecasting**: see how the next 12 months evolve.

## Features
- Multiple profiles with avatar selection
- Optional profile password (used for encrypted export)
- Base + display currency, automatic FX refresh with offline fallback
- Incomes: monthly / yearly / one-time, optional start & end dates
- Expenses: categories, monthly or one-time, optional start & end dates
- Credits: installments, interest rate, remaining volume
- Charts (Chart.js): budget split, savings trend, remaining credit volume
- Monthly table: 12‑month forecast (income, expenses, credits, savings)
- Dark / light theme toggle, responsive layout

## Quick start

### Option 0 — use the hosted version
Open the live demo: https://ultrich-ea2.github.io/Myfinance_check/

### Option A — open locally
You can open `index.html` directly.

### Option B — run a tiny local server (recommended)
Some browsers apply stricter rules when opening files directly. A local server avoids that.

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## How to use
1. Create a **profile** (name + base currency).
2. Add your **currencies** (optional) and refresh exchange rates.
3. Add **income** entries (salary, side job, bonus, one‑offs).
4. Add **expenses** (rent, mobile, groceries, insurance, etc.).
5. Add **credits** (monthly rate, installments, interest).
6. Check the dashboard cards, charts, and the 12‑month table.

## Import / export (backups)
- Export a profile anytime as a JSON backup.
- If a profile password is set, exports can be **encrypted** (Web Crypto / AES‑GCM).

## Languages
The UI supports **English / French / German** via the in‑app language switch.

## Project structure
- `index.html` — UI layout
- `css/styles.css` — styles & themes
- `js/app.js` — state, calculations, charts, rendering, i18n
- `photos/` — assets (icons in `photos/icons/`, avatars in `photos/avatars/`)

## Privacy & data
- All data is stored locally in your browser (LocalStorage).
- Clearing site data or using a different browser/device will remove/separate local profiles.
- For long‑term backups, use export.


## License
UEA2
