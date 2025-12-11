(() => {
  const STORAGE_KEY = "kreditDashboard_v2";
  const THEME_KEY = "kreditDashboard_theme";
  const FX_API_URL = "https://api.exchangerate.host/latest";

  const OFFLINE_EUR_RATES = {
    EUR: 1,
    USD: 0.93,
    GBP: 0.85,
    XAF: 0.00152,
    XOF: 0.00152,
    FCFA: 0.00152
  };

  const EXPENSE_CATEGORY_META = {
    rent: { label: "Miete", icon: "icon-expense-rent.svg" },
    mobile: { label: "Mobilfunk", icon: "icon-expense-mobile.svg" },
    food: { label: "Essen / Lebensmittel", icon: "icon-expense-food.svg" },
    transport: { label: "Transport", icon: "icon-expense-transport.svg" },
    insurance: { label: "Versicherung", icon: "icon-expense-insurance.svg" },
    other: { label: "Sonstiges", icon: "icon-expense-other.svg" }
  };

  const AVATAR_OPTIONS = [
    { file: "", label: "Kein Avatar" },
    { file: "avatar1.svg", label: "Ocean" },
    { file: "avatar2.svg", label: "Green" },
    { file: "avatar3.svg", label: "Sunset" },
    { file: "avatar4.svg", label: "Indigo" },
    { file: "avatar5.svg", label: "Rose" },
    { file: "avatar6.svg", label: "Fusion" }
  ];

  const state = {
    profiles: [],
    activeProfileId: null
  };

  const sessionUnlocked = new Set();
  const dom = {};
  const charts = {
    budgetPie: null,
    savingsLine: null,
    creditsBar: null
  };

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    cacheDom();
    setupAvatarPickers();
    loadTheme();
    loadState();
    state.activeProfileId = null;
    bindEvents();
    initCharts();
    render();
  }

  function cacheDom() {
    dom.profileForm = document.getElementById("profileForm");
    dom.profileNameInput = document.getElementById("profileNameInput");
    dom.profileCurrencySelect = document.getElementById("profileCurrencySelect");
    dom.profileAvatarId = document.getElementById("profileAvatarId");
    dom.profilePassword = document.getElementById("profilePassword");
    dom.profilePasswordConfirm = document.getElementById("profilePasswordConfirm");
    dom.profileList = document.getElementById("profileList");

    dom.avatarPickerFormGrid = document.getElementById("avatarPickerFormGrid");
    dom.avatarModal = document.getElementById("avatarModal");
    dom.avatarPickerModalGrid = document.getElementById("avatarPickerModalGrid");
    dom.avatarModalCloseBtn = document.getElementById("avatarModalCloseBtn");
    dom.avatarModalCancelBtn = document.getElementById("avatarModalCancelBtn");
    dom.changeAvatarBtn = document.getElementById("changeAvatarBtn");

    dom.activeProfileName = document.getElementById("activeProfileName");
    dom.activeProfileMeta = document.getElementById("activeProfileMeta");
    dom.exportProfileBtn = document.getElementById("exportProfileBtn");
    dom.deleteProfileBtn = document.getElementById("deleteProfileBtn");
    dom.importProfileBtn = document.getElementById("importProfileBtn");
    dom.importProfileInput = document.getElementById("importProfileInput");
    dom.themeToggleBtn = document.getElementById("themeToggleBtn");
    dom.themeToggleIcon = document.getElementById("themeToggleIcon");
    dom.displayCurrencySelect = document.getElementById("displayCurrencySelect");
    dom.setProfilePasswordBtn = document.getElementById("setProfilePasswordBtn");

    dom.summaryIncome = document.getElementById("summaryIncome");
    dom.summaryExpenses = document.getElementById("summaryExpenses");
    dom.summaryCredits = document.getElementById("summaryCredits");
    dom.summarySavings = document.getElementById("summarySavings");
    dom.summaryHealth = document.getElementById("summaryHealth");
    dom.summaryCumulative = document.getElementById("summaryCumulative");

    dom.currencyForm = document.getElementById("currencyForm");
    dom.currencyCode = document.getElementById("currencyCode");
    dom.currencyRate = document.getElementById("currencyRate");
    dom.currencyList = document.getElementById("currencyList");
    dom.refreshRatesBtn = document.getElementById("refreshRatesBtn");

    dom.incomeForm = document.getElementById("incomeForm");
    dom.incomeLabel = document.getElementById("incomeLabel");
    dom.incomeAmount = document.getElementById("incomeAmount");
    dom.incomeCurrency = document.getElementById("incomeCurrency");
    dom.incomeFrequency = document.getElementById("incomeFrequency");
    dom.incomeStartDate = document.getElementById("incomeStartDate");
    dom.incomeEndDate = document.getElementById("incomeEndDate");
    dom.incomeList = document.getElementById("incomeList");

    dom.expenseForm = document.getElementById("expenseForm");
    dom.expenseCategory = document.getElementById("expenseCategory");
    dom.expenseLabel = document.getElementById("expenseLabel");
    dom.expenseAmount = document.getElementById("expenseAmount");
    dom.expenseCurrency = document.getElementById("expenseCurrency");
    dom.expenseFrequency = document.getElementById("expenseFrequency");
    dom.expenseStartDate = document.getElementById("expenseStartDate");
    dom.expenseEndDate = document.getElementById("expenseEndDate");
    dom.expenseList = document.getElementById("expenseList");

    dom.creditForm = document.getElementById("creditForm");
    dom.creditName = document.getElementById("creditName");
    dom.creditLender = document.getElementById("creditLender");
    dom.creditStartDate = document.getElementById("creditStartDate");
    dom.creditMonthlyRate = document.getElementById("creditMonthlyRate");
    dom.creditInstallments = document.getElementById("creditInstallments");
    dom.creditInterestRate = document.getElementById("creditInterestRate");
    dom.creditCurrency = document.getElementById("creditCurrency");
    dom.creditList = document.getElementById("creditList");

    dom.budgetPieCanvas = document.getElementById("budgetPie");
    dom.savingsLineCanvas = document.getElementById("savingsLine");
    dom.creditsBarCanvas = document.getElementById("creditsBar");

    dom.monthlyTableBody = document.querySelector("#monthlyTable tbody");
  }

  function setupAvatarPickers() {
    if (dom.avatarPickerFormGrid) {
      buildAvatarGrid(dom.avatarPickerFormGrid);
    }
    if (dom.avatarPickerModalGrid) {
      buildAvatarGrid(dom.avatarPickerModalGrid);
    }
  }

  function buildAvatarGrid(container) {
    if (!container) return;
    container.innerHTML = "";
    AVATAR_OPTIONS.forEach(opt => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "avatar-picker__item";
      btn.dataset.avatar = opt.file || "";

      if (!opt.file) {
        const circle = document.createElement("div");
        circle.className = "avatar-picker__circle avatar-picker__circle--none";
        circle.textContent = "Ø";
        const label = document.createElement("span");
        label.textContent = "Kein";
        btn.appendChild(circle);
        btn.appendChild(label);
      } else {
        const img = document.createElement("img");
        img.src = `photos/${opt.file}`;
        img.alt = opt.label;
        const label = document.createElement("span");
        label.textContent = opt.label;
        btn.appendChild(img);
        btn.appendChild(label);
      }

      container.appendChild(btn);
    });
  }

  function markAvatarSelection(container, avatarFile) {
    if (!container) return;
    const items = container.querySelectorAll("[data-avatar]");
    const target = (avatarFile || "").trim();
    items.forEach(el => {
      if ((el.dataset.avatar || "") === target) {
        el.classList.add("avatar-picker__item--selected");
      } else {
        el.classList.remove("avatar-picker__item--selected");
      }
    });
  }

  function openAvatarModal(profile) {
    if (!dom.avatarModal) return;
    dom.avatarModal.hidden = false;
    markAvatarSelection(dom.avatarPickerModalGrid, profile.avatarId || "");
  }

  function closeAvatarModal() {
    if (!dom.avatarModal) return;
    dom.avatarModal.hidden = true;
  }

  function bindEvents() {
    dom.profileForm.addEventListener("submit", async e => {
      e.preventDefault();
      const name = dom.profileNameInput.value.trim();
      const currency = (dom.profileCurrencySelect.value || "EUR").toUpperCase();
      const avatarId = dom.profileAvatarId.value.trim() || null;
      const pw = dom.profilePassword.value;
      const pw2 = dom.profilePasswordConfirm.value;

      if (!name) return;
      if (!pw || pw.length < 4) {
        alert("Bitte ein Passwort mit mindestens 4 Zeichen setzen.");
        return;
      }
      if (pw !== pw2) {
        alert("Die beiden Passwörter stimmen nicht überein.");
        return;
      }

      const profile = createProfile(name, currency, avatarId);

      if (window.crypto && window.crypto.subtle) {
        await setProfilePassword(profile, pw);
      } else {
        profile.passwordHash = pw;
        profile.passwordSalt = null;
      }

      state.profiles.push(profile);
      state.activeProfileId = profile.id;
      sessionUnlocked.add(profile.id);

      dom.profileForm.reset();
      dom.profileCurrencySelect.value = currency;
      dom.profileAvatarId.value = "";
      markAvatarSelection(dom.avatarPickerFormGrid, "");
      saveState();
      render();
    });

    if (dom.avatarPickerFormGrid) {
      dom.avatarPickerFormGrid.addEventListener("click", e => {
        const btn = e.target.closest("[data-avatar]");
        if (!btn) return;
        const value = btn.dataset.avatar || "";
        dom.profileAvatarId.value = value;
        markAvatarSelection(dom.avatarPickerFormGrid, value);
      });
    }

    if (dom.changeAvatarBtn) {
      dom.changeAvatarBtn.addEventListener("click", () => {
        const profile = getActiveProfile();
        if (!profile) {
          alert("Bitte zuerst ein Profil auswählen.");
          return;
        }
        openAvatarModal(profile);
      });
    }

    if (dom.avatarModalCloseBtn) {
      dom.avatarModalCloseBtn.addEventListener("click", () => {
        closeAvatarModal();
      });
    }

    if (dom.avatarModalCancelBtn) {
      dom.avatarModalCancelBtn.addEventListener("click", () => {
        closeAvatarModal();
      });
    }

    if (dom.avatarModal) {
      dom.avatarModal.addEventListener("click", e => {
        if (e.target.classList.contains("modal__backdrop")) {
          closeAvatarModal();
        }
      });
    }

    if (dom.avatarPickerModalGrid) {
      dom.avatarPickerModalGrid.addEventListener("click", e => {
        const btn = e.target.closest("[data-avatar]");
        if (!btn) return;
        const profile = getActiveProfile();
        if (!profile) return;
        const value = btn.dataset.avatar || "";
        profile.avatarId = value || null;
        saveState();
        render();
        closeAvatarModal();
      });
    }

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        closeAvatarModal();
      }
    });

    dom.profileList.addEventListener("click", async e => {
      const button = e.target.closest("button[data-profile-id]");
      if (!button) return;
      const id = button.dataset.profileId;
      const profile = state.profiles.find(p => p.id === id);
      if (!profile) return;

      if (hasProfilePassword(profile) && !sessionUnlocked.has(id)) {
        const ok = await promptUnlockProfile(profile);
        if (!ok) return;
        sessionUnlocked.add(id);
      }

      state.activeProfileId = id;
      saveState();
      render();
    });

    if (dom.setProfilePasswordBtn) {
      dom.setProfilePasswordBtn.addEventListener("click", async () => {
        const profile = getActiveProfile();
        if (!profile) {
          alert("Bitte zuerst ein Profil auswählen.");
          return;
        }
        if (!window.crypto || !window.crypto.subtle) {
          alert("Dein Browser unterstützt keine sichere Passwortverschlüsselung. Es wird nur einfach gespeichert.");
        }
        const newPw = prompt("Neues Profil-Passwort eingeben (mind. 4 Zeichen):");
        if (!newPw) return;
        if (newPw.length < 4) {
          alert("Das Passwort ist zu kurz.");
          return;
        }
        const confirmPw = prompt("Bitte das Passwort zur Bestätigung erneut eingeben:");
        if (confirmPw !== newPw) {
          alert("Passwörter stimmen nicht überein.");
          return;
        }
        await setProfilePassword(profile, newPw);
        sessionUnlocked.add(profile.id);
        saveState();
        alert("Passwort wurde gesetzt/aktualisiert.");
        render();
      });
    }

    dom.exportProfileBtn.addEventListener("click", async () => {
      const profile = getActiveProfile();
      if (!profile) return;
      await exportProfile(profile);
    });

    dom.deleteProfileBtn.addEventListener("click", () => {
      const profile = getActiveProfile();
      if (!profile) return;
      const ok = confirm(`Profil "${profile.name}" und alle Daten wirklich löschen?`);
      if (!ok) return;
      state.profiles = state.profiles.filter(p => p.id !== profile.id);
      state.activeProfileId = state.profiles.length > 0 ? state.profiles[0].id : null;
      saveState();
      render();
    });

    if (dom.themeToggleBtn) {
      dom.themeToggleBtn.addEventListener("click", toggleTheme);
    }

    if (dom.displayCurrencySelect) {
      dom.displayCurrencySelect.addEventListener("change", () => {
        const profile = getActiveProfile();
        if (!profile) return;
        const code = dom.displayCurrencySelect.value || profile.currency || "EUR";
        profile.displayCurrencyCode = code.toUpperCase();
        saveState();
        render();
      });
    }

    if (dom.importProfileBtn && dom.importProfileInput) {
      dom.importProfileBtn.addEventListener("click", () => {
        dom.importProfileInput.click();
      });

      dom.importProfileInput.addEventListener("change", handleImportFile);
    }

    dom.currencyForm.addEventListener("submit", e => {
      e.preventDefault();
      const profile = getActiveProfile();
      if (!profile) {
        alert("Bitte zuerst ein Profil anlegen und auswählen.");
        return;
      }
      let code = dom.currencyCode.value.trim().toUpperCase();
      if (!code) return;

      upsertCurrency(profile, code);
      dom.currencyForm.reset();
      saveState();
      render();
      if (window.fetch) {
        refreshExchangeRates(profile).catch(err => console.error("Wechselkurse aktualisieren fehlgeschlagen:", err));
      }
    });

    dom.currencyList.addEventListener("click", e => {
      const btn = e.target.closest("button[data-currency-code]");
      if (!btn) return;
      const profile = getActiveProfile();
      if (!profile) return;
      const code = btn.dataset.currencyCode;
      if (code === profile.currency.toUpperCase()) {
        alert("Die Basiswährung kann nicht entfernt werden.");
        return;
      }
      profile.currencies = profile.currencies.filter(c => c.code !== code);
      saveState();
      render();
    });

    if (dom.refreshRatesBtn) {
      dom.refreshRatesBtn.addEventListener("click", () => {
        const profile = getActiveProfile();
        if (!profile) {
          alert("Bitte zuerst ein Profil anlegen.");
          return;
        }
        refreshExchangeRates(profile).catch(err => console.error("Wechselkurse aktualisieren fehlgeschlagen:", err));
      });
    }

    dom.incomeForm.addEventListener("submit", e => {
      e.preventDefault();
      const profile = getActiveProfile();
      if (!profile) {
        alert("Bitte zuerst ein Profil anlegen.");
        return;
      }
      const label = dom.incomeLabel.value.trim() || "Einnahme";
      const amount = parseFloat(dom.incomeAmount.value);
      const frequency = dom.incomeFrequency.value || "monthly";
      const currencyCode = dom.incomeCurrency.value || profile.currency || "EUR";
      const startDate = dom.incomeStartDate.value || null;
      const endDate = dom.incomeEndDate.value || null;
      if (!amount || amount <= 0) return;

      if (frequency === "once" && !startDate) {
        alert("Bitte ein Datum für die einmalige Einnahme angeben.");
        return;
      }

      profile.incomes.push({
        id: makeId("inc"),
        label,
        amount,
        frequency,
        currencyCode: currencyCode.toUpperCase(),
        startDate,
        endDate
      });

      dom.incomeForm.reset();
      dom.incomeFrequency.value = "monthly";
      saveState();
      render();
    });

    dom.incomeList.addEventListener("click", e => {
      const btn = e.target.closest("button[data-income-id]");
      if (!btn) return;
      const profile = getActiveProfile();
      if (!profile) return;
      const id = btn.dataset.incomeId;
      profile.incomes = profile.incomes.filter(i => i.id !== id);
      saveState();
      render();
    });

    dom.expenseForm.addEventListener("submit", e => {
      e.preventDefault();
      const profile = getActiveProfile();
      if (!profile) {
        alert("Bitte zuerst ein Profil anlegen.");
        return;
      }
      const category = dom.expenseCategory.value || "other";
      const label = dom.expenseLabel.value.trim();
      const amount = parseFloat(dom.expenseAmount.value);
      const currencyCode = dom.expenseCurrency.value || profile.currency || "EUR";
      const frequency = dom.expenseFrequency.value || "monthly";
      const startDate = dom.expenseStartDate.value || null;
      const endDate = dom.expenseEndDate.value || null;
      if (!amount || amount <= 0) return;

      if (frequency === "once" && !startDate) {
        alert("Bitte ein Datum für die einmalige Ausgabe angeben.");
        return;
      }

      profile.expenses.push({
        id: makeId("exp"),
        category,
        label,
        amount,
        currencyCode: currencyCode.toUpperCase(),
        frequency,
        startDate,
        endDate
      });

      dom.expenseForm.reset();
      dom.expenseCategory.value = "rent";
      dom.expenseFrequency.value = "monthly";
      saveState();
      render();
    });

    dom.expenseList.addEventListener("click", e => {
      const btn = e.target.closest("button[data-expense-id]");
      if (!btn) return;
      const profile = getActiveProfile();
      if (!profile) return;
      const id = btn.dataset.expenseId;
      profile.expenses = profile.expenses.filter(i => i.id !== id);
      saveState();
      render();
    });

    dom.creditForm.addEventListener("submit", e => {
      e.preventDefault();
      const profile = getActiveProfile();
      if (!profile) {
        alert("Bitte zuerst ein Profil anlegen.");
        return;
      }

      const name = dom.creditName.value.trim() || "Kredit";
      const lender = dom.creditLender.value.trim();
      const startDate = dom.creditStartDate.value;
      const monthlyRate = parseFloat(dom.creditMonthlyRate.value);
      const totalInstallments = parseInt(dom.creditInstallments.value, 10);
      const interestRate = parseFloat(dom.creditInterestRate.value) || 0;
      const currencyCode = dom.creditCurrency.value || profile.currency || "EUR";

      if (!startDate || !monthlyRate || monthlyRate <= 0 || !totalInstallments) return;

      profile.credits.push({
        id: makeId("cr"),
        name,
        lender,
        startDate,
        monthlyRate,
        totalInstallments,
        interestRate,
        currencyCode: currencyCode.toUpperCase()
      });

      dom.creditForm.reset();
      saveState();
      render();
    });

    dom.creditList.addEventListener("click", e => {
      const btn = e.target.closest("button[data-credit-id]");
      if (!btn) return;
      const profile = getActiveProfile();
      if (!profile) return;
      const id = btn.dataset.creditId;
      profile.credits = profile.credits.filter(c => c.id !== id);
      saveState();
      render();
    });
  }

  function loadTheme() {
    let theme = "dark";
    try {
      const stored = localStorage.getItem(THEME_KEY);
      if (stored === "light" || stored === "dark") theme = stored;
    } catch (e) {}
    applyTheme(theme);
  }

  function applyTheme(theme) {
    const isLight = theme === "light";
    document.body.classList.toggle("theme-light", isLight);
    if (dom.themeToggleIcon) {
      dom.themeToggleIcon.src = isLight
        ? "photos/icon-theme-dark.svg"
        : "photos/icon-theme-light.svg";
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
  }

  function toggleTheme() {
    const isLight = document.body.classList.contains("theme-light");
    applyTheme(isLight ? "dark" : "light");
  }

  function createProfile(name, currency, avatarId) {
    const raw = {
      name,
      currency,
      avatarId: avatarId || null,
      incomes: [],
      expenses: [],
      credits: [],
      currencies: [],
      displayCurrencyCode: currency,
      lastRatesUpdate: 0,
      passwordHash: null,
      passwordSalt: null
    };
    return normalizeProfile(raw, { keepId: false });
  }

  function getActiveProfile() {
    const p = state.profiles.find(p => p.id === state.activeProfileId) || null;
    if (!p) return null;
    if (hasProfilePassword(p) && !sessionUnlocked.has(p.id)) return null;
    return p;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (!data || !Array.isArray(data.profiles)) return;
      state.profiles = data.profiles.map(p => normalizeProfile(p, { keepId: true }));
      state.activeProfileId = data.activeProfileId || null;
    } catch (e) {
      console.error("Fehler beim Laden aus localStorage:", e);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          profiles: state.profiles,
          activeProfileId: state.activeProfileId
        })
      );
    } catch (e) {
      console.error("Fehler beim Speichern in localStorage:", e);
    }
  }

  function normalizeProfile(raw, { keepId } = {}) {
    const baseCurrency = (raw.currency || "EUR").toUpperCase();
    const displayCurrencyCode = (raw.displayCurrencyCode || raw.displayCurrency || baseCurrency).toUpperCase();

    const profile = {
      id: keepId && raw.id ? raw.id : makeId("p"),
      name: raw.name || "Profil",
      currency: baseCurrency,
      avatarId: raw.avatarId || null,
      displayCurrencyCode,
      lastRatesUpdate: typeof raw.lastRatesUpdate === "number" ? raw.lastRatesUpdate : 0,
      passwordHash: raw.passwordHash || null,
      passwordSalt: raw.passwordSalt || null,
      currencies: Array.isArray(raw.currencies)
        ? raw.currencies.map(c => {
            const code = (c.code || baseCurrency).toUpperCase();
            let rate = Number(c.rateToBase);
            if (!rate || rate <= 0 || (rate === 1 && code !== baseCurrency)) {
              rate = code === baseCurrency ? 1 : getOfflineRateToBase(baseCurrency, code);
            }
            return { code, rateToBase: rate };
          })
        : [],
      incomes: Array.isArray(raw.incomes)
        ? raw.incomes.map(inc => {
            const freq =
              inc.frequency === "yearly"
                ? "yearly"
                : inc.frequency === "once"
                ? "once"
                : "monthly";
            return {
              id: inc.id || makeId("inc"),
              label: inc.label || "Einnahme",
              amount: Number(inc.amount) || 0,
              frequency: freq,
              currencyCode: (inc.currencyCode || baseCurrency || "EUR").toUpperCase(),
              startDate: inc.startDate || null,
              endDate: inc.endDate || null
            };
          })
        : [],
      expenses: Array.isArray(raw.expenses)
        ? raw.expenses.map(exp => {
            const freq = exp.frequency === "once" ? "once" : "monthly";
            return {
              id: exp.id || makeId("exp"),
              category: exp.category || "other",
              label: exp.label || "",
              amount: Number(exp.amount) || 0,
              currencyCode: (exp.currencyCode || baseCurrency || "EUR").toUpperCase(),
              frequency: freq,
              startDate: exp.startDate || null,
              endDate: exp.endDate || null
            };
          })
        : [],
      credits: Array.isArray(raw.credits)
        ? raw.credits.map(cr => ({
            id: cr.id || makeId("cr"),
            name: cr.name || "Kredit",
            lender: cr.lender || "",
            startDate: cr.startDate || null,
            monthlyRate: Number(cr.monthlyRate) || 0,
            totalInstallments: Number(cr.totalInstallments) || 0,
            interestRate:
              cr.interestRate !== undefined && cr.interestRate !== null ? Number(cr.interestRate) : 0,
            currencyCode: (cr.currencyCode || baseCurrency || "EUR").toUpperCase()
          }))
        : []
    };

    ensureBaseCurrency(profile);
    ensureCurrenciesForUsedCodes(profile);
    return profile;
  }

  function ensureBaseCurrency(profile) {
    const base = profile.currency.toUpperCase();
    const existing = profile.currencies.find(c => c.code === base);
    if (!existing) {
      profile.currencies.unshift({ code: base, rateToBase: 1 });
    } else {
      existing.rateToBase = 1;
    }
  }

  function ensureCurrenciesForUsedCodes(profile) {
    const usedCodes = new Set();
    profile.incomes.forEach(i => usedCodes.add(i.currencyCode));
    profile.expenses.forEach(e => usedCodes.add(e.currencyCode));
    profile.credits.forEach(c => usedCodes.add(c.currencyCode));
    usedCodes.forEach(code => {
      const upper = (code || profile.currency).toUpperCase();
      if (!profile.currencies.some(c => c.code === upper)) {
        profile.currencies.push({
          code: upper,
          rateToBase: getOfflineRateToBase(profile.currency, upper)
        });
      }
    });
  }

  function render() {
    const profile = getActiveProfile();
    renderProfiles();
    renderHeader(profile);
    renderCurrencies(profile);
    renderSummary(profile);
    renderIncomes(profile);
    renderExpenses(profile);
    renderCredits(profile);
    renderMonthlyTable(profile);
    updateCharts(profile);
  }

  function renderProfiles() {
    dom.profileList.innerHTML = "";
    if (!state.profiles.length) {
      const li = document.createElement("li");
      li.className = "profile-list__empty";
      li.textContent = "Noch keine Profile. Lege links eins an.";
      dom.profileList.appendChild(li);
      return;
    }

    for (const p of state.profiles) {
      const li = document.createElement("li");
      li.className =
        "profile-list__item" +
        (p.id === state.activeProfileId ? " profile-list__item--active" : "");

      const button = document.createElement("button");
      button.type = "button";
      button.dataset.profileId = p.id;

      const avatar = document.createElement("div");
      avatar.className = "profile-avatar";
      const initial = (p.name || "?").trim().charAt(0).toUpperCase();

      if (p.avatarId) {
        const img = document.createElement("img");
        img.src = `photos/${p.avatarId}`;
        img.alt = p.name;
        avatar.appendChild(img);
      } else {
        avatar.textContent = initial;
      }

      const meta = document.createElement("div");
      meta.className = "profile-meta";

      const name = document.createElement("span");
      name.className = "profile-name";
      name.textContent = p.name;

      const sub = document.createElement("span");
      sub.className = "profile-sub";
      const lockInfo = hasProfilePassword(p) ? "mit Passwort" : "ohne Passwort";
      sub.textContent = `Basis: ${p.currency} • ${lockInfo}`;

      meta.appendChild(name);
      meta.appendChild(sub);

      button.appendChild(avatar);
      button.appendChild(meta);
      li.appendChild(button);
      dom.profileList.appendChild(li);
    }
  }

  function renderHeader(profile) {
    if (!profile) {
      dom.activeProfileName.textContent = "Kein Profil ausgewählt";
      dom.activeProfileMeta.textContent =
        "Wähle ein Profil links aus. Bei passwortgeschützten Profilen musst du das Passwort eingeben.";
      dom.exportProfileBtn.disabled = true;
      dom.deleteProfileBtn.disabled = true;
      if (dom.displayCurrencySelect) {
        dom.displayCurrencySelect.innerHTML = "";
      }
      if (dom.summaryCumulative) {
        dom.summaryCumulative.textContent = "Bis jetzt gespart: –";
      }
    } else {
      dom.activeProfileName.textContent = profile.name;
      const lockInfo = hasProfilePassword(profile)
        ? "passwortgeschützt (entsperrt)"
        : "ohne Passwort";
      dom.activeProfileMeta.textContent = `Basiswährung: ${
        profile.currency
      } • Anzeige: ${getDisplayCurrencyCode(profile)} • ${lockInfo}`;
      dom.exportProfileBtn.disabled = false;
      dom.deleteProfileBtn.disabled = false;
    }
  }

  function renderCurrencies(profile) {
    dom.currencyList.innerHTML = "";
    const selects = [
      dom.incomeCurrency,
      dom.expenseCurrency,
      dom.creditCurrency,
      dom.displayCurrencySelect
    ];
    selects.forEach(s => {
      if (s) s.innerHTML = "";
    });

    if (!profile) return;

    profile.currencies.forEach(cur => {
      const isBase = cur.code === profile.currency.toUpperCase();
      const item = document.createElement("div");
      item.className = "item";

      const icon = document.createElement("div");
      icon.className = "item__icon";
      icon.appendChild(createIconImg("photos/icon-currency.svg", "Währung"));

      const body = document.createElement("div");
      body.className = "item__body";

      const title = document.createElement("div");
      title.className = "item__title";
      title.textContent = isBase ? `${cur.code} (Basis)` : cur.code;

      const meta = document.createElement("div");
      meta.className = "item__meta";
      meta.textContent =
        cur.rateToBase === 1 && isBase
          ? "1 Basiswährung"
          : `1 ${cur.code} ≈ ${cur.rateToBase.toFixed(4)} ${profile.currency}`;

      body.appendChild(title);
      body.appendChild(meta);

      const amount = document.createElement("div");
      amount.className = "item__amount";
      amount.textContent = isBase ? "Basis" : "Auto-Kurs";

      const remove = document.createElement("button");
      remove.className = "item__remove";
      remove.type = "button";
      remove.dataset.currencyCode = cur.code;
      remove.textContent = isBase ? "-" : "Entfernen";
      if (isBase) {
        remove.disabled = true;
        remove.style.opacity = "0.4";
      }

      item.appendChild(icon);
      item.appendChild(body);
      item.appendChild(amount);
      item.appendChild(remove);
      dom.currencyList.appendChild(item);
    });

    const codes = profile.currencies.map(c => c.code);
    const displayCode = getDisplayCurrencyCode(profile);

    const fillSelect = (select, defaultCode) => {
      if (!select) return;
      codes.forEach(code => {
        const opt = document.createElement("option");
        opt.value = code;
        opt.textContent = code;
        if (code === defaultCode) {
          opt.selected = true;
        }
        select.appendChild(opt);
      });
    };

    fillSelect(dom.incomeCurrency, profile.currency.toUpperCase());
    fillSelect(dom.expenseCurrency, profile.currency.toUpperCase());
    fillSelect(dom.creditCurrency, profile.currency.toUpperCase());
    fillSelect(dom.displayCurrencySelect, displayCode);

    maybeAutoUpdateRates(profile);
  }

  function renderSummary(profile) {
    if (!profile) {
      dom.summaryIncome.textContent = "–";
      dom.summaryExpenses.textContent = "–";
      dom.summaryCredits.textContent = "–";
      dom.summarySavings.textContent = "–";
      dom.summaryHealth.textContent = "–";
      dom.summaryHealth.className = "summary-card__badge";
      if (dom.summaryCumulative) {
        dom.summaryCumulative.textContent = "Bis jetzt gespart: –";
      }
      return;
    }

    const monthlyIncome = calcMonthlyIncome(profile);
    const monthlyExpenses = calcMonthlyExpenses(profile);
    const monthlyCredits = calcMonthlyCredit(profile, new Date());
    const savings = monthlyIncome - monthlyExpenses - monthlyCredits;

    dom.summaryIncome.textContent = formatBaseAsDisplay(profile, monthlyIncome);
    dom.summaryExpenses.textContent = formatBaseAsDisplay(profile, monthlyExpenses);
    dom.summaryCredits.textContent = formatBaseAsDisplay(profile, monthlyCredits);
    dom.summarySavings.textContent = formatBaseAsDisplay(profile, savings);

    const cumulative = calcCumulativeSavings(profile);
    if (dom.summaryCumulative) {
      dom.summaryCumulative.textContent =
        "Bis jetzt gespart: " + formatBaseAsDisplay(profile, cumulative);
    }

    let badgeText = "";
    let badgeClass = "summary-card__badge";

    if (monthlyIncome <= 0) {
      badgeText = "Bitte Einnahmen eintragen.";
    } else {
      const debtRatio = monthlyIncome > 0 ? (monthlyCredits / monthlyIncome) * 100 : 0;
      const savingsRate =
        monthlyIncome > 0 ? (Math.max(0, savings) / monthlyIncome) * 100 : 0;

      if (savings < 0) {
        badgeText = "Defizit – Ausgaben sind höher als Einnahmen.";
        badgeClass += " badge--bad";
      } else if (debtRatio > 40) {
        badgeText = `Schuldenquote hoch (${debtRatio.toFixed(1)} %)`;
        badgeClass += " badge--warn";
      } else if (savingsRate >= 20) {
        badgeText = `Sehr gesundes Sparlevel (${savingsRate.toFixed(1)} %)`;
        badgeClass += " badge--good";
      } else {
        badgeText = `OK, Sparquote ${savingsRate.toFixed(1)} %`;
        badgeClass += " badge--warn";
      }
    }

    dom.summaryHealth.textContent = badgeText;
    dom.summaryHealth.className = badgeClass;
  }

  function renderIncomes(profile) {
    dom.incomeList.innerHTML = "";
    if (!profile || !profile.incomes.length) {
      const p = document.createElement("p");
      p.className = "muted small";
      p.textContent = "Noch keine Einnahmen erfasst.";
      dom.incomeList.appendChild(p);
      return;
    }

    profile.incomes.forEach(inc => {
      const item = document.createElement("div");
      item.className = "item";

      const icon = document.createElement("div");
      icon.className = "item__icon";
      icon.appendChild(createIconImg("photos/icon-income.svg", "Einnahme"));

      const body = document.createElement("div");
      body.className = "item__body";

      const title = document.createElement("div");
      title.className = "item__title";
      title.textContent = inc.label || "Einnahme";

      const meta = document.createElement("div");
      meta.className = "item__meta";
      const rate = getCurrencyRate(profile, inc.currencyCode);
      const basePerMonth =
        (Number(inc.amount) || 0) *
        rate *
        (inc.frequency === "yearly" ? 1 / 12 : 1);
      const freqLabel =
        inc.frequency === "yearly"
          ? "jährlich"
          : inc.frequency === "once"
          ? "einmalig"
          : "monatlich";
      meta.textContent = `${freqLabel} • ${inc.currencyCode} • ≈ ${formatBaseAsDisplay(
        profile,
        basePerMonth
      )}/Monat (akt. Anzeige)`;

      body.appendChild(title);
      body.appendChild(meta);

      const amount = document.createElement("div");
      amount.className = "item__amount";
      amount.textContent = formatCurrency(inc.amount, inc.currencyCode);

      const remove = document.createElement("button");
      remove.className = "item__remove";
      remove.type = "button";
      remove.dataset.incomeId = inc.id;
      remove.textContent = "Entfernen";

      const startStr = formatDateShort(inc.startDate);
      const endStr = formatDateShort(inc.endDate);
      item.title =
        `Einnahme: ${inc.label}\n` +
        `Betrag: ${formatCurrency(inc.amount, inc.currencyCode)}\n` +
        `Rhythmus: ${freqLabel}\n` +
        `Start: ${startStr}\n` +
        `Ende: ${endStr}`;

      item.appendChild(icon);
      item.appendChild(body);
      item.appendChild(amount);
      item.appendChild(remove);
      dom.incomeList.appendChild(item);
    });
  }

  function renderExpenses(profile) {
    dom.expenseList.innerHTML = "";
    if (!profile || !profile.expenses.length) {
      const p = document.createElement("p");
      p.className = "muted small";
      p.textContent = "Noch keine Ausgaben erfasst. Trage Miete, Handy, Essen usw. ein.";
      dom.expenseList.appendChild(p);
      return;
    }

    profile.expenses.forEach(exp => {
      const metaCat = EXPENSE_CATEGORY_META[exp.category] || EXPENSE_CATEGORY_META.other;

      const item = document.createElement("div");
      item.className = "item";

      const icon = document.createElement("div");
      icon.className = "item__icon";
      icon.appendChild(
        createIconImg(`photos/${metaCat.icon}`, metaCat.label)
      );

      const body = document.createElement("div");
      body.className = "item__body";

      const title = document.createElement("div");
      title.className = "item__title";
      title.textContent = exp.label || metaCat.label;

      const meta = document.createElement("div");
      meta.className = "item__meta";
      const rate = getCurrencyRate(profile, exp.currencyCode);
      const basePerMonth = (Number(exp.amount) || 0) * rate;
      const freqLabel = exp.frequency === "once" ? "einmalig" : "monatlich";

      meta.textContent = `${metaCat.label} • ${freqLabel} • ${
        exp.currencyCode
      } • ≈ ${formatBaseAsDisplay(profile, basePerMonth)}/Monat (akt. Anzeige)`;

      body.appendChild(title);
      body.appendChild(meta);

      const amount = document.createElement("div");
      amount.className = "item__amount";
      amount.textContent = formatCurrency(exp.amount, exp.currencyCode);

      const remove = document.createElement("button");
      remove.className = "item__remove";
      remove.type = "button";
      remove.dataset.expenseId = exp.id;
      remove.textContent = "Entfernen";

      const startStr = formatDateShort(exp.startDate);
      const endStr = formatDateShort(exp.endDate);
      item.title =
        `Ausgabe: ${exp.label || metaCat.label}\n` +
        `Betrag: ${formatCurrency(exp.amount, exp.currencyCode)}\n` +
        `Kategorie: ${metaCat.label}\n` +
        `Rhythmus: ${freqLabel}\n` +
        `Start: ${startStr}\n` +
        `Ende: ${endStr}`;

      item.appendChild(icon);
      item.appendChild(body);
      item.appendChild(amount);
      item.appendChild(remove);
      dom.expenseList.appendChild(item);
    });
  }

  function renderCredits(profile) {
    dom.creditList.innerHTML = "";
    if (!profile || !profile.credits.length) {
      const p = document.createElement("p");
      p.className = "muted small";
      p.textContent = "Noch keine Kredite erfasst.";
      dom.creditList.appendChild(p);
      return;
    }

    const now = new Date();

    profile.credits.forEach(cr => {
      const stats = getCreditStats(cr, now);

      const item = document.createElement("div");
      item.className = "item item--credit";

      const icon = document.createElement("div");
      icon.className = "item__icon";
      icon.appendChild(createIconImg("photos/icon-credit.svg", "Kredit"));

      const body = document.createElement("div");
      body.className = "item__body";

      const title = document.createElement("div");
      title.className = "item__title";
      title.textContent = cr.name || "Kredit";

      const meta = document.createElement("div");
      meta.className = "item__meta";
      const lender = cr.lender || "unbekannte Bank";
      meta.textContent = `${lender} • Start ${
        formatMonthYear(cr.startDate) || "–"
      } • Rest: ${stats.remainingInstallments} Raten bis ${formatMonthYear(
        stats.endDate
      )}`;

      body.appendChild(title);
      body.appendChild(meta);

      const amount = document.createElement("div");
      amount.className = "item__amount";
      const totalInterestStr =
        stats.totalInterest > 0
          ? `<br><small>Zinskosten gesamt: ${formatCurrency(
              stats.totalInterest,
              cr.currencyCode
            )}</small>`
          : "";
      amount.innerHTML = `
        <div>${formatCurrency(cr.monthlyRate, cr.currencyCode)} / Monat</div>
        <small>Restvolumen: ${formatCurrency(
          stats.remainingVolume,
          cr.currencyCode
        )}${totalInterestStr}</small>
      `;

      const remove = document.createElement("button");
      remove.className = "item__remove";
      remove.type = "button";
      remove.dataset.creditId = cr.id;
      remove.textContent = "Entfernen";

      const startStr = formatDateShort(cr.startDate);
      const endStr = formatDateShort(stats.endDate);
      item.title =
        `Kredit: ${cr.name}\n` +
        `Bank: ${lender}\n` +
        `Rate: ${formatCurrency(cr.monthlyRate, cr.currencyCode)}\n` +
        `Raten gesamt: ${cr.totalInstallments}\n` +
        `Zins p.a.: ${(cr.interestRate || 0).toFixed(2)} %\n` +
        `Start: ${startStr}\n` +
        `Ende: ${endStr}\n` +
        `Restvolumen: ${formatCurrency(stats.remainingVolume, cr.currencyCode)}`;

      item.appendChild(icon);
      item.appendChild(body);
      item.appendChild(amount);
      item.appendChild(remove);
      dom.creditList.appendChild(item);
    });
  }

  function renderMonthlyTable(profile) {
    dom.monthlyTableBody.innerHTML = "";
    if (!profile) return;

    const months = getNextMonths(12);
    if (!months.length) return;

    const firstMonthDate = months[0].date;
    const prevMonthDate = new Date(
      firstMonthDate.getFullYear(),
      firstMonthDate.getMonth() - 1,
      1
    );
    let cumulative = calcCumulativeSavingsUntil(profile, prevMonthDate);

    months.forEach(m => {
      const income = calcMonthlyIncome(profile, m.date);
      const baseExpenses = calcMonthlyExpenses(profile, m.date);
      const credit = calcMonthlyCredit(profile, m.date);
      const totalExpenses = baseExpenses + credit;
      const savings = income - totalExpenses;
      cumulative += savings;

      const tr = document.createElement("tr");
      if (savings < 0) tr.classList.add("row--negative");

      const tdMonth = document.createElement("td");
      tdMonth.textContent = m.label;

      const tdCredit = document.createElement("td");
      tdCredit.textContent = formatBaseAsDisplay(profile, credit);

      const tdBase = document.createElement("td");
      tdBase.textContent = formatBaseAsDisplay(profile, baseExpenses);

      const tdTotal = document.createElement("td");
      tdTotal.textContent = formatBaseAsDisplay(profile, totalExpenses);

      const tdSavings = document.createElement("td");
      tdSavings.textContent = formatBaseAsDisplay(profile, savings);

      const tdStatus = document.createElement("td");
      tdStatus.textContent = savings < 0 ? "Defizit" : "Plus";

      tr.appendChild(tdMonth);
      tr.appendChild(tdCredit);
      tr.appendChild(tdBase);
      tr.appendChild(tdTotal);
      tr.appendChild(tdSavings);
      tr.appendChild(tdStatus);

      tr.title =
        `Kumulative Ersparnis bis inkl. ${m.fullLabel}: ` +
        formatBaseAsDisplay(profile, cumulative);

      dom.monthlyTableBody.appendChild(tr);
    });
  }

  function getOfflineRateToBase(baseCode, code) {
    const base = (baseCode || "EUR").toUpperCase();
    const c = (code || base).toUpperCase();
    if (c === base) return 1;
    const eurCode = OFFLINE_EUR_RATES[c];
    const eurBase = OFFLINE_EUR_RATES[base];
    if (!eurCode || !eurBase) return 1;
    return eurCode / eurBase;
  }

  function getCurrencyRate(profile, code) {
    const curCode = (code || profile.currency || "EUR").toUpperCase();
    const entry = profile.currencies.find(c => c.code === curCode);
    return entry ? Number(entry.rateToBase) || 1 : 1;
  }

  function upsertCurrency(profile, code, rateToBase) {
    const upper = (code || profile.currency).toUpperCase();
    const isBase = upper === profile.currency.toUpperCase();
    const existing = profile.currencies.find(c => c.code === upper);
    const effectiveRate = isBase
      ? 1
      : typeof rateToBase === "number" && rateToBase > 0
      ? rateToBase
      : getOfflineRateToBase(profile.currency, upper);

    if (existing) {
      existing.rateToBase = effectiveRate;
    } else {
      profile.currencies.push({ code: upper, rateToBase: effectiveRate });
    }
  }

  function maybeAutoUpdateRates(profile) {
    if (!profile || !window.fetch) return;
    const now = Date.now();
    const last = typeof profile.lastRatesUpdate === "number" ? profile.lastRatesUpdate : 0;
    const minInterval = 6 * 60 * 60 * 1000;
    if (now - last < minInterval) return;
    refreshExchangeRates(profile).catch(err =>
      console.error("Wechselkurse aktualisieren fehlgeschlagen:", err)
    );
  }

  async function refreshExchangeRates(profile) {
    if (!profile || !window.fetch) return;
    const base = profile.currency.toUpperCase();
    const codes = profile.currencies
      .map(c => c.code.toUpperCase())
      .filter(code => code !== base);

    if (!codes.length) return;

    const symbols = codes.join(",");
    const url = `${FX_API_URL}?base=${encodeURIComponent(
      base
    )}&symbols=${symbols}`;

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (!data || !data.rates) return;

      profile.currencies.forEach(cur => {
        if (cur.code.toUpperCase() === base) {
          cur.rateToBase = 1;
          return;
        }
        const r = data.rates[cur.code.toUpperCase()];
        if (typeof r === "number" && r > 0) {
          cur.rateToBase = 1 / r;
        }
      });

      profile.lastRatesUpdate = Date.now();
      saveState();
      render();
    } catch (e) {
      console.error("Fehler beim Laden der Wechselkurse:", e);
    }
  }

  function isOnceInMonth(startDateLike, monthDate) {
    if (!startDateLike) return false;
    const d = new Date(startDateLike);
    if (isNaN(d)) return false;
    return (
      d.getFullYear() === monthDate.getFullYear() &&
      d.getMonth() === monthDate.getMonth()
    );
  }

  function isInMonthRange(startLike, endLike, monthDate) {
    let start = startLike ? new Date(startLike) : null;
    let end = endLike ? new Date(endLike) : null;
    if (start && isNaN(start)) start = null;
    if (end && isNaN(end)) end = null;
    if (start && compareMonth(start, monthDate) > 0) return false;
    if (end && compareMonth(end, monthDate) < 0) return false;
    return true;
  }

  function calcMonthlyIncome(profile, monthDate) {
    if (!profile) return 0;
    const date = monthDate || new Date();
    return profile.incomes.reduce((sum, inc) => {
      const amount = Number(inc.amount) || 0;
      if (amount <= 0) return sum;
      const rate = getCurrencyRate(profile, inc.currencyCode);
      const freq =
        inc.frequency === "yearly"
          ? "yearly"
          : inc.frequency === "once"
          ? "once"
          : "monthly";

      if (freq === "once") {
        if (!isOnceInMonth(inc.startDate, date)) return sum;
        return sum + amount * rate;
      }

      if (!isInMonthRange(inc.startDate, inc.endDate, date)) return sum;
      const factor = freq === "yearly" ? 1 / 12 : 1;
      return sum + amount * factor * rate;
    }, 0);
  }

  function calcMonthlyExpenses(profile, monthDate) {
    if (!profile) return 0;
    const date = monthDate || new Date();
    return profile.expenses.reduce((sum, exp) => {
      const amount = Number(exp.amount) || 0;
      if (amount <= 0) return sum;
      const rate = getCurrencyRate(profile, exp.currencyCode);
      const freq = exp.frequency === "once" ? "once" : "monthly";

      if (freq === "once") {
        if (!isOnceInMonth(exp.startDate, date)) return sum;
        return sum + amount * rate;
      }

      if (!isInMonthRange(exp.startDate, exp.endDate, date)) return sum;
      return sum + amount * rate;
    }, 0);
  }

  function calcMonthlyCredit(profile, monthDate) {
    if (!profile) return 0;
    const date = monthDate || new Date();
    return profile.credits.reduce((sum, cr) => {
      const start = new Date(cr.startDate);
      if (isNaN(start)) return sum;
      const diff = monthsDiff(start, date);
      const total = Number(cr.totalInstallments) || 0;
      if (diff >= 0 && diff < total) {
        const rateToBase = getCurrencyRate(profile, cr.currencyCode);
        return sum + (Number(cr.monthlyRate) || 0) * rateToBase;
      }
      return sum;
    }, 0);
  }

  function getCreditStats(cr, referenceDate) {
    const start = new Date(cr.startDate);
    const now = referenceDate || new Date();
    const n = Number(cr.totalInstallments) || 0;
    const P = Number(cr.monthlyRate) || 0;
    const annualInterest = Number(cr.interestRate) || 0;
    const r = annualInterest > 0 ? annualInterest / 100 / 12 : 0;

    if (isNaN(start) || n <= 0 || P <= 0) {
      return {
        remainingInstallments: n,
        remainingVolume: P * n,
        endDate: null,
        principal: P * n,
        totalInterest: 0
      };
    }

    let principal;
    if (r > 0) {
      const pow = Math.pow(1 + r, -n);
      principal = (P * (1 - pow)) / r;
    } else {
      principal = P * n;
    }

    const totalPayable = P * n;
    const totalInterest = Math.max(0, totalPayable - principal);

    const monthsPassedRaw = monthsDiff(start, now);
    const monthsPassed = Math.max(0, Math.min(n, monthsPassedRaw));
    const remainingInstallments = Math.max(0, n - monthsPassed);

    let remainingPrincipal;
    if (r > 0) {
      const powK = Math.pow(1 + r, monthsPassed);
      remainingPrincipal = principal * powK - P * ((powK - 1) / r);
    } else {
      remainingPrincipal = principal - P * monthsPassed;
    }
    remainingPrincipal = Math.max(0, remainingPrincipal);

    const remainingVolume = remainingInstallments * P;

    const endDate =
      n > 0
        ? new Date(start.getFullYear(), start.getMonth() + n - 1, 1)
        : null;

    return {
      remainingInstallments,
      remainingVolume,
      endDate,
      principal,
      totalInterest
    };
  }

  function getEarliestFinanceDate(profile) {
    const dates = [];
    const add = dLike => {
      if (!dLike) return;
      const d = new Date(dLike);
      if (isNaN(d)) return;
      dates.push(d);
    };
    profile.incomes.forEach(i => add(i.startDate));
    profile.expenses.forEach(e => add(e.startDate));
    profile.credits.forEach(c => add(c.startDate));
    if (!dates.length) return null;
    let min = dates[0];
    for (let i = 1; i < dates.length; i++) {
      if (dates[i] < min) min = dates[i];
    }
    return min;
  }

  function calcCumulativeSavingsUntil(profile, endMonthDateInclusive) {
    if (!profile || !endMonthDateInclusive) return 0;
    const earliest = getEarliestFinanceDate(profile);
    if (!earliest) return 0;

    const start = new Date(earliest.getFullYear(), earliest.getMonth(), 1);
    const end = new Date(
      endMonthDateInclusive.getFullYear(),
      endMonthDateInclusive.getMonth(),
      1
    );

    if (compareMonth(end, start) < 0) return 0;

    let total = 0;
    let current = new Date(start);

    while (compareMonth(current, end) <= 0) {
      const inc = calcMonthlyIncome(profile, current);
      const exp = calcMonthlyExpenses(profile, current);
      const cred = calcMonthlyCredit(profile, current);
      total += inc - exp - cred;
      current = new Date(current.getFullYear(), current.getMonth() + 1, 1);
    }

    return total;
  }

  function calcCumulativeSavings(profile) {
    if (!profile) return 0;
    const now = new Date();
    return calcCumulativeSavingsUntil(profile, now);
  }

  function getNextMonths(count) {
    const out = [];
    const now = new Date();
    for (let i = 0; i < count; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
      const label = d.toLocaleDateString("de-DE", { month: "short" });
      const fullLabel = d.toLocaleDateString("de-DE", {
        month: "short",
        year: "2-digit"
      });
      out.push({ date: d, label, fullLabel });
    }
    return out;
  }

  function monthsDiff(d1, d2) {
    return (d2.getFullYear() - d1.getFullYear()) * 12 + (d2.getMonth() - d1.getMonth());
  }

  function compareMonth(d1, d2) {
    const y1 = d1.getFullYear();
    const m1 = d1.getMonth();
    const y2 = d2.getFullYear();
    const m2 = d2.getMonth();
    if (y1 < y2 || (y1 === y2 && m1 < m2)) return -1;
    if (y1 === y2 && m1 === m2) return 0;
    return 1;
  }

  function initCharts() {
    if (!window.Chart) {
      console.warn("Chart.js nicht geladen.");
      return;
    }

    charts.budgetPie = new Chart(dom.budgetPieCanvas, {
      type: "doughnut",
      data: {
        labels: ["Kredite", "Fixkosten", "Ersparnis"],
        datasets: [
          {
            data: [0, 0, 0],
            backgroundColor: ["#f97373", "#38bdf8", "#4ade80"],
            borderWidth: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "60%",
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              color: "#e5e7eb",
              boxWidth: 12
            }
          }
        }
      }
    });

    charts.savingsLine = new Chart(dom.savingsLineCanvas, {
      type: "line",
      data: {
        labels: [],
        datasets: [
          {
            label: "Ersparnis",
            data: [],
            borderWidth: 2,
            borderColor: "#4ade80",
            fill: false,
            pointRadius: 3,
            pointHoverRadius: 4,
            tension: 0.35
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          x: {
            ticks: {
              color: "#9ca3af"
            },
            grid: {
              color: "rgba(30, 64, 175, 0.4)"
            }
          },
          y: {
            ticks: {
              color: "#9ca3af"
            },
            grid: {
              color: "rgba(30, 64, 175, 0.35)"
            }
          }
        }
      }
    });

    charts.creditsBar = new Chart(dom.creditsBarCanvas, {
      type: "bar",
      data: {
        labels: [],
        datasets: [
          {
            label: "Restvolumen (Anzeige)",
            data: [],
            borderRadius: 12,
            backgroundColor: "#38bdf8"
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          x: {
            ticks: { color: "#9ca3af" },
            grid: { display: false }
          },
          y: {
            ticks: { color: "#9ca3af" },
            grid: { color: "rgba(30, 64, 175, 0.4)" }
          }
        }
      }
    });
  }

  function updateCharts(profile) {
    if (!charts.budgetPie || !charts.savingsLine || !charts.creditsBar) return;

    if (!profile) {
      charts.budgetPie.data.datasets[0].data = [0, 0, 0];
      charts.budgetPie.update();

      charts.savingsLine.data.labels = [];
      charts.savingsLine.data.datasets[0].data = [];
      charts.savingsLine.update();

      charts.creditsBar.data.labels = [];
      charts.creditsBar.data.datasets[0].data = [];
      charts.creditsBar.update();
      return;
    }

    const displayRate = getDisplayRate(profile);

    const monthlyIncome = calcMonthlyIncome(profile);
    const monthlyExpenses = calcMonthlyExpenses(profile);
    const monthlyCreditsNow = calcMonthlyCredit(profile, new Date());
    const savingsNow = monthlyIncome - monthlyExpenses - monthlyCreditsNow;

    charts.budgetPie.data.datasets[0].data = [
      round2(monthlyCreditsNow / displayRate),
      round2(monthlyExpenses / displayRate),
      round2(Math.max(0, savingsNow) / displayRate)
    ];
    charts.budgetPie.update();

    const months = getNextMonths(12);
    const labels = months.map(m => m.label);
    const savingsData = months.map(m => {
      const inc = calcMonthlyIncome(profile, m.date);
      const exp = calcMonthlyExpenses(profile, m.date);
      const cred = calcMonthlyCredit(profile, m.date);
      const s = inc - exp - cred;
      return round2(s / displayRate);
    });

    charts.savingsLine.data.labels = labels;
    charts.savingsLine.data.datasets[0].data = savingsData;
    charts.savingsLine.update();

    const now = new Date();
    const creditLabels = [];
    const creditData = [];
    profile.credits.forEach(cr => {
      const stats = getCreditStats(cr, now);
      const rateToBase = getCurrencyRate(profile, cr.currencyCode);
      const baseRemaining = stats.remainingVolume * rateToBase;
      creditLabels.push(cr.name || "Kredit");
      creditData.push(round2(baseRemaining / displayRate));
    });

    charts.creditsBar.data.labels = creditLabels;
    charts.creditsBar.data.datasets[0].data = creditData;
    charts.creditsBar.update();
  }

  function hasProfilePassword(profile) {
    return (
      !!profile &&
      typeof profile.passwordHash === "string" &&
      profile.passwordHash.length > 0 &&
      typeof profile.passwordSalt === "string" &&
      profile.passwordSalt.length > 0
    );
  }

  async function setProfilePassword(profile, password) {
    if (!window.crypto || !window.crypto.subtle) {
      profile.passwordHash = password;
      profile.passwordSalt = null;
      return;
    }
    const { saltBase64, hashBase64 } = await derivePasswordHash(password);
    profile.passwordSalt = saltBase64;
    profile.passwordHash = hashBase64;
  }

  async function verifyProfilePassword(profile, password) {
    if (!hasProfilePassword(profile)) return true;
    if (!window.crypto || !window.crypto.subtle) {
      return profile.passwordHash === password;
    }
    const { hashBase64 } = await derivePasswordHash(
      password,
      profile.passwordSalt
    );
    return hashBase64 === profile.passwordHash;
  }

  async function promptUnlockProfile(profile) {
    if (!hasProfilePassword(profile)) return true;
    const pw = prompt(
      `Profil "${profile.name}" ist passwortgeschützt.\nBitte das Profil-Passwort eingeben:`
    );
    if (pw === null) return false;
    const ok = await verifyProfilePassword(profile, pw);
    if (!ok) {
      alert("Passwort ist falsch.");
      return false;
    }
    return true;
  }

  async function derivePasswordHash(password, saltBase64) {
    const enc = new TextEncoder();
    let saltBytes;
    if (saltBase64) {
      saltBytes = base64ToBytes(saltBase64);
    } else {
      saltBytes = getRandomBytes(16);
    }

    const keyMaterial = await crypto.subtle.importKey(
      "raw",
      enc.encode(password),
      { name: "PBKDF2" },
      false,
      ["deriveBits"]
    );

    const bits = await crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        salt: saltBytes,
        iterations: 150000,
        hash: "SHA-256"
      },
      keyMaterial,
      256
    );
    const hashBytes = new Uint8Array(bits);
    return {
      saltBase64: bufToBase64(saltBytes),
      hashBase64: bufToBase64(hashBytes)
    };
  }

  async function exportProfile(profile) {
    try {
      if (hasProfilePassword(profile) && window.crypto && window.crypto.subtle) {
        const enc = new TextEncoder();
        const ivBytes = getRandomBytes(12);
        const keyBytes = base64ToBytes(profile.passwordHash);
        const aesKey = await crypto.subtle.importKey(
          "raw",
          keyBytes,
          { name: "AES-GCM" },
          false,
          ["encrypt"]
        );

        const payload = { profile };
        const plaintext = enc.encode(JSON.stringify(payload));
        const ciphertext = await crypto.subtle.encrypt(
          { name: "AES-GCM", iv: ivBytes },
          aesKey,
          plaintext
        );

        const exportData = {
          version: 2,
          type: "encrypted-profile",
          algorithm: "AES-GCM",
          kdf: "PBKDF2-SHA256",
          profileName: profile.name,
          currency: profile.currency,
          createdAt: new Date().toISOString(),
          passwordSalt: profile.passwordSalt,
          passwordHash: profile.passwordHash,
          iv: bufToBase64(ivBytes),
          ciphertext: bufToBase64(new Uint8Array(ciphertext))
        };

        const safeName = (profile.name || "profil").replace(/\s+/g, "_");
        downloadJson(exportData, `kredit-profile-${safeName}.encrypted.json`);
      } else {
        const exportData = {
          version: 1,
          type: "plain-profile",
          profile
        };
        const safeName = (profile.name || "profil").replace(/\s+/g, "_");
        downloadJson(exportData, `kredit-profile-${safeName}.json`);
      }
    } catch (e) {
      console.error("Fehler beim Export:", e);
      alert("Export fehlgeschlagen: " + e.message);
    }
  }

  async function handleImportFile(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const text = reader.result;
        const json = JSON.parse(text);
        const rawProfile = await importProfileFromJson(json);
        const profile = normalizeProfile(rawProfile, { keepId: false });
        state.profiles.push(profile);
        state.activeProfileId = profile.id;
        if (hasProfilePassword(profile)) {
          sessionUnlocked.add(profile.id);
        }
        saveState();
        render();
        alert(`Profil "${profile.name}" wurde importiert.`);
      } catch (e) {
        console.error("Fehler beim Import:", e);
        alert("Import fehlgeschlagen: " + e.message);
      } finally {
        dom.importProfileInput.value = "";
      }
    };
    reader.readAsText(file);
  }

  async function importProfileFromJson(json) {
    if (json && json.type === "encrypted-profile" && json.ciphertext) {
      if (!window.crypto || !window.crypto.subtle) {
        throw new Error(
          "Verschlüsseltes Profil, aber dein Browser unterstützt keine Web-Krypto-API."
        );
      }
      const pw = prompt(
        `Dieses Profil ist passwortgeschützt.\nBitte das Passwort für "${json.profileName ||
          "Profil"}" eingeben:`
      );
      if (!pw) {
        throw new Error("Import abgebrochen – kein Passwort eingegeben.");
      }

      const { hashBase64 } = await derivePasswordHash(pw, json.passwordSalt);
      if (hashBase64 !== json.passwordHash) {
        throw new Error("Passwort ist falsch.");
      }

      const ivBytes = base64ToBytes(json.iv);
      const cipherBytes = base64ToBytes(json.ciphertext);
      const keyBytes = base64ToBytes(json.passwordHash);
      const aesKey = await crypto.subtle.importKey(
        "raw",
        keyBytes,
        { name: "AES-GCM" },
        false,
        ["decrypt"]
      );

      const decrypted = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv: ivBytes },
        aesKey,
        cipherBytes
      );
      const dec = new TextDecoder();
      const text = dec.decode(decrypted);
      const payload = JSON.parse(text);
      const rawProfile = payload.profile || payload;
      rawProfile.passwordHash = json.passwordHash;
      rawProfile.passwordSalt = json.passwordSalt;
      return rawProfile;
    }

    if (json && json.type === "plain-profile" && json.profile) {
      return json.profile;
    }

    if (json && json.ciphertext && json.salt && json.iv) {
      if (!window.crypto || !window.crypto.subtle) {
        throw new Error(
          "Verschlüsseltes Profil aus älterer Version; kryptografische Funktionen nicht verfügbar."
        );
      }
      const pw = prompt(
        "Dieses Profil stammt aus einer älteren Version und ist verschlüsselt.\nBitte das dazugehörige Passwort eingeben:"
      );
      if (!pw) {
        throw new Error("Import abgebrochen – kein Passwort eingegeben.");
      }
      const data = await decryptLegacyExport(
        pw,
        json.salt,
        json.iv,
        json.ciphertext
      );
      return data.profile || data;
    }

    return json.profile || json;
  }

  async function decryptLegacyExport(password, saltB64, ivB64, ciphertextB64) {
    const enc = new TextEncoder();
    const dec = new TextDecoder();

    const saltBytes = base64ToBytes(saltB64);
    const ivBytes = base64ToBytes(ivB64);
    const cipherBytes = base64ToBytes(ciphertextB64);

    const passwordKey = await crypto.subtle.importKey(
      "raw",
      enc.encode(password),
      { name: "PBKDF2" },
      false,
      ["deriveKey"]
    );

    const aesKey = await crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: saltBytes,
        iterations: 150000,
        hash: "SHA-256"
      },
      passwordKey,
      { name: "AES-GCM", length: 256 },
      false,
      ["decrypt"]
    );

    const plaintext = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: ivBytes },
      aesKey,
      cipherBytes
    );
    const jsonStr = dec.decode(plaintext);
    return JSON.parse(jsonStr);
  }

  function getRandomBytes(length) {
    const arr = new Uint8Array(length);
    if (window.crypto && window.crypto.getRandomValues) {
      crypto.getRandomValues(arr);
    } else {
      for (let i = 0; i < arr.length; i++) {
        arr[i] = Math.floor(Math.random() * 256);
      }
    }
    return arr;
  }

  function bufToBase64(buffer) {
    const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
    let binary = "";
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  function base64ToBytes(b64) {
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  function downloadJson(obj, filename) {
    const dataStr = JSON.stringify(obj, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function getDisplayCurrencyCode(profile) {
    return (profile.displayCurrencyCode || profile.currency || "EUR").toUpperCase();
  }

  function getDisplayRate(profile) {
    if (!profile) return 1;
    const code = getDisplayCurrencyCode(profile);
    const entry = profile.currencies.find(c => c.code === code);
    const r = entry ? Number(entry.rateToBase) || 1 : 1;
    return r || 1;
  }

  function formatBaseAsDisplay(profile, baseValue) {
    const code = getDisplayCurrencyCode(profile);
    const rate = getDisplayRate(profile);
    const value = (Number(baseValue) || 0) / (rate || 1);
    return formatCurrency(value, code);
  }

  function formatCurrency(value, currency) {
    const num = Number(value) || 0;
    try {
      return new Intl.NumberFormat("de-DE", {
        style: "currency",
        currency: currency || "EUR",
        maximumFractionDigits: 2
      }).format(num);
    } catch (e) {
      return `${num.toFixed(2)} ${currency || "EUR"}`;
    }
  }

  function formatMonthYear(dateLike) {
    if (!dateLike) return "";
    const d = new Date(dateLike);
    if (isNaN(d)) return "";
    return d.toLocaleDateString("de-DE", { month: "short", year: "numeric" });
  }

  function formatDateShort(dateLike) {
    if (!dateLike) return "–";
    const d = new Date(dateLike);
    if (isNaN(d)) return "–";
    return d.toLocaleDateString("de-DE");
  }

  function makeId(prefix) {
    return (
      prefix +
      "_" +
      Date.now().toString(36) +
      "_" +
      Math.random()
        .toString(36)
        .slice(2, 6)
    );
  }

  function round2(x) {
    return Math.round((Number(x) || 0) * 100) / 100;
  }

  function createIconImg(src, alt) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt || "";
    img.className = "icon-img";
    return img;
  }
})();
