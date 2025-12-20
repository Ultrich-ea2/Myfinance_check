(() => {
  const APP_BUILD_ID = "";
  try {
    if (APP_BUILD_ID) {
      window.__BUDGET_STUDIO_BUILD__ = APP_BUILD_ID;
      console.info("[Budget Studio] build", APP_BUILD_ID);
    }
  } catch (e) {}

  const STORAGE_KEY = "kreditDashboard_v2";
  const THEME_KEY = "kreditDashboard_theme";
  const LANG_KEY = "kreditDashboard_lang";
  // Note: exchangerate.host has become unreliable/paid for many users; we use a fallback chain.
  const FX_API_URL = "https://api.exchangerate.host/latest";

  const I18N = {
    en: {
      brandSubtitle: "Your personal finance cockpit",
      newProfileTitle: "New profile",
      profileNameLabel: "Profile name",
      profileNamePlaceholder: "Name",
      baseCurrencyLabel: "Base currency",
      profileAvatarLabel: "Profile avatar",
      profilePasswordLabel: "Profile password",
      profilePasswordPlaceholder: "Min. 4 characters",
      profilePasswordConfirmLabel: "Repeat password",
      profilePasswordConfirmPlaceholder: "Enter again",
      createProfileBtn: "Create profile",
      profilesTitle: "Profiles",
      sidebarFooterLine1: "All data is stored locally in your browser.",
      sidebarFooterLine2: "Exported profiles can be encrypted.",
      displayCurrencyLabel: "Display currency",
      themeToggleAria: "Toggle dark/light",
      themeToggleAlt: "Toggle theme",
      changeAvatarBtn: "Change avatar",
      profilePasswordBtn: "Profile password",
      importBtn: "Import",
      exportBtn: "Export",
      deleteProfileBtn: "Delete profile",
      summaryIncomeTitle: "Income / month (display)",
      summaryIncomeHint: "All income converted into the display currency.",
      summaryExpensesTitle: "Fixed costs / month",
      summaryExpensesHint: "Rent, phone, groceries …",
      summaryCreditsTitle: "Credit payments / month",
      summaryCreditsHint: "Sum of all active credits",
      summarySavingsTitle: "Savings potential",
      currenciesTitle: "Currencies",
      refreshRatesTitle: "Refresh exchange rates",
      currencyCodeLabel: "Code",
      currencyRateLabel: "Rate",
      addCurrencyBtn: "Add currency",
      ratesHint: "Exchange rates are loaded automatically via an online API (with offline fallback).",
      incomeTitle: "Income",
      incomeDescLabel: "Description",
      incomeDescPlaceholder: "e.g. Salary",
      amountLabel: "Amount",
      currencyLabel: "Currency",
      frequencyLabel: "Frequency",
      freqMonthly: "monthly",
      freqYearly: "yearly",
      freqOnce: "one-time",
      startDateLabel: "Start date",
      endDateLabel: "End date",
      addIncomeBtn: "Add income",
      expensesTitle: "Expenses",
      categoryLabel: "Category",
      catRent: "Rent (housing)",
      catMobile: "Mobile",
      catFood: "Food / groceries",
      catTransport: "Transport",
      catInsurance: "Insurance",
      catOther: "Other",
      expenseDescPlaceholder: "Optional (e.g. Netflix)",
      addExpenseBtn: "Add expense",
      creditsTitle: "Credits",
      creditNameLabel: "Name",
      creditNamePlaceholder: "e.g. Car loan",
      creditLenderLabel: "Bank / lender",
      creditLenderPlaceholder: "e.g. Bank",
      startLabel: "Start",
      creditRateLabel: "Payment / month",
      creditInstallmentsLabel: "Installments",
      creditInterestLabel: "Interest rate p.a. (%)",
      creditInterestPlaceholder: "e.g. 4.5",
      creditCurrencyLabel: "Credit currency",
      addCreditBtn: "Add credit",
      chartBudgetTitle: "Monthly budget (display currency)",
      chartForecastTitle: "Savings forecast (12 months)",
      chartCreditsTitle: "Credit volume (remaining, display)",
      creditsRemainingTotalToday: "Remaining total (today): {amount}",
      monthlyOverviewTitle: "Monthly overview",
      thMonth: "Month",
      thCredits: "Credits",
      thFixed: "Fixed costs",
      thTotal: "Total expenses",
      thSavings: "Savings",
      thStatus: "Status",
      avatarModalTitle: "Choose avatar",
      closeBtnAria: "Close",
      cancelBtn: "Cancel",
      badgeEnterIncome: "Please add income.",
      badgeDeficit: "Deficit – expenses exceed income.",
      badgeDebtHigh: "High debt ratio ({pct} %)",
      badgeVeryHealthy: "Very healthy savings level ({pct} %)",
      badgeOkSavings: "OK, savings rate {pct} %",
      languageLabel: "Language",
      logoAlt: "Budget Studio logo",
      noAvatarShort: "None",
      avatarNone: "No avatar",
      avatarNoneCircle: "Ø",
      avatarNoneLabel: "None",

      avatarOcean: "Ocean",
      avatarGreen: "Green",
      avatarSunset: "Sunset",
      avatarIndigo: "Indigo",
      avatarRose: "Rose",
      avatarFusion: "Fusion",
      avatarAurora: "Aurora",
      avatarCoral: "Coral",
      avatarSkyline: "Skyline",
      avatarBreeze: "Breeze",
      avatarGlow: "Glow",
      avatarForest: "Forest",
      avatarLagoon: "Lagoon",
      avatarCrimson: "Crimson",
      avatarMeadow: "Meadow",
      avatarTricolor: "Tricolor",
      avatarAnimeNight: "Anime Night",
      avatarAnimeMint: "Anime Mint",
      avatarAnimePop: "Anime Pop",
      avatarAnimeSky: "Anime Sky",
      avatarAnimeAmber: "Anime Amber",
      avatarAnimeViolet: "Anime Violet",
      avatarPersonPorcelain: "Person (Porcelain)",
      avatarPersonSand: "Person (Sand)",
      avatarPersonHoney: "Person (Honey)",
      avatarPersonBronze: "Person (Bronze)",
      avatarPersonCocoa: "Person (Cocoa)",
      avatarPersonEbony: "Person (Ebony)",

      authLockedTitle: "Profile locked",
      authLockedHint: "Enter the password to unlock \"{name}\".",
      authImportTitle: "Encrypted import",
      authImportHint: "Enter the password to import \"{name}\".",
      authPasswordPlaceholder: "Password",
      authUnlockBtn: "Unlock",
      authImportBtn: "Import",
      sessionTimerLabel: "Auto-lock in",
      authErrEmptyPassword: "Please enter a password.",
      authErrIncorrectPassword: "Password is incorrect.",
      authErrImportFailed: "Import failed: {msg}",
      errPasswordMin: "Please set a password with at least 4 characters.",
      errPasswordMismatch: "Passwords do not match.",
      errSelectProfileFirst: "Please select a profile first.",
      errBrowserCrypto: "Your browser does not support secure password hashing. It will be stored in a simple way.",
      promptNewPassword: "Enter a new profile password (min. 4 characters):",
      errPasswordTooShort: "Password is too short.",
      promptConfirmPassword: "Re-enter the password to confirm:",
      okPasswordUpdated: "Password was set/updated.",
      confirmDeleteProfile: "Delete profile \"{name}\" and all its data?",
      errCreateProfileFirst: "Please create a profile first.",
      errCreateAndSelectProfileFirst: "Please create and select a profile first.",
      errBaseCurrencyNotRemovable: "Base currency cannot be removed.",
      errOnceIncomeNeedsDate: "Please enter a date for the one-time income.",
      errOnceExpenseNeedsDate: "Please enter a date for the one-time expense.",
      emptyProfiles: "No profiles yet. Create one on the left.",
      noProfileSelected: "No profile selected",
      noProfileMeta:
        "Select a profile on the left. For password-protected profiles you need to enter the password.",
      cumulativeSavedPrefix: "Saved so far: ",
      emptyIncomes: "No income entries yet.",
      emptyExpenses: "No expense entries yet. Add rent, phone, groceries, etc.",
      emptyCredits: "No credits yet.",
      dash: "–",

      profileLockWithPw: "with password",
      profileLockWithoutPw: "without password",
      headerLockUnlocked: "password-protected (unlocked)",
      headerLockNone: "no password",
      headerMeta: "Base currency: {base} • Display: {display} • {lock}{build}",
      buildSuffix: " • build {id}",

      currencyAlt: "Currency",
      currencyBaseSuffix: " (base)",
      currencyMetaBaseUnit: "1 base currency",
      currencyMetaRate: "1 {code} ≈ {rate} {base}",
      currencyAmountBase: "Base",
      currencyAmountAutoRate: "Auto-rate",
      remove: "Remove",

      incomeDefaultLabel: "Income",
      expenseDefaultLabel: "Expense",
      creditDefaultLabel: "Credit",

      freqMonthlyShort: "monthly",
      freqYearlyShort: "yearly",
      freqOnceShort: "one-time",
      perMonthDisplaySuffix: "/month (current display)",

      itemTitleIncome: "Income: {label}\nAmount: {amount}\nFrequency: {freq}\nStart: {start}\nEnd: {end}",
      itemTitleExpense:
        "Expense: {label}\nAmount: {amount}\nCategory: {category}\nFrequency: {freq}\nStart: {start}\nEnd: {end}",
      itemTitleCredit:
        "Credit: {name}\nLender: {lender}\nPayment: {payment}\nInstallments (total): {installments}\nInterest p.a.: {interest} %\nStart: {start}\nEnd: {end}\nRemaining volume: {remaining}",

      creditUnknownLender: "unknown lender",
      creditMeta: "{lender} • Start {start} • Remaining: {remainingInstallments} installments until {end}",
      creditPerMonth: "{amount} / month",
      creditRemainingVolume: "Remaining volume: {amount}",
      creditTotalInterest: "Total interest: {amount}",

      tableStatusDeficit: "Deficit",
      tableStatusPlus: "Plus",
      tableTitleCumulative: "Cumulative savings through {month}: {amount}",

      chartLabelCredits: "Credits",
      chartLabelFixedCosts: "Fixed costs",
      chartLabelSavings: "Savings",
      chartLineSavingsLabel: "Savings",
      chartBarCreditRemainingLabel: "Remaining volume (display)",
      chartWarnNotLoaded: "Chart.js not loaded."
    },
    fr: {
      brandSubtitle: "Votre cockpit financier personnel",
      newProfileTitle: "Nouveau profil",
      profileNameLabel: "Nom du profil",
      profileNamePlaceholder: "Nom",
      baseCurrencyLabel: "Devise de base",
      profileAvatarLabel: "Avatar du profil",
      profilePasswordLabel: "Mot de passe du profil",
      profilePasswordPlaceholder: "Min. 4 caractères",
      profilePasswordConfirmLabel: "Répéter le mot de passe",
      profilePasswordConfirmPlaceholder: "Saisir à nouveau",
      createProfileBtn: "Créer le profil",
      profilesTitle: "Profils",
      sidebarFooterLine1: "Toutes les données sont stockées localement dans votre navigateur.",
      sidebarFooterLine2: "Les profils exportés peuvent être chiffrés.",
      displayCurrencyLabel: "Devise d’affichage",
      themeToggleAria: "Basculer clair/sombre",
      themeToggleAlt: "Basculer le thème",
      changeAvatarBtn: "Changer d’avatar",
      profilePasswordBtn: "Mot de passe",
      importBtn: "Importer",
      exportBtn: "Exporter",
      deleteProfileBtn: "Supprimer le profil",
      summaryIncomeTitle: "Revenus / mois (affichage)",
      summaryIncomeHint: "Tous les revenus convertis dans la devise d’affichage.",
      summaryExpensesTitle: "Charges fixes / mois",
      summaryExpensesHint: "Loyer, téléphone, courses …",
      summaryCreditsTitle: "Mensualités / mois",
      summaryCreditsHint: "Somme de tous les crédits actifs",
      summarySavingsTitle: "Potentiel d’épargne",
      currenciesTitle: "Devises",
      refreshRatesTitle: "Actualiser les taux",
      currencyCodeLabel: "Code",
      currencyRateLabel: "Taux",
      addCurrencyBtn: "Ajouter une devise",
      ratesHint: "Les taux sont chargés automatiquement via une API en ligne (avec secours hors ligne).",
      incomeTitle: "Revenus",
      incomeDescLabel: "Description",
      incomeDescPlaceholder: "ex. Salaire",
      amountLabel: "Montant",
      currencyLabel: "Devise",
      frequencyLabel: "Fréquence",
      freqMonthly: "mensuel",
      freqYearly: "annuel",
      freqOnce: "ponctuel",
      startDateLabel: "Date de début",
      endDateLabel: "Date de fin",
      addIncomeBtn: "Ajouter un revenu",
      expensesTitle: "Dépenses",
      categoryLabel: "Catégorie",
      catRent: "Loyer (logement)",
      catMobile: "Mobile",
      catFood: "Alimentation / courses",
      catTransport: "Transport",
      catInsurance: "Assurance",
      catOther: "Autre",
      expenseDescPlaceholder: "Optionnel (ex. Netflix)",
      addExpenseBtn: "Ajouter une dépense",
      creditsTitle: "Crédits",
      creditNameLabel: "Nom",
      creditNamePlaceholder: "ex. Crédit auto",
      creditLenderLabel: "Banque / organisme",
      creditLenderPlaceholder: "ex. Banque",
      startLabel: "Début",
      creditRateLabel: "Mensualité / mois",
      creditInstallmentsLabel: "Nombre de mensualités",
      creditInterestLabel: "Taux d’intérêt annuel (%)",
      creditInterestPlaceholder: "ex. 4.5",
      creditCurrencyLabel: "Devise du crédit",
      addCreditBtn: "Ajouter un crédit",
      chartBudgetTitle: "Budget mensuel (devise d’affichage)",
      chartForecastTitle: "Prévision d’épargne (12 mois)",
      chartCreditsTitle: "Volume de crédit (reste, affichage)",
      creditsRemainingTotalToday: "Reste total (aujourd’hui) : {amount}",
      monthlyOverviewTitle: "Aperçu mensuel",
      thMonth: "Mois",
      thCredits: "Crédits",
      thFixed: "Charges fixes",
      thTotal: "Dépenses totales",
      thSavings: "Épargne",
      thStatus: "Statut",
      avatarModalTitle: "Choisir un avatar",
      closeBtnAria: "Fermer",
      cancelBtn: "Annuler",
      badgeEnterIncome: "Veuillez ajouter des revenus.",
      badgeDeficit: "Déficit – les dépenses dépassent les revenus.",
      badgeDebtHigh: "Taux d’endettement élevé ({pct} %)",
      badgeVeryHealthy: "Épargne très saine ({pct} %)",
      badgeOkSavings: "OK, taux d’épargne {pct} %",
      languageLabel: "Langue",
      logoAlt: "Logo Budget Studio",
      noAvatarShort: "Aucun",
      avatarNone: "Pas d’avatar",
      avatarNoneCircle: "Ø",
      avatarNoneLabel: "Aucun",

      avatarOcean: "Océan",
      avatarGreen: "Vert",
      avatarSunset: "Coucher de soleil",
      avatarIndigo: "Indigo",
      avatarRose: "Rose",
      avatarFusion: "Fusion",
      avatarAurora: "Aurore",
      avatarCoral: "Corail",
      avatarSkyline: "Horizon",
      avatarBreeze: "Brise",
      avatarGlow: "Éclat",
      avatarForest: "Forêt",
      avatarLagoon: "Lagon",
      avatarCrimson: "Cramoisi",
      avatarMeadow: "Prairie",
      avatarTricolor: "Tricolore",
      avatarAnimeNight: "Anime Nuit",
      avatarAnimeMint: "Anime Menthe",
      avatarAnimePop: "Anime Pop",
      avatarAnimeSky: "Anime Ciel",
      avatarAnimeAmber: "Anime Ambre",
      avatarAnimeViolet: "Anime Violette",
      avatarPersonPorcelain: "Personne (Porcelaine)",
      avatarPersonSand: "Personne (Sable)",
      avatarPersonHoney: "Personne (Miel)",
      avatarPersonBronze: "Personne (Bronze)",
      avatarPersonCocoa: "Personne (Cacao)",
      avatarPersonEbony: "Personne (Ébène)",

      authLockedTitle: "Profil verrouillé",
      authLockedHint: "Saisissez le mot de passe pour déverrouiller \"{name}\".",
      authImportTitle: "Import chiffré",
      authImportHint: "Saisissez le mot de passe pour importer \"{name}\".",
      authPasswordPlaceholder: "Mot de passe",
      authUnlockBtn: "Déverrouiller",
      authImportBtn: "Importer",
      sessionTimerLabel: "Verrouillage dans",
      authErrEmptyPassword: "Veuillez saisir un mot de passe.",
      authErrIncorrectPassword: "Mot de passe incorrect.",
      authErrImportFailed: "Échec de l’import : {msg}",
      errPasswordMin: "Veuillez définir un mot de passe d’au moins 4 caractères.",
      errPasswordMismatch: "Les deux mots de passe ne correspondent pas.",
      errSelectProfileFirst: "Veuillez d’abord sélectionner un profil.",
      errBrowserCrypto: "Votre navigateur ne prend pas en charge un hachage sécurisé. Le mot de passe sera stocké simplement.",
      promptNewPassword: "Nouveau mot de passe du profil (min. 4 caractères) :",
      errPasswordTooShort: "Le mot de passe est trop court.",
      promptConfirmPassword: "Veuillez ressaisir le mot de passe pour confirmer :",
      okPasswordUpdated: "Mot de passe défini/mis à jour.",
      confirmDeleteProfile: "Supprimer le profil \"{name}\" et toutes ses données ?",
      errCreateProfileFirst: "Veuillez d’abord créer un profil.",
      errCreateAndSelectProfileFirst: "Veuillez d’abord créer et sélectionner un profil.",
      errBaseCurrencyNotRemovable: "La devise de base ne peut pas être supprimée.",
      errOnceIncomeNeedsDate: "Veuillez indiquer une date pour le revenu ponctuel.",
      errOnceExpenseNeedsDate: "Veuillez indiquer une date pour la dépense ponctuelle.",
      emptyProfiles: "Aucun profil. Créez-en un à gauche.",
      noProfileSelected: "Aucun profil sélectionné",
      noProfileMeta:
        "Sélectionnez un profil à gauche. Pour les profils protégés, vous devez saisir le mot de passe.",
      cumulativeSavedPrefix: "Économisé jusqu’ici : ",
      emptyIncomes: "Aucun revenu pour l’instant.",
      emptyExpenses:
        "Aucune dépense pour l’instant. Ajoutez loyer, téléphone, courses, etc.",
      emptyCredits: "Aucun crédit pour l’instant.",
      dash: "–",

      profileLockWithPw: "avec mot de passe",
      profileLockWithoutPw: "sans mot de passe",
      headerLockUnlocked: "protégé par mot de passe (déverrouillé)",
      headerLockNone: "sans mot de passe",
      headerMeta: "Devise de base : {base} • Affichage : {display} • {lock}{build}",
      buildSuffix: " • build {id}",

      currencyAlt: "Devise",
      currencyBaseSuffix: " (base)",
      currencyMetaBaseUnit: "1 devise de base",
      currencyMetaRate: "1 {code} ≈ {rate} {base}",
      currencyAmountBase: "Base",
      currencyAmountAutoRate: "Taux auto",
      remove: "Retirer",

      incomeDefaultLabel: "Revenu",
      expenseDefaultLabel: "Dépense",
      creditDefaultLabel: "Crédit",

      freqMonthlyShort: "mensuel",
      freqYearlyShort: "annuel",
      freqOnceShort: "ponctuel",
      perMonthDisplaySuffix: "/mois (affichage actuel)",

      itemTitleIncome: "Revenu : {label}\nMontant : {amount}\nFréquence : {freq}\nDébut : {start}\nFin : {end}",
      itemTitleExpense:
        "Dépense : {label}\nMontant : {amount}\nCatégorie : {category}\nFréquence : {freq}\nDébut : {start}\nFin : {end}",
      itemTitleCredit:
        "Crédit : {name}\nBanque : {lender}\nMensualité : {payment}\nMensualités (total) : {installments}\nTaux annuel : {interest} %\nDébut : {start}\nFin : {end}\nVolume restant : {remaining}",

      creditUnknownLender: "banque inconnue",
      creditMeta:
        "{lender} • Début {start} • Restant : {remainingInstallments} mensualités jusqu’à {end}",
      creditPerMonth: "{amount} / mois",
      creditRemainingVolume: "Volume restant : {amount}",
      creditTotalInterest: "Intérêts totaux : {amount}",

      tableStatusDeficit: "Déficit",
      tableStatusPlus: "Plus",
      tableTitleCumulative: "Épargne cumulée jusqu’à {month} : {amount}",

      chartLabelCredits: "Crédits",
      chartLabelFixedCosts: "Charges fixes",
      chartLabelSavings: "Épargne",
      chartLineSavingsLabel: "Épargne",
      chartBarCreditRemainingLabel: "Volume restant (affichage)",
      chartWarnNotLoaded: "Chart.js non chargé."
    },
    de: {
      brandSubtitle: "Dein persönliches Finanz-Cockpit",
      newProfileTitle: "Neues Profil",
      profileNameLabel: "Profilname",
      profileNamePlaceholder: "Name",
      baseCurrencyLabel: "Basiswährung",
      profileAvatarLabel: "Profil-Avatar",
      profilePasswordLabel: "Profil-Passwort",
      profilePasswordPlaceholder: "Mind. 4 Zeichen",
      profilePasswordConfirmLabel: "Passwort wiederholen",
      profilePasswordConfirmPlaceholder: "Noch einmal eingeben",
      createProfileBtn: "Profil anlegen",
      profilesTitle: "Profile",
      sidebarFooterLine1: "Alle Daten werden lokal im Browser gespeichert.",
      sidebarFooterLine2: "Exportierte Profile können verschlüsselt werden.",
      displayCurrencyLabel: "Anzeigen in",
      themeToggleAria: "Dark/Light umschalten",
      themeToggleAlt: "Theme umschalten",
      changeAvatarBtn: "Avatar ändern",
      profilePasswordBtn: "Profil-Passwort",
      importBtn: "Importieren",
      exportBtn: "Exportieren",
      deleteProfileBtn: "Profil löschen",
      summaryIncomeTitle: "Einnahmen / Monat (Anzeige)",
      summaryIncomeHint: "Alle Einnahmen, umgerechnet in die Anzeige-Währung.",
      summaryExpensesTitle: "Fixkosten / Monat",
      summaryExpensesHint: "Miete, Handy, Essen …",
      summaryCreditsTitle: "Kreditraten / Monat",
      summaryCreditsHint: "Summe aller aktiven Kredite",
      summarySavingsTitle: "Sparpotenzial",
      currenciesTitle: "Währungen",
      refreshRatesTitle: "Wechselkurse aktualisieren",
      currencyCodeLabel: "Code",
      currencyRateLabel: "Kurs",
      addCurrencyBtn: "Währung hinzufügen",
      ratesHint: "Wechselkurse werden automatisch per Online-API (mit Offline-Backup) geladen.",
      incomeTitle: "Einnahmen",
      incomeDescLabel: "Beschreibung",
      incomeDescPlaceholder: "z.B. Gehalt",
      amountLabel: "Betrag",
      currencyLabel: "Währung",
      frequencyLabel: "Rhythmus",
      freqMonthly: "monatlich",
      freqYearly: "jährlich",
      freqOnce: "einmalig",
      startDateLabel: "Startdatum",
      endDateLabel: "Enddatum",
      addIncomeBtn: "Einnahme hinzufügen",
      expensesTitle: "Ausgaben",
      categoryLabel: "Kategorie",
      catRent: "Miete (Wohnen)",
      catMobile: "Mobilfunk",
      catFood: "Essen / Lebensmittel",
      catTransport: "Transport",
      catInsurance: "Versicherung",
      catOther: "Sonstiges",
      expenseDescPlaceholder: "Optional (z.B. Netflix)",
      addExpenseBtn: "Ausgabe hinzufügen",
      creditsTitle: "Kredite",
      creditNameLabel: "Name",
      creditNamePlaceholder: "z.B. Autokredit",
      creditLenderLabel: "Bank / Anbieter",
      creditLenderPlaceholder: "z.B. Sparkasse",
      startLabel: "Start",
      creditRateLabel: "Rate / Monat",
      creditInstallmentsLabel: "Anzahl Raten",
      creditInterestLabel: "Zinssatz p.a. (%)",
      creditInterestPlaceholder: "z.B. 4.5",
      creditCurrencyLabel: "Kredit-Währung",
      addCreditBtn: "Kredit hinzufügen",
      chartBudgetTitle: "Monatsbudget (Anzeige-Währung)",
      chartForecastTitle: "Sparprognose (12 Monate)",
      chartCreditsTitle: "Kreditvolumen (Rest, Anzeige-Währung)",
      creditsRemainingTotalToday: "Rest gesamt (heute): {amount}",
      monthlyOverviewTitle: "Monatsübersicht",
      thMonth: "Monat",
      thCredits: "Kredite",
      thFixed: "Fixkosten",
      thTotal: "Gesamtausgaben",
      thSavings: "Ersparnis",
      thStatus: "Status",
      avatarModalTitle: "Avatar auswählen",
      closeBtnAria: "Schließen",
      cancelBtn: "Abbrechen",
      badgeEnterIncome: "Bitte Einnahmen eintragen.",
      badgeDeficit: "Defizit – Ausgaben sind höher als Einnahmen.",
      badgeDebtHigh: "Schuldenquote hoch ({pct} %)",
      badgeVeryHealthy: "Sehr gesundes Sparlevel ({pct} %)",
      badgeOkSavings: "OK, Sparquote {pct} %",
      languageLabel: "Sprache",
      logoAlt: "Budget Studio Logo",
      noAvatarShort: "Kein",
      avatarNone: "Kein Avatar",
      avatarNoneCircle: "Ø",
      avatarNoneLabel: "Kein",

      avatarOcean: "Ozean",
      avatarGreen: "Grün",
      avatarSunset: "Sonnenuntergang",
      avatarIndigo: "Indigo",
      avatarRose: "Rose",
      avatarFusion: "Fusion",
      avatarAurora: "Aurora",
      avatarCoral: "Koralle",
      avatarSkyline: "Horizont",
      avatarBreeze: "Brise",
      avatarGlow: "Leuchten",
      avatarForest: "Wald",
      avatarLagoon: "Lagune",
      avatarCrimson: "Purpur",
      avatarMeadow: "Wiese",
      avatarTricolor: "Tricolor",
      avatarAnimeNight: "Anime Nacht",
      avatarAnimeMint: "Anime Minze",
      avatarAnimePop: "Anime Pop",
      avatarAnimeSky: "Anime Himmel",
      avatarAnimeAmber: "Anime Amber",
      avatarAnimeViolet: "Anime Violett",
      avatarPersonPorcelain: "Person (Porzellan)",
      avatarPersonSand: "Person (Sand)",
      avatarPersonHoney: "Person (Honig)",
      avatarPersonBronze: "Person (Bronze)",
      avatarPersonCocoa: "Person (Kakao)",
      avatarPersonEbony: "Person (Ebenholz)",

      authLockedTitle: "Profil gesperrt",
      authLockedHint: "Passwort eingeben, um \"{name}\" zu entsperren.",
      authImportTitle: "Verschlüsselter Import",
      authImportHint: "Passwort eingeben, um \"{name}\" zu importieren.",
      authPasswordPlaceholder: "Passwort",
      authUnlockBtn: "Entsperren",
      authImportBtn: "Importieren",
      sessionTimerLabel: "Sperrt in",
      authErrEmptyPassword: "Bitte ein Passwort eingeben.",
      authErrIncorrectPassword: "Passwort ist falsch.",
      authErrImportFailed: "Import fehlgeschlagen: {msg}",
      errPasswordMin: "Bitte ein Passwort mit mindestens 4 Zeichen setzen.",
      errPasswordMismatch: "Die beiden Passwörter stimmen nicht überein.",
      errSelectProfileFirst: "Bitte zuerst ein Profil auswählen.",
      errBrowserCrypto: "Dein Browser unterstützt keine sichere Passwortverschlüsselung. Es wird nur einfach gespeichert.",
      promptNewPassword: "Neues Profil-Passwort eingeben (mind. 4 Zeichen):",
      errPasswordTooShort: "Das Passwort ist zu kurz.",
      promptConfirmPassword: "Bitte das Passwort zur Bestätigung erneut eingeben:",
      okPasswordUpdated: "Passwort wurde gesetzt/aktualisiert.",
      confirmDeleteProfile: "Profil \"{name}\" und alle Daten wirklich löschen?",
      errCreateProfileFirst: "Bitte zuerst ein Profil anlegen.",
      errCreateAndSelectProfileFirst: "Bitte zuerst ein Profil anlegen und auswählen.",
      errBaseCurrencyNotRemovable: "Die Basiswährung kann nicht entfernt werden.",
      errOnceIncomeNeedsDate: "Bitte ein Datum für die einmalige Einnahme angeben.",
      errOnceExpenseNeedsDate: "Bitte ein Datum für die einmalige Ausgabe angeben.",
      emptyProfiles: "Noch keine Profile. Lege links eins an.",
      noProfileSelected: "Kein Profil ausgewählt",
      noProfileMeta:
        "Wähle ein Profil links aus. Bei passwortgeschützten Profilen musst du das Passwort eingeben.",
      cumulativeSavedPrefix: "Bis jetzt gespart: ",
      emptyIncomes: "Noch keine Einnahmen erfasst.",
      emptyExpenses: "Noch keine Ausgaben erfasst. Trage Miete, Handy, Essen usw. ein.",
      emptyCredits: "Noch keine Kredite erfasst.",
      dash: "–",

      profileLockWithPw: "mit Passwort",
      profileLockWithoutPw: "ohne Passwort",
      headerLockUnlocked: "passwortgeschützt (entsperrt)",
      headerLockNone: "ohne Passwort",
      headerMeta: "Basiswährung: {base} • Anzeige: {display} • {lock}{build}",
      buildSuffix: " • build {id}",

      currencyAlt: "Währung",
      currencyBaseSuffix: " (Basis)",
      currencyMetaBaseUnit: "1 Basiswährung",
      currencyMetaRate: "1 {code} ≈ {rate} {base}",
      currencyAmountBase: "Basis",
      currencyAmountAutoRate: "Auto-Kurs",
      remove: "Entfernen",

      incomeDefaultLabel: "Einnahme",
      expenseDefaultLabel: "Ausgabe",
      creditDefaultLabel: "Kredit",

      freqMonthlyShort: "monatlich",
      freqYearlyShort: "jährlich",
      freqOnceShort: "einmalig",
      perMonthDisplaySuffix: "/Monat (akt. Anzeige)",

      itemTitleIncome: "Einnahme: {label}\nBetrag: {amount}\nRhythmus: {freq}\nStart: {start}\nEnde: {end}",
      itemTitleExpense:
        "Ausgabe: {label}\nBetrag: {amount}\nKategorie: {category}\nRhythmus: {freq}\nStart: {start}\nEnde: {end}",
      itemTitleCredit:
        "Kredit: {name}\nBank: {lender}\nRate: {payment}\nRaten gesamt: {installments}\nZins p.a.: {interest} %\nStart: {start}\nEnde: {end}\nRestvolumen: {remaining}",

      creditUnknownLender: "unbekannte Bank",
      creditMeta:
        "{lender} • Start {start} • Rest: {remainingInstallments} Raten bis {end}",
      creditPerMonth: "{amount} / Monat",
      creditRemainingVolume: "Restvolumen: {amount}",
      creditTotalInterest: "Zinskosten gesamt: {amount}",

      tableStatusDeficit: "Defizit",
      tableStatusPlus: "Plus",
      tableTitleCumulative: "Kumulative Ersparnis bis inkl. {month}: {amount}",

      chartLabelCredits: "Kredite",
      chartLabelFixedCosts: "Fixkosten",
      chartLabelSavings: "Ersparnis",
      chartLineSavingsLabel: "Ersparnis",
      chartBarCreditRemainingLabel: "Restvolumen (Anzeige)",
      chartWarnNotLoaded: "Chart.js nicht geladen."
    }
  };

  function getLocale() {
    const lang = getLanguage();
    return lang === "de" ? "de-DE" : lang === "fr" ? "fr-FR" : "en-US";
  }

  function getLanguage() {
    try {
      const stored = localStorage.getItem(LANG_KEY);
      if (stored === "en" || stored === "fr" || stored === "de") return stored;
    } catch (e) {}
    return "en";
  }

  function setLanguage(lang) {
    const normalized = lang === "fr" || lang === "de" ? lang : "en";
    try {
      localStorage.setItem(LANG_KEY, normalized);
    } catch (e) {}
    document.documentElement.lang = normalized;
    applyI18n();

    setupAvatarPickers();
    if (dom.profileAvatarId) {
      markAvatarSelection(dom.avatarPickerFormGrid, dom.profileAvatarId.value);
    }
    const profile = getActiveProfile();
    if (profile) {
      markAvatarSelection(dom.avatarPickerModalGrid, profile.avatarId || "");
    }

    render();
  }

  function t(key, vars) {
    const lang = getLanguage();
    const dict = I18N[lang] || I18N.en;
    let str = dict[key] ?? I18N.en[key] ?? key;
    if (vars && typeof vars === "object") {
      Object.keys(vars).forEach(k => {
        str = str.replaceAll(`{${k}}`, String(vars[k]));
      });
    }
    return str;
  }

  function applyI18n() {
    const lang = getLanguage();
    const languageSelect = document.getElementById("languageSelect");
    if (languageSelect && languageSelect.value !== lang) {
      languageSelect.value = lang;
    }

    document.documentElement.lang = lang;

    const labelSpan = languageSelect?.previousElementSibling;
    if (labelSpan) labelSpan.textContent = t("languageLabel");

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (!key) return;
      el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll("[data-i18n-title]").forEach(el => {
      const key = el.getAttribute("data-i18n-title");
      if (!key) return;
      el.setAttribute("title", t(key));
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach(el => {
      const key = el.getAttribute("data-i18n-aria-label");
      if (!key) return;
      el.setAttribute("aria-label", t(key));
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(el => {
      const key = el.getAttribute("data-i18n-alt");
      if (!key) return;
      el.setAttribute("alt", t(key));
    });
  }

  const OFFLINE_EUR_RATES = {
    EUR: 1,
    USD: 0.93,
    GBP: 0.85,
    XAF: 0.00152,
    XOF: 0.00152,
    FCFA: 0.00152
  };

  const EXPENSE_CATEGORY_META = {
    rent: { key: "catRent", icon: "icon-expense-rent.svg" },
    mobile: { key: "catMobile", icon: "icon-expense-mobile.svg" },
    food: { key: "catFood", icon: "icon-expense-food.svg" },
    transport: { key: "catTransport", icon: "icon-expense-transport.svg" },
    insurance: { key: "catInsurance", icon: "icon-expense-insurance.svg" },
    other: { key: "catOther", icon: "icon-expense-other.svg" }
  };

  const AVATAR_OPTIONS = [
    { file: "" },
    { file: "avatar1.svg", labelKey: "avatarCoral" },
    { file: "avatar2.svg", labelKey: "avatarSkyline" },
    { file: "avatar3.svg", labelKey: "avatarBreeze" },
    { file: "avatar4.svg", labelKey: "avatarGlow" },
    { file: "avatar5.svg", labelKey: "avatarForest" },
    { file: "avatar6.svg", labelKey: "avatarLagoon" },
    { file: "avatar7.svg", labelKey: "avatarCrimson" },
    { file: "avatar8.svg", labelKey: "avatarMeadow" },
    { file: "avatar9.svg", labelKey: "avatarTricolor" },
    { file: "avatar10.svg", labelKey: "avatarAnimeNight" },
    { file: "avatar11.svg", labelKey: "avatarAnimeMint" },
    { file: "avatar12.svg", labelKey: "avatarAnimePop" },
    { file: "avatar13.svg", labelKey: "avatarAnimeSky" },
    { file: "avatar14.svg", labelKey: "avatarAnimeAmber" },
    { file: "avatar15.svg", labelKey: "avatarAnimeViolet" },
    { file: "avatar16.svg", labelKey: "avatarPersonPorcelain" },
    { file: "avatar17.svg", labelKey: "avatarPersonSand" },
    { file: "avatar18.svg", labelKey: "avatarPersonHoney" },
    { file: "avatar19.svg", labelKey: "avatarPersonBronze" },
    { file: "avatar20.svg", labelKey: "avatarPersonCocoa" },
    { file: "avatar21.svg", labelKey: "avatarPersonEbony" }
  ];

  const state = {
    profiles: [],
    activeProfileId: null,
    pendingImport: null
  };

  const UNLOCK_TTL_MS = 30 * 60 * 1000;

  const sessionUnlocked = new Set();
  const sessionUnlockUntil = new Map();
  let authMode = "none"; // none | unlock | import
  let unlockTargetId = null;
  let sidebarUnlockProfileId = null;
  let sidebarUnlockError = "";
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
    applyI18n();
    render();
    startLiveNowTicker();
    startSessionUnlockTicker();
    if (dom.sidebarUnlockBackdrop) {
      dom.sidebarUnlockBackdrop.addEventListener("click", () => {
        closeSidebarUnlock();
        render();
      });
    }
  }

  function startLiveNowTicker() {
    // Keep time-based values (credits remaining) fresh while the app is open.
    // Light touch: only updates charts; render() remains event-driven.
    window.setInterval(() => {
      const selected = getSelectedProfile();
      const profile = selected && isProfileUnlocked(selected) ? selected : null;
      updateCharts(profile);
    }, 60 * 1000);
  }

  function startSessionUnlockTicker() {
    window.setInterval(() => {
      const expiredAny = pruneExpiredUnlocks();
      updateSessionTimerUI();
      if (expiredAny) render();
    }, 1000);
  }

  function markProfileUnlocked(profileId) {
    if (!profileId) return;
    sessionUnlocked.add(profileId);
    sessionUnlockUntil.set(profileId, Date.now() + UNLOCK_TTL_MS);
  }

  function ensureUnlockExpiry(profileId) {
    if (!profileId) return;
    if (sessionUnlocked.has(profileId) && !sessionUnlockUntil.has(profileId)) {
      sessionUnlockUntil.set(profileId, Date.now() + UNLOCK_TTL_MS);
    }
  }

  function pruneExpiredUnlocks() {
    const now = Date.now();
    let changed = false;
    for (const [profileId, until] of sessionUnlockUntil.entries()) {
      if (typeof until === "number" && now >= until) {
        sessionUnlockUntil.delete(profileId);
        sessionUnlocked.delete(profileId);
        changed = true;
      }
    }
    return changed;
  }

  function formatMsAsMMSS(ms) {
    const safe = Math.max(0, Math.floor(ms / 1000));
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function pickTimerColorByRemaining(msRemaining) {
    if (msRemaining <= 2 * 60 * 1000) return "var(--danger)";
    if (msRemaining <= 10 * 60 * 1000) return "var(--warning)";
    return "var(--accent)";
  }

  function updateSessionTimerUI(profile, selectedProfile) {
    if (!dom.sessionTimer || !dom.sessionTimerValue || !dom.sessionTimerFill) return;

    const selected = selectedProfile !== undefined ? selectedProfile : getSelectedProfile();
    const active = selected || null;

    if (!active || !hasProfilePassword(active) || !sessionUnlocked.has(active.id)) {
      dom.sessionTimer.hidden = true;
      return;
    }

    ensureUnlockExpiry(active.id);
    const until = sessionUnlockUntil.get(active.id);
    const remaining = Math.max(0, (until || 0) - Date.now());

    if (remaining <= 0) {
      sessionUnlockUntil.delete(active.id);
      sessionUnlocked.delete(active.id);
      dom.sessionTimer.hidden = true;
      return;
    }

    const labelText = typeof t === "function" ? (t("sessionTimerLabel") || "") : "";
    if (dom.sessionTimerLabel) {
      dom.sessionTimerLabel.textContent = labelText || "Session lock in";
    }
    dom.sessionTimerValue.textContent = formatMsAsMMSS(remaining);

    const ratio = Math.max(0, Math.min(1, remaining / UNLOCK_TTL_MS));
    dom.sessionTimerFill.style.transform = `scaleX(${ratio})`;
    dom.sessionTimer.style.setProperty("--timer-color", pickTimerColorByRemaining(remaining));

    dom.sessionTimer.hidden = false;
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
    dom.activeProfileAvatar = document.getElementById("activeProfileAvatar");
    dom.activeProfileAvatarImg = document.getElementById("activeProfileAvatarImg");
    dom.activeProfileAvatarFallback = document.getElementById("activeProfileAvatarFallback");
    dom.exportProfileBtn = document.getElementById("exportProfileBtn");
    dom.deleteProfileBtn = document.getElementById("deleteProfileBtn");
    dom.importProfileBtn = document.getElementById("importProfileBtn");
    dom.importProfileInput = document.getElementById("importProfileInput");
    dom.themeToggleBtn = document.getElementById("themeToggleBtn");
    dom.themeToggleIcon = document.getElementById("themeToggleIcon");
    dom.displayCurrencySelect = document.getElementById("displayCurrencySelect");
    dom.setProfilePasswordBtn = document.getElementById("setProfilePasswordBtn");
    dom.languageSelect = document.getElementById("languageSelect");

    dom.authPanel = document.getElementById("authPanel");
    dom.authPanelTitle = document.getElementById("authPanelTitle");
    dom.authPanelHint = document.getElementById("authPanelHint");
    dom.authPanelPassword = document.getElementById("authPanelPassword");
    dom.authPanelSubmit = document.getElementById("authPanelSubmit");
    dom.authPanelError = document.getElementById("authPanelError");

    dom.sessionTimer = document.getElementById("sessionTimer");
    dom.sessionTimerLabel = document.getElementById("sessionTimerLabel");
    dom.sessionTimerValue = document.getElementById("sessionTimerValue");
    dom.sessionTimerFill = document.getElementById("sessionTimerFill");

    dom.sidebarUnlockBackdrop = document.getElementById("sidebarUnlockBackdrop");

    dom.unlockModal = document.getElementById("unlockModal");
    dom.unlockModalCloseBtn = document.getElementById("unlockModalCloseBtn");
    dom.unlockModalTitle = document.getElementById("unlockModalTitle");
    dom.unlockModalHint = document.getElementById("unlockModalHint");
    dom.unlockModalPassword = document.getElementById("unlockModalPassword");
    dom.unlockModalSubmit = document.getElementById("unlockModalSubmit");
    dom.unlockModalError = document.getElementById("unlockModalError");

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
    dom.creditsRemainingTotal = document.getElementById("creditsRemainingTotal");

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
        circle.textContent = t("avatarNoneCircle");
        const label = document.createElement("span");
        label.textContent = t("avatarNoneLabel");
        btn.appendChild(circle);
        btn.appendChild(label);
      } else {
        const img = document.createElement("img");
        img.src = `photos/avatars/${opt.file}`;
        img.alt = t(opt.labelKey);
        const label = document.createElement("span");
        label.textContent = t(opt.labelKey);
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
    if (dom.languageSelect) {
      dom.languageSelect.addEventListener("change", () => {
        setLanguage(dom.languageSelect.value);
      });
    }

    dom.profileForm.addEventListener("submit", async e => {
      e.preventDefault();
      const name = dom.profileNameInput.value.trim();
      const currency = (dom.profileCurrencySelect.value || "EUR").toUpperCase();
      const avatarId = dom.profileAvatarId.value.trim() || null;
      const pw = dom.profilePassword.value;
      const pw2 = dom.profilePasswordConfirm.value;

      if (!name) return;
      if (!pw || pw.length < 4) {
        alert(t("errPasswordMin"));
        return;
      }
      if (pw !== pw2) {
        alert(t("errPasswordMismatch"));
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
      markProfileUnlocked(profile.id);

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
          alert(t("errSelectProfileFirst"));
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
        closeSidebarUnlock();
        closeUnlockModal();
        render();
      }
    });

    dom.profileList.addEventListener("click", async e => {
      const unlockBtn = e.target.closest("button[data-action='sidebar-unlock']");
      if (unlockBtn) {
        const li = unlockBtn.closest("li[data-profile-id]");
        const id = li ? li.dataset.profileId : null;
        const profile = id ? state.profiles.find(p => p.id === id) : null;
        if (!profile) return;

        const input = li ? li.querySelector(".profile-unlock__input") : null;
        const pw = input ? input.value || "" : "";
        if (!pw || pw.length === 0) {
          sidebarUnlockProfileId = profile.id;
          sidebarUnlockError = t("authErrEmptyPassword");
          render();
          return;
        }

        unlockBtn.disabled = true;
        if (input) input.disabled = true;
        sidebarUnlockError = "";

        try {
          const ok = await verifyProfilePassword(profile, pw);
          if (!ok) {
            sidebarUnlockProfileId = profile.id;
            sidebarUnlockError = t("authErrIncorrectPassword");
            render();
            return;
          }

          markProfileUnlocked(profile.id);
          closeSidebarUnlock();
          render();
        } finally {
          unlockBtn.disabled = false;
          if (input) input.disabled = false;
        }
        return;
      }

      const button = e.target.closest("button[data-profile-id]");
      if (!button) return;
      const id = button.dataset.profileId;
      const profile = state.profiles.find(p => p.id === id);
      if (!profile) return;

      state.pendingImport = null;
      clearAuthPanel();
      state.activeProfileId = id;

      if (hasProfilePassword(profile) && !sessionUnlocked.has(profile.id)) {
        sidebarUnlockProfileId = profile.id;
        sidebarUnlockError = "";
      } else {
        closeSidebarUnlock();
      }

      saveState();
      render();
    });

    dom.profileList.addEventListener("keydown", e => {
      if (e.key !== "Enter") return;
      const input = e.target;
      if (!input || !input.classList || !input.classList.contains("profile-unlock__input")) return;
      const li = input.closest("li[data-profile-id]");
      if (!li) return;
      const btn = li.querySelector("button[data-action='sidebar-unlock']");
      if (btn) btn.click();
    });

    if (dom.authPanelSubmit && dom.authPanelPassword) {
      dom.authPanelSubmit.addEventListener("click", async () => {
        const pw = dom.authPanelPassword.value || "";
        if (!pw || pw.length === 0) {
          setAuthError(t("authErrEmptyPassword"));
          return;
        }

        dom.authPanelSubmit.disabled = true;
        dom.authPanelPassword.disabled = true;
        setAuthError("");

        if (authMode === "unlock") {
          const selected = getSelectedProfile();
          if (!selected) {
            dom.authPanelSubmit.disabled = false;
            dom.authPanelPassword.disabled = false;
            return;
          }
          try {
            const ok = await verifyProfilePassword(selected, pw);
            if (!ok) {
              setAuthError(t("authErrIncorrectPassword"));
              return;
            }
            markProfileUnlocked(selected.id);
            clearAuthPanel();
            render();
            return;
          } finally {
            dom.authPanelSubmit.disabled = false;
            dom.authPanelPassword.disabled = false;
          }
        }

        if (authMode === "import") {
          if (!state.pendingImport || !state.pendingImport.json) {
            dom.authPanelSubmit.disabled = false;
            dom.authPanelPassword.disabled = false;
            return;
          }
          try {
            const rawProfile = await importProfileFromJsonWithPassword(
              state.pendingImport.json,
              pw
            );
            const profile = normalizeProfile(rawProfile, { keepId: false });
            state.profiles.push(profile);
            state.activeProfileId = profile.id;
            if (hasProfilePassword(profile)) {
              markProfileUnlocked(profile.id);
            }
            state.pendingImport = null;
            saveState();
            closeSidebarUnlock();
            clearAuthPanel();
            render();
          } catch (e) {
            console.error("Import failed:", e);
            const msg = (e && e.message) || "";
            if (/password\s+is\s+incorrect/i.test(msg)) {
              setAuthError(t("authErrIncorrectPassword"));
            } else if (/no\s+password\s+entered/i.test(msg)) {
              setAuthError(t("authErrEmptyPassword"));
            } else {
              setAuthError(t("authErrImportFailed", { msg }));
            }
          } finally {
            dom.authPanelSubmit.disabled = false;
            dom.authPanelPassword.disabled = false;
          }
        }
      });

      dom.authPanelPassword.addEventListener("keydown", e => {
        if (e.key === "Enter") {
          dom.authPanelSubmit.click();
        }
      });
    }

    if (dom.setProfilePasswordBtn) {
      dom.setProfilePasswordBtn.addEventListener("click", async () => {
        const profile = getActiveProfile();
        if (!profile) {
          alert(t("errSelectProfileFirst"));
          return;
        }
        if (!window.crypto || !window.crypto.subtle) {
          alert(t("errBrowserCrypto"));
        }
        const newPw = prompt(t("promptNewPassword"));
        if (!newPw) return;
        if (newPw.length < 4) {
          alert(t("errPasswordTooShort"));
          return;
        }
        const confirmPw = prompt(t("promptConfirmPassword"));
        if (confirmPw !== newPw) {
          alert(t("errPasswordMismatch"));
          return;
        }
        await setProfilePassword(profile, newPw);
        markProfileUnlocked(profile.id);
        saveState();
        alert(t("okPasswordUpdated"));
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
      const ok = confirm(t("confirmDeleteProfile", { name: profile.name }));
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
        alert(t("errCreateAndSelectProfileFirst"));
        return;
      }
      let code = dom.currencyCode.value.trim().toUpperCase();
      if (!code) return;

      upsertCurrency(profile, code);
      dom.currencyForm.reset();
      saveState();
      render();
      if (window.fetch) {
        refreshExchangeRates(profile).catch(err =>
          console.error("Failed to refresh exchange rates:", err)
        );
      }
    });

    dom.currencyList.addEventListener("click", e => {
      const btn = e.target.closest("button[data-currency-code]");
      if (!btn) return;
      const profile = getActiveProfile();
      if (!profile) return;
      const code = btn.dataset.currencyCode;
      if (code === profile.currency.toUpperCase()) {
        alert(t("errBaseCurrencyNotRemovable"));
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
          alert(t("errCreateProfileFirst"));
          return;
        }
        refreshExchangeRates(profile).catch(err =>
          console.error("Failed to refresh exchange rates:", err)
        );
      });
    }

    dom.incomeForm.addEventListener("submit", e => {
      e.preventDefault();
      const profile = getActiveProfile();
      if (!profile) {
        alert(t("errCreateProfileFirst"));
        return;
      }
      const label = dom.incomeLabel.value.trim() || t("incomeDefaultLabel");
      const amount = parseFloat(dom.incomeAmount.value);
      const frequency = dom.incomeFrequency.value || "monthly";
      const currencyCode = dom.incomeCurrency.value || profile.currency || "EUR";
      const startDate = dom.incomeStartDate.value || null;
      const endDate = dom.incomeEndDate.value || null;
      if (!amount || amount <= 0) return;

      if (frequency === "once" && !startDate) {
        alert(t("errOnceIncomeNeedsDate"));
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
        alert(t("errCreateProfileFirst"));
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
        alert(t("errOnceExpenseNeedsDate"));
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
        alert(t("errCreateProfileFirst"));
        return;
      }

      const name = dom.creditName.value.trim() || t("creditDefaultLabel");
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
        ? "photos/icons/icon-theme-dark.svg"
        : "photos/icons/icon-theme-light.svg";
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

  function getSelectedProfile() {
    return state.profiles.find(p => p.id === state.activeProfileId) || null;
  }

  function isProfileUnlocked(profile) {
    if (!profile) return false;
    return !hasProfilePassword(profile) || sessionUnlocked.has(profile.id);
  }

  function setAuthError(message) {
    if (dom.authPanelError) dom.authPanelError.textContent = message || "";
  }

  function setUnlockModalError(message) {
    if (dom.unlockModalError) dom.unlockModalError.textContent = message || "";
  }

  function clearAuthPanel() {
    authMode = "none";
    if (dom.authPanel) dom.authPanel.hidden = true;
    if (dom.authPanelTitle) dom.authPanelTitle.textContent = "";
    if (dom.authPanelHint) dom.authPanelHint.textContent = "";
    if (dom.authPanelPassword) dom.authPanelPassword.value = "";
    if (dom.authPanelSubmit) dom.authPanelSubmit.textContent = "";
    setAuthError("");
  }

  function showUnlockPanel(profile) {
    if (!dom.authPanel) return;
    authMode = "unlock";
    dom.authPanel.hidden = false;
    dom.authPanelTitle.textContent = t("authLockedTitle");
    dom.authPanelHint.textContent = t("authLockedHint", { name: profile.name || "Profile" });
    dom.authPanelSubmit.textContent = t("authUnlockBtn");
    setAuthError("");
  }

  function openUnlockModal(profile) {
    if (!dom.unlockModal) return;
    unlockTargetId = profile ? profile.id : null;
    authMode = "unlock";
    if (dom.unlockModalTitle) dom.unlockModalTitle.textContent = t("authLockedTitle");
    if (dom.unlockModalHint)
      dom.unlockModalHint.textContent = t("authLockedHint", { name: (profile && profile.name) || "Profile" });
    setUnlockModalError("");
    dom.unlockModal.hidden = false;
    if (dom.unlockModalPassword) {
      dom.unlockModalPassword.value = "";
      setTimeout(() => dom.unlockModalPassword && dom.unlockModalPassword.focus(), 30);
    }
  }

  function closeUnlockModal() {
    authMode = authMode === "unlock" ? "none" : authMode;
    unlockTargetId = null;
    if (dom.unlockModal) dom.unlockModal.hidden = true;
    if (dom.unlockModalPassword) dom.unlockModalPassword.value = "";
    setUnlockModalError("");
  }

  function closeSidebarUnlock() {
    sidebarUnlockProfileId = null;
    sidebarUnlockError = "";
  }

  function showImportPanel(name) {
    if (!dom.authPanel) return;
    authMode = "import";
    dom.authPanel.hidden = false;
    dom.authPanelTitle.textContent = t("authImportTitle");
    dom.authPanelHint.textContent = t("authImportHint", { name: name || "Profile" });
    dom.authPanelSubmit.textContent = t("authImportBtn");
    setAuthError("");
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
      console.error("Failed to load from localStorage:", e);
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
      console.error("Failed to save to localStorage:", e);
    }
  }

  function migrateAvatarId(avatarId) {
    if (!avatarId || typeof avatarId !== "string") return null;
    const id = avatarId.trim();
    if (!id) return null;

    // 2025-12: avatars 1..7 were removed, and 8..22 were renumbered to 1..15
    const map = {
      "avatar8.svg": "avatar1.svg",
      "avatar9.svg": "avatar2.svg",
      "avatar10.svg": "avatar3.svg",
      "avatar11.svg": "avatar4.svg",
      "avatar12.svg": "avatar5.svg",
      "avatar13.svg": "avatar6.svg",
      "avatar14.svg": "avatar7.svg",
      "avatar15.svg": "avatar8.svg",
      "avatar16.svg": "avatar9.svg",
      "avatar17.svg": "avatar10.svg",
      "avatar18.svg": "avatar11.svg",
      "avatar19.svg": "avatar12.svg",
      "avatar20.svg": "avatar13.svg",
      "avatar21.svg": "avatar14.svg",
      "avatar22.svg": "avatar15.svg"
    };

    if (map[id]) return map[id];
    if (/^avatar[1-7]\.svg$/.test(id)) return null;
    return id;
  }

  function normalizeProfile(raw, { keepId } = {}) {
    const baseCurrency = (raw.currency || "EUR").toUpperCase();
    const displayCurrencyCode = (raw.displayCurrencyCode || raw.displayCurrency || baseCurrency).toUpperCase();

    const profile = {
      id: keepId && raw.id ? raw.id : makeId("p"),
      name: raw.name || "Profile",
      currency: baseCurrency,
      avatarId: migrateAvatarId(raw.avatarId) || null,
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
              label: inc.label || "Income",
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
            name: cr.name || "Credit",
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
    pruneExpiredUnlocks();
    const selected = getSelectedProfile();
    const profile = selected && isProfileUnlocked(selected) ? selected : null;
    renderProfiles();
    renderHeader(profile, selected);
    updateSessionTimerUI(profile, selected);
    renderSidebarUnlockBackdrop();
    renderCurrencies(profile);
    renderSummary(profile);
    renderIncomes(profile);
    renderExpenses(profile);
    renderCredits(profile);
    renderMonthlyTable(profile);
    updateCharts(profile);
  }

  function renderSidebarUnlockBackdrop() {
    if (!dom.sidebarUnlockBackdrop) return;
    dom.sidebarUnlockBackdrop.hidden = !sidebarUnlockProfileId;
    try {
      document.body.classList.toggle("sidebar-unlock-open", !!sidebarUnlockProfileId);
    } catch (e) {}
  }

  function renderProfiles() {
    dom.profileList.innerHTML = "";
    if (!state.profiles.length) {
      const li = document.createElement("li");
      li.className = "profile-list__empty";
      li.textContent = t("emptyProfiles");
      dom.profileList.appendChild(li);
      return;
    }

    for (const p of state.profiles) {
      const li = document.createElement("li");
      li.className =
        "profile-list__item" +
        (p.id === state.activeProfileId ? " profile-list__item--active" : "");
      li.dataset.profileId = p.id;

      if (sidebarUnlockProfileId && p.id === sidebarUnlockProfileId) {
        li.className += " profile-list__item--unlock-open";
      }

      const button = document.createElement("button");
      button.type = "button";
      button.dataset.profileId = p.id;

      const avatar = document.createElement("div");
      avatar.className = "profile-avatar";
      const initial = (p.name || "?").trim().charAt(0).toUpperCase();

      if (p.avatarId) {
        const img = document.createElement("img");
        img.src = `photos/avatars/${p.avatarId}`;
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
      const lockInfo = hasProfilePassword(p) ? t("profileLockWithPw") : t("profileLockWithoutPw");
      sub.textContent = `${t("baseCurrencyLabel")}: ${p.currency} • ${lockInfo}`;

      meta.appendChild(name);
      meta.appendChild(sub);

      button.appendChild(avatar);
      button.appendChild(meta);
      li.appendChild(button);

      if (hasProfilePassword(p) && !sessionUnlocked.has(p.id)) {
        const panel = document.createElement("div");
        panel.className = "profile-unlock";

        const inner = document.createElement("div");
        inner.className = "profile-unlock__inner";

        const hint = document.createElement("p");
        hint.className = "profile-unlock__hint muted small";
        hint.textContent = t("authLockedHint", { name: p.name || "Profile" });

        const row = document.createElement("div");
        row.className = "profile-unlock__row";

        const input = document.createElement("input");
        input.type = "password";
        input.autocomplete = "current-password";
        input.className = "profile-unlock__input";
        input.placeholder = t("authPasswordPlaceholder");

        const submit = document.createElement("button");
        submit.type = "button";
        submit.className = "btn btn--primary";
        submit.dataset.action = "sidebar-unlock";
        submit.textContent = t("authUnlockBtn");

        row.appendChild(input);
        row.appendChild(submit);

        const err = document.createElement("p");
        err.className = "profile-unlock__error muted small";
        err.textContent =
          sidebarUnlockProfileId === p.id && sidebarUnlockError ? sidebarUnlockError : "";

        inner.appendChild(hint);
        inner.appendChild(row);
        inner.appendChild(err);
        panel.appendChild(inner);
        li.appendChild(panel);

        if (sidebarUnlockProfileId === p.id) {
          setTimeout(() => {
            try {
              input.focus();
            } catch (e) {}
          }, 0);
        }
      }

      dom.profileList.appendChild(li);
    }
  }

  function setActiveHeaderAvatar(profileLike) {
    if (!dom.activeProfileAvatar) return;

    if (!profileLike) {
      dom.activeProfileAvatar.hidden = true;
      if (dom.activeProfileAvatarImg) {
        dom.activeProfileAvatarImg.hidden = true;
        dom.activeProfileAvatarImg.removeAttribute("src");
        dom.activeProfileAvatarImg.alt = "";
      }
      if (dom.activeProfileAvatarFallback) {
        dom.activeProfileAvatarFallback.hidden = false;
        dom.activeProfileAvatarFallback.textContent = "Ø";
      }
      return;
    }

    dom.activeProfileAvatar.hidden = false;
    const name = (profileLike.name || "?").toString();
    const initial = name.trim().charAt(0).toUpperCase() || "?";

    if (dom.activeProfileAvatarFallback) {
      dom.activeProfileAvatarFallback.textContent = initial;
    }

    if (profileLike.avatarId && dom.activeProfileAvatarImg) {
      dom.activeProfileAvatarImg.src = `photos/avatars/${profileLike.avatarId}`;
      dom.activeProfileAvatarImg.alt = name;
      dom.activeProfileAvatarImg.hidden = false;
      if (dom.activeProfileAvatarFallback) dom.activeProfileAvatarFallback.hidden = true;
    } else {
      if (dom.activeProfileAvatarImg) {
        dom.activeProfileAvatarImg.hidden = true;
        dom.activeProfileAvatarImg.removeAttribute("src");
        dom.activeProfileAvatarImg.alt = "";
      }
      if (dom.activeProfileAvatarFallback) dom.activeProfileAvatarFallback.hidden = false;
    }
  }

  function renderHeader(profile, selectedProfile) {
    if (state.pendingImport) {
      setActiveHeaderAvatar(null);
      dom.activeProfileName.textContent = t("importBtn");
      dom.activeProfileMeta.textContent = "";
      dom.exportProfileBtn.disabled = true;
      dom.deleteProfileBtn.disabled = true;
      if (dom.displayCurrencySelect) {
        dom.displayCurrencySelect.innerHTML = "";
      }
      showImportPanel(state.pendingImport.profileName || "Profile");
      return;
    }

    if (!profile) {
      if (selectedProfile && hasProfilePassword(selectedProfile)) {
        setActiveHeaderAvatar(selectedProfile);
        dom.activeProfileName.textContent = selectedProfile.name || t("noProfileSelected");
        dom.activeProfileMeta.textContent = t("noProfileMeta");
        dom.exportProfileBtn.disabled = true;
        dom.deleteProfileBtn.disabled = true;
        if (dom.displayCurrencySelect) {
          dom.displayCurrencySelect.innerHTML = "";
        }
        // Unlock UI is handled inline in the sidebar profile list.
        clearAuthPanel();
        if (dom.summaryCumulative) {
          dom.summaryCumulative.textContent = t("cumulativeSavedPrefix") + t("dash");
        }
        return;
      }

      clearAuthPanel();
      setActiveHeaderAvatar(null);
      dom.activeProfileName.textContent = t("noProfileSelected");
      dom.activeProfileMeta.textContent = t("noProfileMeta");
      dom.exportProfileBtn.disabled = true;
      dom.deleteProfileBtn.disabled = true;
      if (dom.displayCurrencySelect) {
        dom.displayCurrencySelect.innerHTML = "";
      }
      if (dom.summaryCumulative) {
        dom.summaryCumulative.textContent = t("cumulativeSavedPrefix") + t("dash");
      }
    } else {
      setActiveHeaderAvatar(profile);
      dom.activeProfileName.textContent = profile.name;
      const lockInfo = hasProfilePassword(profile) ? t("headerLockUnlocked") : t("headerLockNone");
      const buildInfo =
        typeof APP_BUILD_ID === "string" && APP_BUILD_ID
          ? t("buildSuffix", { id: APP_BUILD_ID })
          : "";
      dom.activeProfileMeta.textContent = t("headerMeta", {
        base: profile.currency,
        display: getDisplayCurrencyCode(profile),
        lock: lockInfo,
        build: buildInfo
      });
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
      icon.appendChild(createIconImg("photos/icons/icon-currency.svg", t("currencyAlt")));

      const body = document.createElement("div");
      body.className = "item__body";

      const title = document.createElement("div");
      title.className = "item__title";
      title.textContent = isBase ? `${cur.code}${t("currencyBaseSuffix")}` : cur.code;

      const meta = document.createElement("div");
      meta.className = "item__meta";
      meta.textContent =
        cur.rateToBase === 1 && isBase
          ? t("currencyMetaBaseUnit")
          : t("currencyMetaRate", {
              code: cur.code,
              rate: cur.rateToBase.toFixed(4),
              base: profile.currency
            });

      body.appendChild(title);
      body.appendChild(meta);

      const amount = document.createElement("div");
      amount.className = "item__amount";
      amount.textContent = isBase ? t("currencyAmountBase") : t("currencyAmountAutoRate");

      const remove = document.createElement("button");
      remove.className = "item__remove";
      remove.type = "button";
      remove.dataset.currencyCode = cur.code;
      remove.textContent = isBase ? "-" : t("remove");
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
      dom.summaryIncome.textContent = t("dash");
      dom.summaryExpenses.textContent = t("dash");
      dom.summaryCredits.textContent = t("dash");
      dom.summarySavings.textContent = t("dash");
      dom.summaryHealth.textContent = t("dash");
      dom.summaryHealth.className = "summary-card__badge";
      if (dom.summaryCumulative) {
        dom.summaryCumulative.textContent = t("cumulativeSavedPrefix") + t("dash");
      }
      return;
    }

    clearAuthPanel();

    const now = new Date();
    const monthlyIncome = calcMonthlyIncome(profile, now);
    const monthlyExpenses = calcMonthlyExpenses(profile, now);
    const monthlyCredits = calcMonthlyCredit(profile, now);
    const sparpotential = calcCurrentSparpotential(profile, now);

    dom.summaryIncome.textContent = formatBaseAsDisplay(profile, monthlyIncome);
    dom.summaryExpenses.textContent = formatBaseAsDisplay(profile, monthlyExpenses);
    dom.summaryCredits.textContent = formatBaseAsDisplay(profile, monthlyCredits);
    dom.summarySavings.textContent = formatBaseAsDisplay(profile, sparpotential);

    const cumulative = calcBisJetztGespart(profile, now);
    if (dom.summaryCumulative) {
      dom.summaryCumulative.textContent =
        t("cumulativeSavedPrefix") + formatBaseAsDisplay(profile, cumulative);
    }

    let badgeText = "";
    let badgeClass = "summary-card__badge";

    if (monthlyIncome <= 0) {
      badgeText = t("badgeEnterIncome");
    } else {
      const debtRatio = monthlyIncome > 0 ? (monthlyCredits / monthlyIncome) * 100 : 0;
      const savingsRate =
        monthlyIncome > 0 ? (Math.max(0, sparpotential) / monthlyIncome) * 100 : 0;

      if (sparpotential < 0) {
        badgeText = t("badgeDeficit");
        badgeClass += " badge--bad";
      } else if (debtRatio > 40) {
        badgeText = t("badgeDebtHigh", { pct: debtRatio.toFixed(1) });
        badgeClass += " badge--warn";
      } else if (savingsRate >= 20) {
        badgeText = t("badgeVeryHealthy", { pct: savingsRate.toFixed(1) });
        badgeClass += " badge--good";
      } else {
        badgeText = t("badgeOkSavings", { pct: savingsRate.toFixed(1) });
        badgeClass += " badge--warn";
      }
    }

    dom.summaryHealth.textContent = badgeText;
    dom.summaryHealth.className = badgeClass;
  }

  function calcRecurringIncome(profile, monthDate) {
    if (!profile) return 0;
    const date = monthDate || new Date();
    if (isNaN(date)) return 0;
    const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
    return profile.incomes.reduce((sum, inc) => {
      if (inc.frequency === "once") return sum;
      const amount = Number(inc.amount) || 0;
      if (amount <= 0) return sum;
      const start = inc.startDate ? new Date(inc.startDate) : null;
      const end = inc.endDate ? new Date(inc.endDate) : null;
      // If dates are invalid, skip this income to avoid false positives
      if (start && isNaN(start)) return sum;
      if (end && isNaN(end)) return sum;
      const payDay = getPaydayDay(inc);
      const effectiveMonth = payDay > PAYDAY_CUTOFF
        ? new Date(monthStart.getFullYear(), monthStart.getMonth() - 1, 1)
        : monthStart;
      if (start && compareMonth(start, effectiveMonth) > 0) return sum;
      if (end && compareMonth(end, effectiveMonth) < 0) return sum;
      const rate = getCurrencyRate(profile, inc.currencyCode);
      const factor = inc.frequency === "yearly" ? 1 / 12 : 1;
      return sum + amount * factor * rate;
    }, 0);
  }

  function calcOneTimeIncome(profile, monthDate) {
    if (!profile) return 0;
    const date = monthDate || new Date();
    if (isNaN(date)) return 0;
    const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
    return profile.incomes.reduce((sum, inc) => {
      if (inc.frequency !== "once") return sum;
      if (!inc.startDate) return sum;
      const d = new Date(inc.startDate);
      if (isNaN(d)) return sum;
      if (
        d.getFullYear() !== monthStart.getFullYear() ||
        d.getMonth() !== monthStart.getMonth()
      ) {
        return sum;
      }
      const rate = getCurrencyRate(profile, inc.currencyCode);
      return sum + (Number(inc.amount) || 0) * rate;
    }, 0);
  }

  function calcSparpotentialForMonth(profile, monthDate) {
    if (!profile) return 0;
    const base = monthDate || new Date();
    if (isNaN(base)) return 0;
    const m = new Date(base.getFullYear(), base.getMonth(), 1);
    const incomeThis = calcMonthlyIncome(profile, m);
    const expensesThis = calcMonthlyExpenses(profile, m);
    const creditsThis = calcMonthlyCredit(profile, m);
    return incomeThis - (expensesThis + creditsThis);
  }

  function calcCumulativeSparpotentialUntil(profile, monthDateInclusive) {
    if (!profile || !monthDateInclusive) return 0;
    const earliest = getEarliestFinanceDate(profile);
    if (!earliest) return 0;
    const end = new Date(
      monthDateInclusive.getFullYear(),
      monthDateInclusive.getMonth(),
      1
    );
    if (isNaN(end)) return 0;
    let month = new Date(earliest.getFullYear(), earliest.getMonth() + 1, 1);
    if (compareMonth(month, end) > 0) return 0;
    let total = 0;
    while (compareMonth(month, end) <= 0) {
      total += calcSparpotentialForMonth(profile, month);
      month = new Date(month.getFullYear(), month.getMonth() + 1, 1);
    }
    return total;
  }

  function calcCurrentSparpotential(profile, today = new Date()) {
    if (!profile) return 0;
    const currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    return calcSparpotentialForMonth(profile, currentMonth);
  }

  function calcBisJetztGespart(profile, today = new Date()) {
    if (!profile) return 0;
    const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    if (isNaN(lastMonth)) return 0;
    const earliest = getEarliestFinanceDate(profile);
    if (!earliest) return 0;
    let m = new Date(earliest.getFullYear(), earliest.getMonth() + 1, 1);
    let total = 0;
    while (m <= lastMonth) {
      total += calcSparpotentialForMonth(profile, m);
      m = new Date(m.getFullYear(), m.getMonth() + 1, 1);
    }
    return total;
  }

  function renderIncomes(profile) {
    dom.incomeList.innerHTML = "";
    if (!profile || !profile.incomes.length) {
      const p = document.createElement("p");
      p.className = "muted small";
      p.textContent = t("emptyIncomes");
      dom.incomeList.appendChild(p);
      return;
    }

    profile.incomes.forEach(inc => {
      const item = document.createElement("div");
      item.className = "item";

      const icon = document.createElement("div");
      icon.className = "item__icon";
      icon.appendChild(createIconImg("photos/icons/icon-income.svg", t("incomeDefaultLabel")));

      const body = document.createElement("div");
      body.className = "item__body";

      const title = document.createElement("div");
      title.className = "item__title";
      title.textContent = inc.label || t("incomeDefaultLabel");

      const meta = document.createElement("div");
      meta.className = "item__meta";
      const rate = getCurrencyRate(profile, inc.currencyCode);
      const basePerMonth =
        (Number(inc.amount) || 0) *
        rate *
        (inc.frequency === "yearly" ? 1 / 12 : 1);
      const freqLabel =
        inc.frequency === "yearly"
          ? t("freqYearlyShort")
          : inc.frequency === "once"
          ? t("freqOnceShort")
          : t("freqMonthlyShort");
      meta.textContent = `${freqLabel} • ${inc.currencyCode} • ≈ ${formatBaseAsDisplay(
        profile,
        basePerMonth
      )}${t("perMonthDisplaySuffix")}`;

      body.appendChild(title);
      body.appendChild(meta);

      const amount = document.createElement("div");
      amount.className = "item__amount";
      amount.textContent = formatCurrency(inc.amount, inc.currencyCode);

      const remove = document.createElement("button");
      remove.className = "item__remove";
      remove.type = "button";
      remove.dataset.incomeId = inc.id;
      remove.textContent = t("remove");

      const startStr = formatDateShort(inc.startDate);
      const endStr = formatDateShort(inc.endDate);
      item.title = t("itemTitleIncome", {
        label: inc.label || t("incomeDefaultLabel"),
        amount: formatCurrency(inc.amount, inc.currencyCode),
        freq: freqLabel,
        start: startStr,
        end: endStr
      });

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
      p.textContent = t("emptyExpenses");
      dom.expenseList.appendChild(p);
      return;
    }

    profile.expenses.forEach(exp => {
      const metaCat = EXPENSE_CATEGORY_META[exp.category] || EXPENSE_CATEGORY_META.other;
      const categoryLabel = t(metaCat.key);

      const item = document.createElement("div");
      item.className = "item";

      const icon = document.createElement("div");
      icon.className = "item__icon";
      icon.appendChild(
        createIconImg(`photos/icons/${metaCat.icon}`, categoryLabel)
      );

      const body = document.createElement("div");
      body.className = "item__body";

      const title = document.createElement("div");
      title.className = "item__title";
      title.textContent = exp.label || categoryLabel;

      const meta = document.createElement("div");
      meta.className = "item__meta";
      const rate = getCurrencyRate(profile, exp.currencyCode);
      const basePerMonth = (Number(exp.amount) || 0) * rate;
      const freqLabel = exp.frequency === "once" ? t("freqOnceShort") : t("freqMonthlyShort");

      meta.textContent = `${categoryLabel} • ${freqLabel} • ${
        exp.currencyCode
      } • ≈ ${formatBaseAsDisplay(profile, basePerMonth)}${t("perMonthDisplaySuffix")}`;

      body.appendChild(title);
      body.appendChild(meta);

      const amount = document.createElement("div");
      amount.className = "item__amount";
      amount.textContent = formatCurrency(exp.amount, exp.currencyCode);

      const remove = document.createElement("button");
      remove.className = "item__remove";
      remove.type = "button";
      remove.dataset.expenseId = exp.id;
      remove.textContent = t("remove");

      const startStr = formatDateShort(exp.startDate);
      const endStr = formatDateShort(exp.endDate);
      item.title = t("itemTitleExpense", {
        label: exp.label || categoryLabel,
        amount: formatCurrency(exp.amount, exp.currencyCode),
        category: categoryLabel,
        freq: freqLabel,
        start: startStr,
        end: endStr
      });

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
      p.textContent = t("emptyCredits");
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
      icon.appendChild(createIconImg("photos/icons/icon-credit.svg", t("creditDefaultLabel")));

      const body = document.createElement("div");
      body.className = "item__body";

      const title = document.createElement("div");
      title.className = "item__title";
      title.textContent = cr.name || t("creditDefaultLabel");

      const meta = document.createElement("div");
      meta.className = "item__meta";
      const lender = cr.lender || t("creditUnknownLender");
      meta.textContent = t("creditMeta", {
        lender,
        start: formatMonthYear(cr.startDate) || t("dash"),
        remainingInstallments: stats.remainingInstallments,
        end: formatMonthYear(stats.endDate)
      });

      body.appendChild(title);
      body.appendChild(meta);

      const amount = document.createElement("div");
      amount.className = "item__amount";
      const totalInterestStr =
        stats.totalInterest > 0
          ? `<br><small>${t("creditTotalInterest", {
              amount: formatCurrency(stats.totalInterest, cr.currencyCode)
            })}</small>`
          : "";
      amount.innerHTML = `
        <div>${t("creditPerMonth", { amount: formatCurrency(cr.monthlyRate, cr.currencyCode) })}</div>
        <small>${t("creditRemainingVolume", {
          amount: formatCurrency(stats.remainingVolume, cr.currencyCode)
        })}${totalInterestStr}</small>
      `;

      const remove = document.createElement("button");
      remove.className = "item__remove";
      remove.type = "button";
      remove.dataset.creditId = cr.id;
      remove.textContent = t("remove");

      const startStr = formatDateShort(cr.startDate);
      const endStr = formatDateShort(stats.endDate);
      item.title = t("itemTitleCredit", {
        name: cr.name || t("creditDefaultLabel"),
        lender,
        payment: formatCurrency(cr.monthlyRate, cr.currencyCode),
        installments: cr.totalInstallments,
        interest: (cr.interestRate || 0).toFixed(2),
        start: startStr,
        end: endStr,
        remaining: formatCurrency(stats.remainingVolume, cr.currencyCode)
      });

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
      tdStatus.textContent = savings < 0 ? t("tableStatusDeficit") : t("tableStatusPlus");

      tr.appendChild(tdMonth);
      tr.appendChild(tdCredit);
      tr.appendChild(tdBase);
      tr.appendChild(tdTotal);
      tr.appendChild(tdSavings);
      tr.appendChild(tdStatus);

      tr.title = t("tableTitleCumulative", {
        month: m.fullLabel,
        amount: formatBaseAsDisplay(profile, cumulative)
      });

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
      console.error("Failed to refresh exchange rates:", err)
    );
  }

  async function refreshExchangeRates(profile) {
    if (!profile || !window.fetch) return;
    const base = profile.currency.toUpperCase();
    const codes = profile.currencies
      .map(c => c.code.toUpperCase())
      .filter(code => code !== base);

    if (!codes.length) return;

    try {
      const rates = await fetchLiveFxRates(base, codes);
      if (!rates) return;

      let updatedAny = false;
      profile.currencies.forEach(cur => {
        const code = cur.code.toUpperCase();
        if (code === base) {
          cur.rateToBase = 1;
          return;
        }
        const r = rates[code];
        if (typeof r === "number" && isFinite(r) && r > 0) {
          // API providers return "1 base = r quote".
          // Our model stores "1 quote = rateToBase base".
          cur.rateToBase = 1 / r;
          updatedAny = true;
        }
      });

      if (updatedAny) {
        profile.lastRatesUpdate = Date.now();
        saveState();
        render();
      }
    } catch (e) {
      console.error("Failed to load exchange rates:", e);
    }
  }

  async function fetchJsonWithTimeout(url, timeoutMs) {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const t = controller
      ? window.setTimeout(() => {
          try {
            controller.abort();
          } catch (e) {}
        }, timeoutMs)
      : null;

    try {
      const res = await fetch(url, controller ? { signal: controller.signal } : undefined);
      if (!res.ok) throw new Error("HTTP " + res.status);
      return await res.json();
    } finally {
      if (t) window.clearTimeout(t);
    }
  }

  // Returns an object mapping code -> (1 base = r code)
  async function fetchLiveFxRates(base, symbols) {
    const baseUpper = (base || "EUR").toUpperCase();
    const wanted = Array.isArray(symbols)
      ? symbols.map(s => (s || "").toUpperCase()).filter(Boolean)
      : [];

    // Provider 1: open.er-api.com (broad currency coverage + simple response)
    try {
      const url = `https://open.er-api.com/v6/latest/${encodeURIComponent(baseUpper)}`;
      const data = await fetchJsonWithTimeout(url, 9000);
      const map = (data && (data.rates || data.conversion_rates)) || null;
      if (data && data.result === "success" && map && typeof map === "object") {
        const out = {};
        wanted.forEach(code => {
          const r = map[code];
          if (typeof r === "number" && isFinite(r) && r > 0) out[code] = r;
        });
        if (Object.keys(out).length) return out;
      }
    } catch (e) {
      console.warn("FX provider open.er-api failed:", e);
    }

    // Provider 2: frankfurter.app (ECB-based; may not support all currencies)
    try {
      const to = wanted.join(",");
      const url = `https://api.frankfurter.app/latest?from=${encodeURIComponent(
        baseUpper
      )}&to=${encodeURIComponent(to)}`;
      const data = await fetchJsonWithTimeout(url, 9000);
      const map = data && data.rates;
      if (data && map && typeof map === "object") {
        const out = {};
        wanted.forEach(code => {
          const r = map[code];
          if (typeof r === "number" && isFinite(r) && r > 0) out[code] = r;
        });
        if (Object.keys(out).length) return out;
      }
    } catch (e) {
      console.warn("FX provider frankfurter failed:", e);
    }

    // Provider 3: exchangerate.host (kept for compatibility; can fail for many users)
    try {
      const symbols = wanted.join(",");
      const url = `${FX_API_URL}?base=${encodeURIComponent(
        baseUpper
      )}&symbols=${encodeURIComponent(symbols)}`;
      const data = await fetchJsonWithTimeout(url, 9000);
      const map = data && data.rates;
      if (data && map && typeof map === "object") {
        const out = {};
        wanted.forEach(code => {
          const r = map[code];
          if (typeof r === "number" && isFinite(r) && r > 0) out[code] = r;
        });
        if (Object.keys(out).length) return out;
      }
    } catch (e) {
      console.warn("FX provider exchangerate.host failed:", e);
    }

    // All providers failed -> keep existing rates (offline fallback remains in getOfflineRateToBase)
    return null;
  }

  function isOnceInMonth(startDateLike, monthDate) {
    if (!startDateLike) return false;
    const d = parseDateLike(startDateLike);
    if (!d) return false;
    return (
      d.getFullYear() === monthDate.getFullYear() &&
      d.getMonth() === monthDate.getMonth()
    );
  }

  function parseDateLike(value) {
    if (!value) return null;
    if (value instanceof Date) return isNaN(value) ? null : value;
    if (typeof value !== "string") return null;
    const trimmed = value.trim();
    if (!trimmed) return null;

    // ISO (input[type=date]) -> YYYY-MM-DD
    const iso = new Date(trimmed);
    if (!isNaN(iso)) return iso;

    // German format -> DD.MM.YYYY
    const m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(trimmed);
    if (m) {
      const day = Number(m[1]);
      const month = Number(m[2]);
      const year = Number(m[3]);
      const d = new Date(year, month - 1, day);
      return isNaN(d) ? null : d;
    }

    return null;
  }

  function isInMonthRange(startLike, endLike, monthDate) {
    const start = startLike ? parseDateLike(startLike) : null;
    const end = endLike ? parseDateLike(endLike) : null;
    // If a date was provided but can't be parsed, treat it as inactive.
    if (startLike && !start) return false;
    if (endLike && !end) return false;
    if (start && compareMonth(start, monthDate) > 0) return false;
    if (end && compareMonth(end, monthDate) < 0) return false;
    return true;
  }

  const PAYDAY_CUTOFF = 21;

  function getPaydayDay(inc) {
    if (!inc || !inc.startDate) return 1;
    const d = parseDateLike(inc.startDate);
    if (!d) return 1;
    const day = d.getDate();
    return Math.min(Math.max(day, 1), 31);
  }

  function calcMonthlyIncome(profile, monthDate) {
    if (!profile) return 0;
    const date = monthDate || new Date();
    if (isNaN(date)) return 0;
    const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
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

      const payDay = getPaydayDay(inc);
      const effectiveMonth = payDay > PAYDAY_CUTOFF
        ? new Date(monthStart.getFullYear(), monthStart.getMonth() - 1, 1)
        : monthStart;
      const active = isInMonthRange(inc.startDate, inc.endDate, effectiveMonth);
      if (!active) {
        return sum;
      }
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
      const label = d.toLocaleDateString(getLocale(), { month: "short" });
      const fullLabel = d.toLocaleDateString(getLocale(), {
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
      console.warn(t("chartWarnNotLoaded"));
      return;
    }

    charts.budgetPie = new Chart(dom.budgetPieCanvas, {
      type: "doughnut",
      data: {
        labels: [t("chartLabelCredits"), t("chartLabelFixedCosts"), t("chartLabelSavings")],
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
            label: t("chartLineSavingsLabel"),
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
            label: t("chartBarCreditRemainingLabel"),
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

      if (dom.creditsRemainingTotal) {
        const span = dom.creditsRemainingTotal.querySelector("span") || dom.creditsRemainingTotal;
        span.textContent = "–";
        dom.creditsRemainingTotal.classList.remove("chart-metric--neon");
        dom.creditsRemainingTotal.style.removeProperty("--metric-color");
      }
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
    let totalBaseRemaining = 0;
    let totalBasePayable = 0;
    profile.credits.forEach(cr => {
      const stats = getCreditStats(cr, now);
      const rateToBase = getCurrencyRate(profile, cr.currencyCode);
      const baseRemaining = stats.remainingVolume * rateToBase;
      totalBaseRemaining += baseRemaining;

      const totalInstallments = Number(cr.totalInstallments) || 0;
      const monthlyRate = Number(cr.monthlyRate) || 0;
      const basePayable = totalInstallments > 0 && monthlyRate > 0 ? totalInstallments * monthlyRate * rateToBase : 0;
      totalBasePayable += basePayable;

      creditLabels.push(cr.name || t("creditDefaultLabel"));
      creditData.push(round2(baseRemaining / displayRate));
    });

    charts.creditsBar.data.labels = creditLabels;
    charts.creditsBar.data.datasets[0].data = creditData;
    charts.creditsBar.update();

    if (dom.creditsRemainingTotal) {
      const span = dom.creditsRemainingTotal.querySelector("span") || dom.creditsRemainingTotal;
      span.textContent = t("creditsRemainingTotalToday", {
        amount: formatBaseAsDisplay(profile, totalBaseRemaining)
      });

      // Fluorescent color changes as remaining approaches 0.
      // Progress is based on remaining vs total payable (all credits).
      const progress =
        totalBasePayable > 0
          ? clamp01(1 - totalBaseRemaining / totalBasePayable)
          : totalBaseRemaining <= 0
            ? 1
            : 0;

      const neonColor = pickNeonColorByProgress(progress);
      dom.creditsRemainingTotal.classList.add("chart-metric--neon");
      dom.creditsRemainingTotal.style.setProperty("--metric-color", neonColor);
    }
  }

  function clamp01(x) {
    const n = Number(x);
    if (!isFinite(n)) return 0;
    if (n < 0) return 0;
    if (n > 1) return 1;
    return n;
  }

  function pickNeonColorByProgress(progress01) {
    // Uses existing palette accents used throughout the app.
    // 0% progress (just started) -> danger red
    // mid -> warning yellow
    // near done -> success green
    // 100% -> accent cyan
    if (progress01 >= 0.999) return "#38bdf8";
    if (progress01 >= 0.75) return "#4ade80";
    if (progress01 >= 0.45) return "#facc15";
    return "#f97373";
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
      console.error("Export failed:", e);
      alert("Export failed: " + e.message);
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
        if (
          (json && json.type === "encrypted-profile" && json.ciphertext) ||
          (json && json.ciphertext && json.salt && json.iv)
        ) {
          state.pendingImport = {
            json,
            profileName: json.profileName || json.name || "Profile"
          };
          closeSidebarUnlock();
          clearAuthPanel();
          render();
          return;
        }

        const rawProfile = await importProfileFromJson(json);
        const profile = normalizeProfile(rawProfile, { keepId: false });
        state.profiles.push(profile);
        state.activeProfileId = profile.id;
        if (hasProfilePassword(profile)) {
          markProfileUnlocked(profile.id);
        }
        closeSidebarUnlock();
        saveState();
        render();
      } catch (e) {
        console.error("Import failed:", e);
        alert("Import failed: " + e.message);
      } finally {
        dom.importProfileInput.value = "";
      }
    };
    reader.readAsText(file);
  }

  async function importProfileFromJsonWithPassword(json, password) {
    if (json && json.type === "encrypted-profile" && json.ciphertext) {
      if (!window.crypto || !window.crypto.subtle) {
        throw new Error(
          "Encrypted profile, but your browser does not support the Web Crypto API."
        );
      }
      if (!password) {
        throw new Error("Import canceled — no password entered.");
      }

      const { hashBase64 } = await derivePasswordHash(password, json.passwordSalt);
      if (hashBase64 !== json.passwordHash) {
        throw new Error("Password is incorrect.");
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

    if (json && json.ciphertext && json.salt && json.iv) {
      if (!window.crypto || !window.crypto.subtle) {
        throw new Error(
          "Encrypted profile from an older version; cryptographic functions not available."
        );
      }
      if (!password) {
        throw new Error("Import canceled — no password entered.");
      }
      const data = await decryptLegacyExport(password, json.salt, json.iv, json.ciphertext);
      return data.profile || data;
    }

    return importProfileFromJson(json);
  }

  async function importProfileFromJson(json) {
    if (json && json.type === "encrypted-profile" && json.ciphertext) {
      throw new Error("Password required for encrypted profile.");
    }

    if (json && json.type === "plain-profile" && json.profile) {
      return json.profile;
    }

    if (json && json.ciphertext && json.salt && json.iv) {
      throw new Error("Password required for encrypted profile.");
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
      return new Intl.NumberFormat(getLocale(), {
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
    return d.toLocaleDateString(getLocale(), { month: "short", year: "numeric" });
  }

  function formatDateShort(dateLike) {
    if (!dateLike) return "–";
    const d = new Date(dateLike);
    if (isNaN(d)) return "–";
    return d.toLocaleDateString(getLocale());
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
