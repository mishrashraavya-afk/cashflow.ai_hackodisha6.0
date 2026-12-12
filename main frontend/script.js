window.addEventListener("load", function () {
    const splash = document.getElementById("splash-screen");

    setTimeout(function () {
        splash.classList.add("splash-hidden");
    }, 2500);
});

const slider = document.getElementById("expense-slider");
const expenseValue = document.getElementById("expense-value");
const balance = document.getElementById("preview-balance");
const riskMessage = document.getElementById("risk-message");

const initialBalance = 85400;

slider.addEventListener("input", function () {
    const expense = Number(slider.value);
    const remaining = initialBalance - expense;

    expenseValue.textContent = "₹" + expense.toLocaleString("en-IN");
    balance.textContent = "₹" + remaining.toLocaleString("en-IN");

    riskMessage.textContent = remaining < 0
        ? "Warning: Projected cash shortfall!"
        : remaining < 20000
        ? "Caution: Low cash balance."
        : "Cash balance remains positive.";

    riskMessage.style.color = remaining < 0
        ? "#EF4444" : remaining < 20000
        ? "#F59E0B" : "var(--primary)";
});

const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Demo interface only. Use Explore Demo to continue.");
});

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("toggle-password");

togglePassword.addEventListener("click", function () {
    const isHidden = passwordInput.type === "password";

    passwordInput.type = isHidden ? "text" : "password";
    togglePassword.textContent = isHidden ? "Hide" : "Show";
    togglePassword.setAttribute("aria-label",
        isHidden ? "Hide password" : "Show password");
});

const themeToggle = document.getElementById("theme-toggle");
const root = document.documentElement;

function applyTheme(theme) {
    root.setAttribute("data-theme", theme);

    themeToggle.textContent = theme === "dark"
        ? "☀ Light mode" : "☾ Dark mode";

    localStorage.setItem("cashflow-theme", theme);
}

themeToggle.addEventListener("click", function () {
    const current = root.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
});

applyTheme(localStorage.getItem("cashflow-theme") || "dark");

const translations = {
    en: {
        welcome: "Welcome back",
        subtitle: "Sign in to your financial workspace.",
        email: "Email address",
        password: "Password",
        signIn: "Sign in",
        demo: "Explore Demo"
    },

    hi: {
        welcome: "आपका फिर से स्वागत है",
        subtitle: "अपने वित्तीय कार्यक्षेत्र में साइन इन करें।",
        email: "ईमेल पता",
        password: "पासवर्ड",
        signIn: "साइन इन करें",
        demo: "डेमो देखें"
    },

    or: {
        welcome: "ପୁଣି ସ୍ୱାଗତ",
        subtitle: "ଆପଣଙ୍କ ଆର୍ଥିକ କାର୍ଯ୍ୟକ୍ଷେତ୍ରରେ ସାଇନ୍ ଇନ୍ କରନ୍ତୁ।",
        email: "ଇମେଲ୍ ଠିକଣା",
        password: "ପାସୱାର୍ଡ",
        signIn: "ସାଇନ୍ ଇନ୍ କରନ୍ତୁ",
        demo: "ଡେମୋ ଦେଖନ୍ତୁ"
    }
};

const languageSelect = document.getElementById("language-select");
function changeLanguage(language) {
    
document.querySelectorAll("[data-translate]").forEach(element => {
    const key = element.getAttribute("data-translate");

    const translatedText =
        translations[language]?.[key] ??
        translations.en[key];

    if (translatedText !== undefined) {
        element.textContent = translatedText;
    }
});


    
document.querySelectorAll("[data-placeholder]").forEach(element => {
    const key = element.getAttribute("data-placeholder");

    const translatedPlaceholder =
        translations[language]?.[key] ??
        translations.en[key];

    if (translatedPlaceholder !== undefined) {
        element.placeholder = translatedPlaceholder;
    }
});


    document.documentElement.lang = language;
    localStorage.setItem("cashflow-language", language);
}
languageSelect.addEventListener("change", function () {
    changeLanguage(languageSelect.value);
});

Object.assign(translations.en, {
    emailPlaceholder: "Enter your email",
    passwordPlaceholder: "Enter your password",
    newUser: "New to CashFlow AI?",
    register: "Create account"
});

Object.assign(translations.hi, {
    emailPlaceholder: "अपना ईमेल दर्ज करें",
    passwordPlaceholder: "अपना पासवर्ड दर्ज करें",
    newUser: "CashFlow AI पर नए हैं?",
    register: "खाता बनाएं"
});

Object.assign(translations.or, {
    emailPlaceholder: "ଆପଣଙ୍କ ଇମେଲ୍ ଲେଖନ୍ତୁ",
    passwordPlaceholder: "ଆପଣଙ୍କ ପାସୱାର୍ଡ ଲେଖନ୍ତୁ",
    newUser: "CashFlow AI ରେ ନୂଆ କି?",
    register: "ଆକାଉଣ୍ଟ ଖୋଲନ୍ତୁ"
});

Object.assign(translations.en, {
    money: "Your money.",
    future: "Your future.",
    projectedBalance: "Projected cash balance",
    plannedPurchase: "Simulate a planned purchase"
});

Object.assign(translations.hi, {
    money: "आपका पैसा।",
    future: "आपका भविष्य।",
    projectedBalance: "अनुमानित नकद शेष",
    plannedPurchase: "नियोजित खरीद का अनुमान लगाएं"
});

Object.assign(translations.or, {
    money: "ଆପଣଙ୍କ ଟଙ୍କା।",
    future: "ଆପଣଙ୍କ ଭବିଷ୍ୟତ।",
    projectedBalance: "ଆନୁମାନିକ ନଗଦ ରାଶି",
    plannedPurchase: "ଯୋଜିତ କ୍ରୟର ଆକଳନ କରନ୍ତୁ"
});

Object.assign(translations.en, {
    noExpense: "No additional expense.",
    highRisk: "Warning: Projected cash shortfall!",
    lowCash: "Caution: Low cash balance.",
    safeCash: "Cash balance remains positive."
});

Object.assign(translations.hi, {
    noExpense: "कोई अतिरिक्त खर्च नहीं।",
    highRisk: "चेतावनी: नकदी की संभावित कमी!",
    lowCash: "सावधान: कम नकद शेष।",
    safeCash: "नकद शेष सकारात्मक है।"
});

Object.assign(translations.or, {
    noExpense: "କୌଣସି ଅତିରିକ୍ତ ଖର୍ଚ୍ଚ ନାହିଁ।",
    highRisk: "ଚେତାବନୀ: ସମ୍ଭାବ୍ୟ ନଗଦ ଅଭାବ!",
    lowCash: "ସତର୍କତା: କମ୍ ନଗଦ ରାଶି।",
    safeCash: "ନଗଦ ରାଶି ସକାରାତ୍ମକ ଅଛି।"
});

function updateRiskMessage() {
    const language = languageSelect.value;
    const expense = Number(slider.value);
    const remaining = initialBalance - expense;

    const key = expense === 0 ? "noExpense"
        : remaining < 0 ? "highRisk"
        : remaining < 20000 ? "lowCash"
        : "safeCash";

    riskMessage.textContent = translations[language][key];
}

Object.assign(translations.en, {
    lightMode: "Light mode",
    darkMode: "Dark mode",
    show: "Show",
    hide: "Hide"
});

Object.assign(translations.hi, {
    lightMode: "लाइट मोड",
    darkMode: "डार्क मोड",
    show: "दिखाएं",
    hide: "छिपाएं"
});

Object.assign(translations.or, {
    lightMode: "ଲାଇଟ୍ ମୋଡ୍",
    darkMode: "ଡାର୍କ ମୋଡ୍",
    show: "ଦେଖାନ୍ତୁ",
    hide: "ଲୁଚାନ୍ତୁ"
});

function updateButtonLanguage() {
    const t = translations[languageSelect.value];
    const isDark = root.getAttribute("data-theme") === "dark";
    const isHidden = passwordInput.type === "password";

    themeToggle.textContent = isDark
        ? "☀ " + t.lightMode
        : "☾ " + t.darkMode;

    togglePassword.textContent = isHidden ? t.show : t.hide;
    togglePassword.setAttribute("aria-label", isHidden ? t.show : t.hide);
}

Object.assign(translations.en, {
    tagline: "Plan today. Prepare for tomorrow.",
    loading: "Preparing your workspace...",
    description: "Make smarter financial decisions with intelligent cash flow planning.",
    today: "Today",
    nextDays: "Next 30 days",
    growth: "growth"
});

Object.assign(translations.hi, {
    tagline: "आज योजना बनाएं। कल के लिए तैयार रहें।",
    loading: "आपका कार्यक्षेत्र तैयार हो रहा है...",
    description: "बेहतर नकदी प्रवाह योजना से समझदारी भरे वित्तीय निर्णय लें।",
    today: "आज",
    nextDays: "अगले 30 दिन",
    growth: "वृद्धि"
});

Object.assign(translations.or, {
    tagline: "ଆଜି ଯୋଜନା କରନ୍ତୁ। ଆସନ୍ତାକାଲି ପାଇଁ ପ୍ରସ୍ତୁତ ରୁହନ୍ତୁ।",
    loading: "ଆପଣଙ୍କ କାର୍ଯ୍ୟକ୍ଷେତ୍ର ପ୍ରସ୍ତୁତ ହେଉଛି...",
    description: "ଉନ୍ନତ ନଗଦ ପ୍ରବାହ ଯୋଜନା ସହ ସଠିକ୍ ଆର୍ଥିକ ନିଷ୍ପତ୍ତି ନିଅନ୍ତୁ।",
    today: "ଆଜି",
    nextDays: "ଆଗାମୀ 30 ଦିନ",
    growth: "ବୃଦ୍ଧି"
});

Object.assign(translations.en, {
    fullName: "Full name",
    namePlaceholder: "Enter your name",
    createPassword: "Create a password",
    confirmPassword: "Confirm password",
    confirmPlaceholder: "Confirm your password",
    continueBtn: "Continue →",
    existingAccount: "Already have an account?"
});

Object.assign(translations.hi, {
    fullName: "पूरा नाम",
    namePlaceholder: "अपना नाम दर्ज करें",
    createPassword: "पासवर्ड बनाएं",
    confirmPassword: "पासवर्ड की पुष्टि करें",
    confirmPlaceholder: "पासवर्ड दोबारा दर्ज करें",
    continueBtn: "आगे बढ़ें →",
    existingAccount: "पहले से खाता है?"
});

Object.assign(translations.or, {
    fullName: "ପୂର୍ଣ୍ଣ ନାମ",
    namePlaceholder: "ଆପଣଙ୍କ ନାମ ଲେଖନ୍ତୁ",
    createPassword: "ପାସୱାର୍ଡ ତିଆରି କରନ୍ତୁ",
    confirmPassword: "ପାସୱାର୍ଡ ନିଶ୍ଚିତ କରନ୍ତୁ",
    confirmPlaceholder: "ପାସୱାର୍ଡ ପୁଣି ଲେଖନ୍ତୁ",
    continueBtn: "ଆଗକୁ ବଢ଼ନ୍ତୁ →",
    existingAccount: "ପୂର୍ବରୁ ଆକାଉଣ୍ଟ ଅଛି କି?"
});

Object.assign(translations.en, {
    journeyTitle: "Start your financial",
    journeyHighlight: "journey today.",
    journeyDescription: "Plan your finances and understand your cash flow.",
    registerSubtitle: "Start your journey with CashFlow AI.",
    passwordLength: "Password must contain at least 8 characters.",
    passwordMismatch: "Passwords do not match.",
    registerSuccess: "Demo validation successful!"
});

Object.assign(translations.hi, {
    journeyTitle: "अपनी वित्तीय",
    journeyHighlight: "यात्रा आज शुरू करें।",
    journeyDescription: "अपने वित्त की योजना बनाएं और नकदी प्रवाह को समझें।",
    registerSubtitle: "CashFlow AI के साथ अपनी यात्रा शुरू करें।",
    passwordLength: "पासवर्ड में कम से कम 8 अक्षर होने चाहिए।",
    passwordMismatch: "पासवर्ड मेल नहीं खाते।",
    registerSuccess: "डेमो सत्यापन सफल!"
});

Object.assign(translations.or, {
    journeyTitle: "ଆପଣଙ୍କ ଆର୍ଥିକ",
    journeyHighlight: "ଯାତ୍ରା ଆଜି ଆରମ୍ଭ କରନ୍ତୁ।",
    journeyDescription: "ଆପଣଙ୍କ ଆର୍ଥିକ ଯୋଜନା କରନ୍ତୁ ଏବଂ ନଗଦ ପ୍ରବାହ ବୁଝନ୍ତୁ।",
    registerSubtitle: "CashFlow AI ସହିତ ଆପଣଙ୍କ ଯାତ୍ରା ଆରମ୍ଭ କରନ୍ତୁ।",
    passwordLength: "ପାସୱାର୍ଡରେ ଅତି କମରେ 8ଟି ଅକ୍ଷର ରହିବା ଆବଶ୍ୟକ।",
    passwordMismatch: "ପାସୱାର୍ଡ ମେଳ ଖାଉନାହିଁ।",
    registerSuccess: "ଡେମୋ ଯାଞ୍ଚ ସଫଳ ହେଲା!"
});

Object.assign(translations.en, {
    financialGrowth: "Financial growth",
    privacyFeature: "Privacy-focused AI",
    simulationFeature: "Smart financial simulations",
    languageFeature: "Regional language support"
});

Object.assign(translations.hi, {
    financialGrowth: "वित्तीय वृद्धि",
    privacyFeature: "गोपनीयता केंद्रित AI",
    simulationFeature: "स्मार्ट वित्तीय सिमुलेशन",
    languageFeature: "क्षेत्रीय भाषा समर्थन"
});

Object.assign(translations.or, {
    financialGrowth: "ଆର୍ଥିକ ବୃଦ୍ଧି",
    privacyFeature: "ଗୋପନୀୟତା କେନ୍ଦ୍ରିତ AI",
    simulationFeature: "ସ୍ମାର୍ଟ ଆର୍ଥିକ ସିମୁଲେସନ୍",
    languageFeature: "ଆଞ୍ଚଳିକ ଭାଷା ସମର୍ଥନ"
});

Object.assign(translations.en, {
    professionStep: "Step 1 of 2",
    professionTitle: "Let's personalise your workspace.",
    professionSubtitle: "Select the profile that best describes you.",
    professionFooter: "Your profile personalises your experience."
});

Object.assign(translations.hi, {
    professionStep: "चरण 1 / 2",
    professionTitle: "अपने कार्यक्षेत्र को व्यक्तिगत बनाएं।",
    professionSubtitle: "अपनी प्रोफ़ाइल चुनें।",
    professionFooter: "आपकी प्रोफ़ाइल आपके अनुभव को व्यक्तिगत बनाती है।"
});

Object.assign(translations.or, {
    professionStep: "ପର୍ଯ୍ୟାୟ 1 / 2",
    professionTitle: "ଆପଣଙ୍କ କାର୍ଯ୍ୟକ୍ଷେତ୍ରକୁ ବ୍ୟକ୍ତିଗତ କରନ୍ତୁ।",
    professionSubtitle: "ଆପଣଙ୍କ ପ୍ରୋଫାଇଲ୍ ବାଛନ୍ତୁ।",
    professionFooter: "ଆପଣଙ୍କ ପ୍ରୋଫାଇଲ୍ ଅନୁସାରେ ଅନୁଭବ ବଦଳିବ।"
});

Object.assign(translations.en, {
    farmer: "Farmer",
    farmerDesc: "Manage crop income, seasonal expenses and agricultural finances.",

    smallBusiness: "Small Business Owner",
    smallBusinessDesc: "Track sales, inventory and everyday business expenses.",

    largeBusiness: "Large Business Owner",
    largeBusinessDesc: "Manage operational costs, payroll and financial forecasts.",

    individual: "Individual",
    individualDesc: "Plan your income, savings and personal expenses."
});

Object.assign(translations.hi, {
    farmer: "किसान",
    farmerDesc: "फसल की आय, मौसमी खर्च और कृषि वित्त का प्रबंधन करें।",

    smallBusiness: "छोटे व्यवसाय के मालिक",
    smallBusinessDesc: "बिक्री, स्टॉक और दैनिक व्यावसायिक खर्चों पर नज़र रखें।",

    largeBusiness: "बड़े व्यवसाय के मालिक",
    largeBusinessDesc: "संचालन लागत, वेतन और वित्तीय पूर्वानुमान का प्रबंधन करें।",

    individual: "व्यक्तिगत उपयोगकर्ता",
    individualDesc: "अपनी आय, बचत और व्यक्तिगत खर्चों की योजना बनाएं।"
});

Object.assign(translations.or, {
    farmer: "ଚାଷୀ",
    farmerDesc: "ଫସଲ ଆୟ, ଋତୁକାଳୀନ ଖର୍ଚ୍ଚ ଏବଂ କୃଷି ଅର୍ଥ ପରିଚାଳନା କରନ୍ତୁ।",

    smallBusiness: "କ୍ଷୁଦ୍ର ବ୍ୟବସାୟୀ",
    smallBusinessDesc: "ବିକ୍ରୟ, ଷ୍ଟକ୍ ଏବଂ ଦୈନିକ ବ୍ୟବସାୟ ଖର୍ଚ୍ଚର ହିସାବ ରଖନ୍ତୁ।",

    largeBusiness: "ବୃହତ ବ୍ୟବସାୟୀ",
    largeBusinessDesc: "ପରିଚାଳନା ଖର୍ଚ୍ଚ, ଦରମା ଏବଂ ଆର୍ଥିକ ପୂର୍ବାନୁମାନ ପରିଚାଳନା କରନ୍ତୁ।",

    individual: "ବ୍ୟକ୍ତିଗତ ବ୍ୟବହାରକାରୀ",
    individualDesc: "ଆପଣଙ୍କ ଆୟ, ସଞ୍ଚୟ ଏବଂ ବ୍ୟକ୍ତିଗତ ଖର୍ଚ୍ଚର ଯୋଜନା କରନ୍ତୁ।"
});

Object.assign(translations.en, {
    financialStep: "Step 2 of 2",
    financialTitle: "Set up your finances.",
    financialSubtitle: "Let's build your personalised financial workspace.",
    backBtn: "← Back",
    launchDashboard: "Launch Dashboard →"
});

Object.assign(translations.hi, {
    financialStep: "चरण 2 / 2",
    financialTitle: "अपने वित्त की योजना बनाएं।",
    financialSubtitle: "अपना व्यक्तिगत वित्तीय कार्यक्षेत्र बनाएं।",
    backBtn: "← वापस",
    launchDashboard: "डैशबोर्ड खोलें →"
});

Object.assign(translations.or, {
    financialStep: "ପର୍ଯ୍ୟାୟ 2 / 2",
    financialTitle: "ଆପଣଙ୍କ ଅର୍ଥର ଯୋଜନା କରନ୍ତୁ।",
    financialSubtitle: "ଆପଣଙ୍କ ବ୍ୟକ୍ତିଗତ ଆର୍ଥିକ କାର୍ଯ୍ୟକ୍ଷେତ୍ର ତିଆରି କରନ୍ତୁ।",
    backBtn: "← ପଛକୁ",
    launchDashboard: "ଡ୍ୟାସବୋର୍ଡ ଖୋଲନ୍ତୁ →"
});

Object.assign(translations.en, {
    startingCash: "Starting cash balance (₹)",
    monthlyIncome: "Expected monthly income (₹)",
    monthlyExpenses: "Expected monthly expenses (₹)",

    cashHint: "Your currently available cash.",
    incomeHint: "Your estimated monthly cash inflow.",
    expenseHint: "Your estimated monthly cash outflow.",

    cashPlaceholder: "e.g. 50000",
    incomePlaceholder: "e.g. 35000",
    expensePlaceholder: "e.g. 20000"
});

Object.assign(translations.hi, {
    startingCash: "वर्तमान नकद राशि (₹)",
    monthlyIncome: "अनुमानित मासिक आय (₹)",
    monthlyExpenses: "अनुमानित मासिक खर्च (₹)",

    cashHint: "आपके पास वर्तमान में उपलब्ध नकद राशि।",
    incomeHint: "हर महीने आने वाली अनुमानित राशि।",
    expenseHint: "हर महीने खर्च होने वाली अनुमानित राशि।",

    cashPlaceholder: "जैसे 50000",
    incomePlaceholder: "जैसे 35000",
    expensePlaceholder: "जैसे 20000"
});

Object.assign(translations.or, {
    startingCash: "ବର୍ତ୍ତମାନର ନଗଦ ରାଶି (₹)",
    monthlyIncome: "ଆନୁମାନିକ ମାସିକ ଆୟ (₹)",
    monthlyExpenses: "ଆନୁମାନିକ ମାସିକ ଖର୍ଚ୍ଚ (₹)",

    cashHint: "ଆପଣଙ୍କ ପାଖରେ ବର୍ତ୍ତମାନ ଥିବା ନଗଦ ରାଶି।",
    incomeHint: "ପ୍ରତି ମାସର ଆନୁମାନିକ ଆୟ।",
    expenseHint: "ପ୍ରତି ମାସର ଆନୁମାନିକ ଖର୍ଚ୍ଚ।",

    cashPlaceholder: "ଯଥା 50000",
    incomePlaceholder: "ଯଥା 35000",
    expensePlaceholder: "ଯଥା 20000"
});

Object.assign(translations.en, {
    livePreview: "Live Financial Preview",
    liveStatus: "● Live",
    closingBalance: "Projected monthly closing balance",
    netCashflow: "Monthly net cash flow",
    financialInitial: "Enter your financial details to begin.",
    financialShortfall: "Warning: Projected cash shortfall.",
    financialNegative: "Caution: Monthly expenses exceed income.",
    financialBreakEven: "Monthly cash flow is at break-even.",
    financialPositive: "Positive monthly cash flow.",
    invalidFinancial: "Please enter valid financial amounts.",
    financialReady: "Financial profile ready! Dashboard coming next."
});

Object.assign(translations.hi, {
    livePreview: "लाइव वित्तीय पूर्वावलोकन",
    liveStatus: "● लाइव",
    closingBalance: "अनुमानित मासिक शेष राशि",
    netCashflow: "मासिक शुद्ध नकदी प्रवाह",
    financialInitial: "अपनी वित्तीय जानकारी दर्ज करें।",
    financialShortfall: "चेतावनी: नकदी की संभावित कमी।",
    financialNegative: "सावधान: मासिक खर्च आय से अधिक है।",
    financialBreakEven: "मासिक आय और खर्च बराबर हैं।",
    financialPositive: "सकारात्मक मासिक नकदी प्रवाह।",
    invalidFinancial: "कृपया सही वित्तीय राशि दर्ज करें।",
    financialReady: "वित्तीय प्रोफ़ाइल तैयार है!"
});

Object.assign(translations.or, {
    livePreview: "ଲାଇଭ୍ ଆର୍ଥିକ ପୂର୍ବାବଲୋକନ",
    liveStatus: "● ଲାଇଭ୍",
    closingBalance: "ଆନୁମାନିକ ମାସିକ ଶେଷ ରାଶି",
    netCashflow: "ମାସିକ ନିଟ୍ ନଗଦ ପ୍ରବାହ",
    financialInitial: "ଆପଣଙ୍କ ଆର୍ଥିକ ତଥ୍ୟ ପ୍ରବେଶ କରନ୍ତୁ।",
    financialShortfall: "ଚେତାବନୀ: ନଗଦ ରାଶିର ସମ୍ଭାବ୍ୟ ଅଭାବ।",
    financialNegative: "ସତର୍କତା: ମାସିକ ଖର୍ଚ୍ଚ ଆୟଠାରୁ ଅଧିକ।",
    financialBreakEven: "ମାସିକ ଆୟ ଏବଂ ଖର୍ଚ୍ଚ ସମାନ।",
    financialPositive: "ସକାରାତ୍ମକ ମାସିକ ନଗଦ ପ୍ରବାହ।",
    invalidFinancial: "ଦୟାକରି ସଠିକ୍ ଆର୍ଥିକ ରାଶି ପ୍ରବେଶ କରନ୍ତୁ।",
    financialReady: "ଆର୍ଥିକ ପ୍ରୋଫାଇଲ୍ ପ୍ରସ୍ତୁତ!"
});

Object.assign(translations.en, {
    dashboardTitle: "Financial Overview",
    dashboardSubtitle: "Welcome to your personalised financial workspace."
});

Object.assign(translations.hi, {
    dashboardTitle: "वित्तीय अवलोकन",
    dashboardSubtitle: "आपके व्यक्तिगत वित्तीय कार्यक्षेत्र में स्वागत है।"
});

Object.assign(translations.or, {
    dashboardTitle: "ଆର୍ଥିକ ସମୀକ୍ଷା",
    dashboardSubtitle: "ଆପଣଙ୍କ ଆର୍ଥିକ କାର୍ଯ୍ୟକ୍ଷେତ୍ରକୁ ସ୍ୱାଗତ।"
});

Object.assign(translations.en, {
    workspace: "WORKSPACE",
    navDashboard: "Dashboard",
    navTransactions: "Transactions",
    navSimulator: "DES Simulator",
    navRisk: "Risk Analysis",
    navAssistant: "AI Assistant",
    navReports: "Reports",
    navSettings: "Settings",
    navLogout: "Logout"
});

Object.assign(translations.hi, {
    workspace: "कार्यक्षेत्र",
    navDashboard: "डैशबोर्ड",
    navTransactions: "लेन-देन",
    navSimulator: "DES सिमुलेटर",
    navRisk: "जोखिम विश्लेषण",
    navAssistant: "AI सहायक",
    navReports: "रिपोर्ट",
    navSettings: "सेटिंग्स",
    navLogout: "लॉग आउट"
});

Object.assign(translations.or, {
    workspace: "କାର୍ଯ୍ୟକ୍ଷେତ୍ର",
    navDashboard: "ଡ୍ୟାସବୋର୍ଡ",
    navTransactions: "ଦେଣନେଣ",
    navSimulator: "DES ସିମୁଲେଟର",
    navRisk: "ବିପଦ ବିଶ୍ଳେଷଣ",
    navAssistant: "AI ସହାୟକ",
    navReports: "ରିପୋର୍ଟ",
    navSettings: "ସେଟିଂସ୍",
    navLogout: "ଲଗ୍ ଆଉଟ୍"
});

Object.assign(translations.en, {
    notifications: "Notifications"
});

Object.assign(translations.hi, {
    notifications: "सूचनाएँ"
});

Object.assign(translations.or, {
    notifications: "ସୂଚନା"
});

/* Financial Notification Translations */

Object.assign(translations.en, {
    notificationReady: "Workspace ready",
    notificationReadyDesc: "Your financial profile has been created.",
    notificationShortfall: "Projected cash shortfall",
    notificationLowBalance: "Low projected balance",
    notificationClosing: "Estimated closing balance: ",
    notificationNegative: "Expenses exceed income",
    notificationNet: "Monthly net cash flow: "
});

Object.assign(translations.hi, {
    notificationReady: "कार्यक्षेत्र तैयार है",
    notificationReadyDesc: "आपकी वित्तीय प्रोफ़ाइल बन गई है।",
    notificationShortfall: "अनुमानित नकदी की कमी",
    notificationLowBalance: "कम अनुमानित नकदी शेष",
    notificationClosing: "अनुमानित अंतिम शेष: ",
    notificationNegative: "खर्च आय से अधिक है",
    notificationNet: "मासिक शुद्ध नकदी प्रवाह: "
});

Object.assign(translations.or, {
    notificationReady: "କାର୍ଯ୍ୟକ୍ଷେତ୍ର ପ୍ରସ୍ତୁତ",
    notificationReadyDesc: "ଆପଣଙ୍କ ଆର୍ଥିକ ପ୍ରୋଫାଇଲ୍ ସୃଷ୍ଟି ହୋଇଛି।",
    notificationShortfall: "ଆନୁମାନିକ ନଗଦ ଅଭାବ",
    notificationLowBalance: "କମ୍ ଆନୁମାନିକ ନଗଦ ରାଶି",
    notificationClosing: "ଆନୁମାନିକ ଶେଷ ରାଶି: ",
    notificationNegative: "ଆୟଠାରୁ ଖର୍ଚ୍ଚ ଅଧିକ",
    notificationNet: "ମାସିକ ନିଟ୍ ନଗଦ ପ୍ରବାହ: "
});

/* Financial Summary Translations */

Object.assign(translations.en, {
    availableCash: "Available cash",
    availableCashDesc: "Current cash balance",
    monthlyIncomeCard: "Monthly income",
    monthlyIncomeDesc: "Expected cash inflow",
    monthlyExpensesCard: "Monthly expenses",
    monthlyExpensesDesc: "Expected cash outflow",
    projectedBalanceCard: "Projected balance",
    projectedBalanceDesc: "Estimated closing balance"
});

Object.assign(translations.hi, {
    availableCash: "उपलब्ध नकदी",
    availableCashDesc: "वर्तमान नकद शेष",
    monthlyIncomeCard: "मासिक आय",
    monthlyIncomeDesc: "अनुमानित नकद प्राप्ति",
    monthlyExpensesCard: "मासिक खर्च",
    monthlyExpensesDesc: "अनुमानित नकद खर्च",
    projectedBalanceCard: "अनुमानित शेष राशि",
    projectedBalanceDesc: "माह के अंत में अनुमानित शेष"
});

Object.assign(translations.or, {
    availableCash: "ଉପଲବ୍ଧ ନଗଦ",
    availableCashDesc: "ବର୍ତ୍ତମାନର ନଗଦ ରାଶି",
    monthlyIncomeCard: "ମାସିକ ଆୟ",
    monthlyIncomeDesc: "ଆନୁମାନିକ ନଗଦ ପ୍ରାପ୍ତି",
    monthlyExpensesCard: "ମାସିକ ଖର୍ଚ୍ଚ",
    monthlyExpensesDesc: "ଆନୁମାନିକ ନଗଦ ଖର୍ଚ୍ଚ",
    projectedBalanceCard: "ଆନୁମାନିକ ଅବଶିଷ୍ଟ ରାଶି",
    projectedBalanceDesc: "ମାସ ଶେଷର ଆନୁମାନିକ ରାଶି"
});

/* Dashboard Analytics Translations */

Object.assign(translations.en, {
    forecastTitle: "Cash Flow Forecast",
    forecastSubtitle: "Projected financial performance",
    forecastDay: "Day",
    healthTitle: "Financial Health",
    healthSubtitle: "Cash flow assessment",
    healthScore: "Demo score",
    healthStable: "Stable",
    healthModerate: "Needs attention",
    healthRisk: "Cash flow risk",
    healthStableDesc: "Your estimated cash position is relatively strong.",
    healthModerateDesc: "Review upcoming expenses and cash reserves.",
    healthRiskDesc: "Your estimated cash reserves may be insufficient.",
    comparisonTitle: "Income vs Expenses",
    comparisonSubtitle: "Monthly financial breakdown",
    quickActions: "Quick Actions",
    quickSubtitle: "Manage your finances",
    transactionAction: "Manage income and expenses",
    simulationAction: "Simulate future financial events",
    riskAction: "Identify potential cash shortages",
    assistantAction: "Understand your financial data",
    forecastDisclaimer: "Forecasts are estimates, not guaranteed outcomes."
});

Object.assign(translations.hi, {
    forecastTitle: "नकदी प्रवाह का पूर्वानुमान",
    forecastSubtitle: "अनुमानित वित्तीय प्रदर्शन",
    forecastDay: "दिन",
    healthTitle: "वित्तीय स्थिति",
    healthSubtitle: "नकदी प्रवाह का आकलन",
    healthScore: "डेमो स्कोर",
    healthStable: "स्थिर",
    healthModerate: "ध्यान आवश्यक",
    healthRisk: "नकदी प्रवाह का जोखिम",
    healthStableDesc: "आपकी अनुमानित नकदी स्थिति मजबूत है।",
    healthModerateDesc: "आगामी खर्च और नकद भंडार की समीक्षा करें।",
    healthRiskDesc: "आपका अनुमानित नकद भंडार अपर्याप्त हो सकता है।",
    comparisonTitle: "आय बनाम खर्च",
    comparisonSubtitle: "मासिक वित्तीय विवरण",
    quickActions: "त्वरित कार्य",
    quickSubtitle: "अपने वित्त का प्रबंधन करें",
    transactionAction: "आय और खर्च का प्रबंधन करें",
    simulationAction: "भविष्य की वित्तीय घटनाओं का अनुकरण करें",
    riskAction: "संभावित नकदी की कमी पहचानें",
    assistantAction: "अपने वित्तीय आंकड़ों को समझें",
    forecastDisclaimer: "पूर्वानुमान अनुमान हैं, निश्चित परिणाम नहीं।"
});

Object.assign(translations.or, {
    forecastTitle: "ନଗଦ ପ୍ରବାହ ପୂର୍ବାନୁମାନ",
    forecastSubtitle: "ଆନୁମାନିକ ଆର୍ଥିକ ପ୍ରଦର୍ଶନ",
    forecastDay: "ଦିନ",
    healthTitle: "ଆର୍ଥିକ ସ୍ଥିତି",
    healthSubtitle: "ନଗଦ ପ୍ରବାହ ମୂଲ୍ୟାଙ୍କନ",
    healthScore: "ଡେମୋ ସ୍କୋର",
    healthStable: "ସ୍ଥିର",
    healthModerate: "ଧ୍ୟାନ ଆବଶ୍ୟକ",
    healthRisk: "ନଗଦ ପ୍ରବାହ ବିପଦ",
    healthStableDesc: "ଆପଣଙ୍କ ଆନୁମାନିକ ନଗଦ ସ୍ଥିତି ମଜବୁତ ଅଛି।",
    healthModerateDesc: "ଆଗାମୀ ଖର୍ଚ୍ଚ ଓ ନଗଦ ସଞ୍ଚୟ ସମୀକ୍ଷା କରନ୍ତୁ।",
    healthRiskDesc: "ଆପଣଙ୍କ ନଗଦ ସଞ୍ଚୟ ପର୍ଯ୍ୟାପ୍ତ ନ ହୋଇପାରେ।",
    comparisonTitle: "ଆୟ ଓ ଖର୍ଚ୍ଚ",
    comparisonSubtitle: "ମାସିକ ଆର୍ଥିକ ବିବରଣୀ",
    quickActions: "ଦ୍ରୁତ କାର୍ଯ୍ୟ",
    quickSubtitle: "ଆପଣଙ୍କ ଅର୍ଥ ପରିଚାଳନା କରନ୍ତୁ",
    transactionAction: "ଆୟ ଓ ଖର୍ଚ୍ଚ ପରିଚାଳନା",
    simulationAction: "ଭବିଷ୍ୟତ ଆର୍ଥିକ ଘଟଣାର ଅନୁକରଣ",
    riskAction: "ସମ୍ଭାବ୍ୟ ନଗଦ ଅଭାବ ଚିହ୍ନଟ",
    assistantAction: "ଆପଣଙ୍କ ଆର୍ଥିକ ତଥ୍ୟ ବୁଝନ୍ତୁ",
    forecastDisclaimer: "ପୂର୍ବାନୁମାନ କେବଳ ଆକଳନ, ନିଶ୍ଚିତ ଫଳାଫଳ ନୁହେଁ।"
});

/* Transaction Module Translations */

Object.assign(translations.en, {
    transactionSubtitle: "Manage your income and expenses.",
    addTransaction: "+ Add Transaction",
    editTransaction: "Edit Transaction",
    deleteTransaction: "Delete Transaction",
    totalIncome: "Recorded income",
    totalExpenses: "Recorded expenses",
    transactionHistory: "Transaction History",
    transactionHistoryDesc: "View and manage your financial records.",
    searchTransactions: "Search transactions...",
    allTransactions: "All transactions",
    incomeType: "Income",
    expenseType: "Expense",
    transactionName: "Name",
    transactionCategory: "Category",
    transactionDate: "Date",
    transactionType: "Type",
    transactionAmount: "Amount",
    transactionActions: "Actions",
    noTransactions: "No matching transactions",
    noTransactionsDesc: "Add a transaction or change your filters.",
    saveTransaction: "Save Transaction",
    invalidTransaction: "Please enter valid transaction details.",
    confirmDeleteTransaction: "Delete this transaction?",
    catSales: "Sales",
    catSalary: "Salary",
    catAgriculture: "Agriculture",
    catInventory: "Inventory",
    catEquipment: "Equipment",
    catUtilities: "Utilities",
    catTransport: "Transport",
    catRent: "Rent",
    catOther: "Other"
});

Object.assign(translations.hi, {
    transactionSubtitle: "अपनी आय और खर्च का प्रबंधन करें।",
    addTransaction: "+ लेनदेन जोड़ें",
    editTransaction: "लेनदेन संपादित करें",
    deleteTransaction: "लेनदेन हटाएं",
    totalIncome: "दर्ज आय",
    totalExpenses: "दर्ज खर्च",
    transactionHistory: "लेनदेन का इतिहास",
    transactionHistoryDesc: "अपने वित्तीय रिकॉर्ड देखें।",
    searchTransactions: "लेनदेन खोजें...",
    allTransactions: "सभी लेनदेन",
    incomeType: "आय",
    expenseType: "खर्च",
    transactionName: "नाम",
    transactionCategory: "श्रेणी",
    transactionDate: "तारीख",
    transactionType: "प्रकार",
    transactionAmount: "राशि",
    transactionActions: "कार्य",
    noTransactions: "कोई लेनदेन नहीं मिला",
    noTransactionsDesc: "लेनदेन जोड़ें या फ़िल्टर बदलें।",
    saveTransaction: "लेनदेन सहेजें",
    invalidTransaction: "कृपया सही जानकारी दर्ज करें।",
    confirmDeleteTransaction: "यह लेनदेन हटाएं?",
    catSales: "बिक्री",
    catSalary: "वेतन",
    catAgriculture: "कृषि",
    catInventory: "माल का भंडार",
    catEquipment: "उपकरण",
    catUtilities: "बिजली और पानी",
    catTransport: "परिवहन",
    catRent: "किराया",
    catOther: "अन्य"
});

Object.assign(translations.or, {
    transactionSubtitle: "ଆପଣଙ୍କ ଆୟ ଓ ଖର୍ଚ୍ଚ ପରିଚାଳନା କରନ୍ତୁ।",
    addTransaction: "+ ଲେନଦେନ ଯୋଡ଼ନ୍ତୁ",
    editTransaction: "ଲେନଦେନ ସମ୍ପାଦନା",
    deleteTransaction: "ଲେନଦେନ ବିଲୋପ",
    totalIncome: "ଦର୍ଜ ଆୟ",
    totalExpenses: "ଦର୍ଜ ଖର୍ଚ୍ଚ",
    transactionHistory: "ଲେନଦେନ ଇତିହାସ",
    transactionHistoryDesc: "ଆପଣଙ୍କ ଆର୍ଥିକ ରେକର୍ଡ ଦେଖନ୍ତୁ।",
    searchTransactions: "ଲେନଦେନ ଖୋଜନ୍ତୁ...",
    allTransactions: "ସମସ୍ତ ଲେନଦେନ",
    incomeType: "ଆୟ",
    expenseType: "ଖର୍ଚ୍ଚ",
    transactionName: "ନାମ",
    transactionCategory: "ବର୍ଗ",
    transactionDate: "ତାରିଖ",
    transactionType: "ପ୍ରକାର",
    transactionAmount: "ରାଶି",
    transactionActions: "କାର୍ଯ୍ୟ",
    noTransactions: "କୌଣସି ଲେନଦେନ ମିଳିଲା ନାହିଁ",
    noTransactionsDesc: "ଲେନଦେନ ଯୋଡ଼ନ୍ତୁ କିମ୍ବା ଫିଲ୍ଟର ବଦଳାନ୍ତୁ।",
    saveTransaction: "ଲେନଦେନ ସଞ୍ଚୟ",
    invalidTransaction: "ଦୟାକରି ସଠିକ୍ ତଥ୍ୟ ଦିଅନ୍ତୁ।",
    confirmDeleteTransaction: "ଏହି ଲେନଦେନ ବିଲୋପ କରିବେ?",
    catSales: "ବିକ୍ରୟ",
    catSalary: "ଦରମା",
    catAgriculture: "କୃଷି",
    catInventory: "ମାଲ ଭଣ୍ଡାର",
    catEquipment: "ଉପକରଣ",
    catUtilities: "ବିଦ୍ୟୁତ ଓ ପାଣି",
    catTransport: "ପରିବହନ",
    catRent: "ଭଡ଼ା",
    catOther: "ଅନ୍ୟାନ୍ୟ"
});

/* DES Simulator Translations */

Object.assign(translations.en, {
    simSubtitle: "Simulate tomorrow before making decisions today.",
    simSettings: "Simulation Settings",
    simSettingsDesc: "Configure your financial scenario.",
    simDuration: "Simulation duration",
    simAddEvent: "+ Add Financial Event",
    simEventName: "Event name",
    simEventDay: "Event day",
    simPresets: "Quick Scenarios",
    simEquipment: "Equipment purchase",
    simEmergency: "Unexpected expense",
    simExtraIncome: "Additional income",
    simDelay: "Delayed payment",
    simRecovered: "Recovered payment",
    simResults: "Simulation Results",
    simResultsDesc: "Compare baseline and simulated cash flow.",
    simBaseline: "Baseline balance",
    simFinal: "Simulated balance",
    simMinimum: "Minimum balance",
    simImpact: "Financial impact",
    simRun: "▶ Run Simulation",
    simTimeline: "Financial Event Timeline",
    simTimelineDesc: "Events are processed in chronological order.",
    simClear: "Clear Events",
    simEmpty: "No additional financial events.",
    simDisclaimer: "Simulations are hypothetical estimates based on your inputs.",
    simInvalid: "Please enter valid event details.",
    simOutside: "Outside simulation duration",
    simRemove: "Remove event",
    simRiskHigh: "Cash shortage detected",
    simRiskMedium: "Low cash reserve",
    simRiskLow: "No simulated cash shortage",
    simShortage: "First cash shortage on day",
    simLowReserve: "Your minimum balance falls below the illustrative reserve threshold.",
    simSafe: "Your cash balance remains above the selected reserve threshold in this scenario.",
    simZero: "Zero balance",
    simDelayUnavailable: "This scenario requires at least ₹10,000 monthly income and can be added only once."
});

Object.assign(translations.hi, {
    simSubtitle: "आज निर्णय लेने से पहले भविष्य का अनुमान लगाएं।",
    simSettings: "सिमुलेशन सेटिंग्स",
    simSettingsDesc: "अपना वित्तीय परिदृश्य तैयार करें।",
    simDuration: "सिमुलेशन अवधि",
    simAddEvent: "+ वित्तीय घटना जोड़ें",
    simEventName: "घटना का नाम",
    simEventDay: "घटना का दिन",
    simPresets: "त्वरित परिदृश्य",
    simEquipment: "उपकरण खरीद",
    simEmergency: "अचानक खर्च",
    simExtraIncome: "अतिरिक्त आय",
    simDelay: "भुगतान में देरी",
    simRecovered: "प्राप्त भुगतान",
    simResults: "सिमुलेशन परिणाम",
    simResultsDesc: "सामान्य और अनुमानित नकदी प्रवाह की तुलना करें।",
    simBaseline: "सामान्य शेष राशि",
    simFinal: "अनुमानित शेष राशि",
    simMinimum: "न्यूनतम शेष राशि",
    simImpact: "वित्तीय प्रभाव",
    simRun: "▶ सिमुलेशन चलाएं",
    simTimeline: "वित्तीय घटनाओं की समयरेखा",
    simTimelineDesc: "घटनाओं को समय के क्रम में संसाधित किया जाता है।",
    simClear: "घटनाएं हटाएं",
    simEmpty: "कोई अतिरिक्त वित्तीय घटना नहीं।",
    simDisclaimer: "ये परिणाम आपके दिए गए आंकड़ों पर आधारित अनुमान हैं।",
    simInvalid: "कृपया सही जानकारी दर्ज करें।",
    simOutside: "सिमुलेशन अवधि के बाहर",
    simRemove: "घटना हटाएं",
    simRiskHigh: "नकदी की कमी",
    simRiskMedium: "कम नकद भंडार",
    simRiskLow: "अनुमानित नकदी की कमी नहीं",
    simShortage: "पहली नकदी की कमी का दिन",
    simLowReserve: "न्यूनतम शेष राशि निर्धारित सीमा से कम है।",
    simSafe: "इस परिदृश्य में नकदी निर्धारित सीमा से ऊपर है।",
    simZero: "शून्य शेष राशि",
    simDelayUnavailable: "इसके लिए कम से कम ₹10,000 मासिक आय आवश्यक है और इसे केवल एक बार जोड़ सकते हैं।"
});

Object.assign(translations.or, {
    simSubtitle: "ଆଜି ନିଷ୍ପତ୍ତି ନେବା ପୂର୍ବରୁ ଭବିଷ୍ୟତ ଆକଳନ କରନ୍ତୁ।",
    simSettings: "ସିମୁଲେସନ୍ ସେଟିଂସ୍",
    simSettingsDesc: "ଆପଣଙ୍କ ଆର୍ଥିକ ପରିସ୍ଥିତି ପ୍ରସ୍ତୁତ କରନ୍ତୁ।",
    simDuration: "ସିମୁଲେସନ୍ ଅବଧି",
    simAddEvent: "+ ଆର୍ଥିକ ଘଟଣା ଯୋଡ଼ନ୍ତୁ",
    simEventName: "ଘଟଣାର ନାମ",
    simEventDay: "ଘଟଣାର ଦିନ",
    simPresets: "ଦ୍ରୁତ ପରିସ୍ଥିତି",
    simEquipment: "ଯନ୍ତ୍ରପାତି କ୍ରୟ",
    simEmergency: "ଅପ୍ରତ୍ୟାଶିତ ଖର୍ଚ୍ଚ",
    simExtraIncome: "ଅତିରିକ୍ତ ଆୟ",
    simDelay: "ବିଳମ୍ବିତ ଦେୟ",
    simRecovered: "ପ୍ରାପ୍ତ ଦେୟ",
    simResults: "ସିମୁଲେସନ୍ ଫଳାଫଳ",
    simResultsDesc: "ସାଧାରଣ ଓ ଆନୁମାନିକ ନଗଦ ପ୍ରବାହ ତୁଳନା କରନ୍ତୁ।",
    simBaseline: "ସାଧାରଣ ଶେଷ ରାଶି",
    simFinal: "ଆନୁମାନିକ ଶେଷ ରାଶି",
    simMinimum: "ସର୍ବନିମ୍ନ ରାଶି",
    simImpact: "ଆର୍ଥିକ ପ୍ରଭାବ",
    simRun: "▶ ସିମୁଲେସନ୍ ଚଲାନ୍ତୁ",
    simTimeline: "ଆର୍ଥିକ ଘଟଣା ସମୟରେଖା",
    simTimelineDesc: "ଘଟଣାଗୁଡ଼ିକ ସମୟ କ୍ରମରେ ଗଣନା ହୁଏ।",
    simClear: "ଘଟଣା ବିଲୋପ",
    simEmpty: "କୌଣସି ଅତିରିକ୍ତ ଆର୍ଥିକ ଘଟଣା ନାହିଁ।",
    simDisclaimer: "ଏହି ଫଳାଫଳ ଆପଣଙ୍କ ତଥ୍ୟ ଉପରେ ଆଧାରିତ ଆକଳନ।",
    simInvalid: "ଦୟାକରି ସଠିକ୍ ତଥ୍ୟ ଦିଅନ୍ତୁ।",
    simOutside: "ସିମୁଲେସନ୍ ଅବଧି ବାହାରେ",
    simRemove: "ଘଟଣା ବିଲୋପ",
    simRiskHigh: "ନଗଦ ଅଭାବ ଚିହ୍ନଟ",
    simRiskMedium: "କମ୍ ନଗଦ ସଞ୍ଚୟ",
    simRiskLow: "ଆନୁମାନିକ ନଗଦ ଅଭାବ ନାହିଁ",
    simShortage: "ପ୍ରଥମ ନଗଦ ଅଭାବ ଦିନ",
    simLowReserve: "ସର୍ବନିମ୍ନ ରାଶି ନିର୍ଦ୍ଧାରିତ ସୀମାଠାରୁ କମ୍।",
    simSafe: "ଏହି ପରିସ୍ଥିତିରେ ନଗଦ ରାଶି ନିର୍ଦ୍ଧାରିତ ସୀମାଠାରୁ ଅଧିକ।",
    simZero: "ଶୂନ୍ୟ ରାଶି",
    simDelayUnavailable: "ଏଥିପାଇଁ ଅତିକମରେ ₹10,000 ମାସିକ ଆୟ ଆବଶ୍ୟକ ଏବଂ ଏହାକୁ ଥରେ ଯୋଡ଼ିପାରିବେ।"
});

/* Risk Analysis Translations */

Object.assign(translations.en, {
    riskSubtitle: "Identify potential financial challenges.",
    riskRefresh: "↻ Refresh Analysis",
    riskOverall: "Overall Risk",
    riskScoreLabel: "Demo risk score",
    riskReserve: "Cash reserves",
    riskRunway: "Expense coverage (months)",
    riskRatio: "Expense-to-income ratio",
    riskShortageDay: "First shortage day",
    riskExposure: "Risk Exposure",
    riskExposureDesc: "Illustrative financial risk indicators",
    riskDetected: "Detected Risks",
    riskDetectedDesc: "Based on your financial profile and simulation",
    riskInsights: "Financial Insights",
    riskInsightsDesc: "Understand the factors affecting your cash flow.",
    riskTestScenario: "Test Another Scenario →",
    riskDisclaimer: "Risk indicators are illustrative estimates, not professional financial assessments.",
    riskHigh: "High Risk",
    riskModerate: "Moderate Risk",
    riskLow: "Low Risk",
    riskHighDesc: "Your inputs indicate significant potential cash flow challenges.",
    riskModerateDesc: "Some financial indicators require closer examination.",
    riskLowDesc: "Few risks were detected under the current assumptions.",
    riskNone: "None",
    riskNegativeCash: "Negative cash balance",
    riskNegativeFlow: "Negative monthly cash flow",
    riskInsufficientReserve: "Limited cash reserves",
    riskReserveDesc: "Available cash covers less than one month of estimated expenses.",
    riskHighExpenses: "High expense ratio",
    riskHighExpensesDesc: "Expenses consume at least 80% of expected income, or income is zero.",
    riskNoCritical: "No major risks detected",
    riskNoCriticalDesc: "No configured risk threshold was triggered.",
    riskCashInsight: "Current cash position",
    riskCashInsightDesc: "Your recorded available cash is",
    riskFlowInsight: "Monthly cash flow",
    riskSimulationInsight: "Simulation exposure",
    riskTimingInsight: "Payment timing matters",
    riskTimingInsightDesc: "Compare scenarios with different income and expense dates to understand temporary shortages.",
    riskDays: "days",
    riskLiquidity: "Liquidity",
    riskExpenses: "Expenses",
    riskCashflow: "Cash flow",
    riskScenario: "Simulation"
});

Object.assign(translations.hi, {
    riskSubtitle: "संभावित वित्तीय समस्याओं की पहचान करें।",
    riskRefresh: "↻ विश्लेषण अपडेट करें",
    riskOverall: "कुल जोखिम",
    riskScoreLabel: "डेमो जोखिम स्कोर",
    riskReserve: "नकद भंडार",
    riskRunway: "खर्च के लिए उपलब्ध महीने",
    riskRatio: "खर्च और आय का अनुपात",
    riskShortageDay: "पहली नकदी की कमी",
    riskExposure: "जोखिम का स्तर",
    riskExposureDesc: "अनुमानित वित्तीय जोखिम संकेतक",
    riskDetected: "पहचाने गए जोखिम",
    riskDetectedDesc: "वित्तीय जानकारी और सिमुलेशन पर आधारित",
    riskInsights: "वित्तीय जानकारी",
    riskInsightsDesc: "नकदी प्रवाह को प्रभावित करने वाले कारक समझें।",
    riskTestScenario: "अन्य परिदृश्य जांचें →",
    riskDisclaimer: "ये जोखिम संकेतक केवल अनुमान हैं, पेशेवर वित्तीय आकलन नहीं।",
    riskHigh: "उच्च जोखिम",
    riskModerate: "मध्यम जोखिम",
    riskLow: "कम जोखिम",
    riskHighDesc: "आपके आंकड़े संभावित नकदी समस्याएं दर्शाते हैं।",
    riskModerateDesc: "कुछ वित्तीय संकेतकों की समीक्षा आवश्यक है।",
    riskLowDesc: "वर्तमान अनुमानों में कम जोखिम पाए गए।",
    riskNone: "कोई नहीं",
    riskNegativeCash: "ऋणात्मक नकद शेष",
    riskNegativeFlow: "ऋणात्मक मासिक नकदी प्रवाह",
    riskInsufficientReserve: "सीमित नकद भंडार",
    riskReserveDesc: "उपलब्ध नकदी एक महीने के खर्च से कम है।",
    riskHighExpenses: "अधिक खर्च अनुपात",
    riskHighExpensesDesc: "खर्च अनुमानित आय का कम से कम 80% है या आय शून्य है।",
    riskNoCritical: "कोई प्रमुख जोखिम नहीं मिला",
    riskNoCriticalDesc: "निर्धारित जोखिम सीमा पार नहीं हुई।",
    riskCashInsight: "वर्तमान नकदी स्थिति",
    riskCashInsightDesc: "आपकी उपलब्ध नकदी है",
    riskFlowInsight: "मासिक नकदी प्रवाह",
    riskSimulationInsight: "सिमुलेशन जोखिम",
    riskTimingInsight: "भुगतान का समय महत्वपूर्ण है",
    riskTimingInsightDesc: "अलग-अलग आय और खर्च की तारीखों वाले परिदृश्यों की तुलना करें।",
    riskDays: "दिन",
    riskLiquidity: "नकदी उपलब्धता",
    riskExpenses: "खर्च",
    riskCashflow: "नकदी प्रवाह",
    riskScenario: "सिमुलेशन"
});

Object.assign(translations.or, {
    riskSubtitle: "ସମ୍ଭାବ୍ୟ ଆର୍ଥିକ ସମସ୍ୟା ଚିହ୍ନଟ କରନ୍ତୁ।",
    riskRefresh: "↻ ବିଶ୍ଳେଷଣ ଅପଡେଟ୍",
    riskOverall: "ମୋଟ ବିପଦ",
    riskScoreLabel: "ଡେମୋ ବିପଦ ସ୍କୋର",
    riskReserve: "ନଗଦ ସଞ୍ଚୟ",
    riskRunway: "ଖର୍ଚ୍ଚ ପାଇଁ ଉପଲବ୍ଧ ମାସ",
    riskRatio: "ଖର୍ଚ୍ଚ ଓ ଆୟ ଅନୁପାତ",
    riskShortageDay: "ପ୍ରଥମ ନଗଦ ଅଭାବ ଦିନ",
    riskExposure: "ବିପଦ ସ୍ତର",
    riskExposureDesc: "ଆନୁମାନିକ ଆର୍ଥିକ ବିପଦ ସୂଚକ",
    riskDetected: "ଚିହ୍ନଟ ବିପଦ",
    riskDetectedDesc: "ଆର୍ଥିକ ତଥ୍ୟ ଓ ସିମୁଲେସନ୍ ଉପରେ ଆଧାରିତ",
    riskInsights: "ଆର୍ଥିକ ସୂଚନା",
    riskInsightsDesc: "ନଗଦ ପ୍ରବାହକୁ ପ୍ରଭାବିତ କରୁଥିବା କାରଣ ବୁଝନ୍ତୁ।",
    riskTestScenario: "ଅନ୍ୟ ପରିସ୍ଥିତି ପରୀକ୍ଷା →",
    riskDisclaimer: "ଏହି ବିପଦ ସୂଚକ କେବଳ ଆକଳନ, ବୃତ୍ତିଗତ ଆର୍ଥିକ ମୂଲ୍ୟାଙ୍କନ ନୁହେଁ।",
    riskHigh: "ଅଧିକ ବିପଦ",
    riskModerate: "ମଧ୍ୟମ ବିପଦ",
    riskLow: "କମ୍ ବିପଦ",
    riskHighDesc: "ଆପଣଙ୍କ ତଥ୍ୟ ସମ୍ଭାବ୍ୟ ନଗଦ ସମସ୍ୟା ଦର୍ଶାଉଛି।",
    riskModerateDesc: "କିଛି ଆର୍ଥିକ ସୂଚକ ସମୀକ୍ଷା ଆବଶ୍ୟକ।",
    riskLowDesc: "ବର୍ତ୍ତମାନ ଆକଳନରେ କମ୍ ବିପଦ ଚିହ୍ନଟ ହୋଇଛି।",
    riskNone: "କିଛି ନାହିଁ",
    riskNegativeCash: "ଋଣାତ୍ମକ ନଗଦ ରାଶି",
    riskNegativeFlow: "ଋଣାତ୍ମକ ମାସିକ ନଗଦ ପ୍ରବାହ",
    riskInsufficientReserve: "ସୀମିତ ନଗଦ ସଞ୍ଚୟ",
    riskReserveDesc: "ଉପଲବ୍ଧ ନଗଦ ଏକ ମାସର ଖର୍ଚ୍ଚଠାରୁ କମ୍।",
    riskHighExpenses: "ଅଧିକ ଖର୍ଚ୍ଚ ଅନୁପାତ",
    riskHighExpensesDesc: "ଖର୍ଚ୍ଚ ଆୟର ଅତିକମରେ 80% କିମ୍ବା ଆୟ ଶୂନ୍ୟ।",
    riskNoCritical: "କୌଣସି ପ୍ରମୁଖ ବିପଦ ନାହିଁ",
    riskNoCriticalDesc: "ନିର୍ଦ୍ଧାରିତ ବିପଦ ସୀମା ଅତିକ୍ରମ ହୋଇନାହିଁ।",
    riskCashInsight: "ବର୍ତ୍ତମାନ ନଗଦ ସ୍ଥିତି",
    riskCashInsightDesc: "ଆପଣଙ୍କ ଉପଲବ୍ଧ ନଗଦ ହେଉଛି",
    riskFlowInsight: "ମାସିକ ନଗଦ ପ୍ରବାହ",
    riskSimulationInsight: "ସିମୁଲେସନ୍ ବିପଦ",
    riskTimingInsight: "ଦେୟ ସମୟ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ",
    riskTimingInsightDesc: "ବିଭିନ୍ନ ଆୟ ଓ ଖର୍ଚ୍ଚ ତାରିଖର ପରିସ୍ଥିତି ତୁଳନା କରନ୍ତୁ।",
    riskDays: "ଦିନ",
    riskLiquidity: "ନଗଦ ଉପଲବ୍ଧତା",
    riskExpenses: "ଖର୍ଚ୍ଚ",
    riskCashflow: "ନଗଦ ପ୍ରବାହ",
    riskScenario: "ସିମୁଲେସନ୍"
});

/* AI Assistant Translations */

Object.assign(translations.en, {
    aiSubtitle: "Understand your finances with intelligent assistance.",
    aiLocalModel: "Powered by Featherless AI",
    aiNewChat: "+ New Chat",
    aiWelcome: "How can I help you today?",
    aiWelcomeDesc: "Explore your cash flow, understand financial risks and compare future scenarios.",
    aiPrompt1: "Analyse my cash flow",
    aiPrompt2: "Explain my financial risks",
    aiPrompt3: "Explain my simulation results",
    aiPrompt4: "Explain my monthly expenses",
    aiPlaceholder: "Ask CashFlow AI anything...",
    aiDisclaimer: "AI can make mistakes. Verify important financial information.",
    aiContext: "Financial Context",
    aiContextDesc: "Information available to your assistant",
    aiModelInfo: "AI Model",
    aiReconnect: "↻ Check Connection",
    aiPrivacy: "AI Processing",
    aiPrivacyDesc: "AI requests, with your financial summary, are sent to Featherless AI, an online service.",
    aiChecking: "Checking connection...",
    aiConnected: "AI Online",
    aiDisconnected: "AI Offline",
    aiModelMissing: "Model not installed",
    aiThinking: "AI is thinking",
    aiTimeout: "The AI took too long to respond. Please try a shorter question.",
    aiLimit: "You have reached the AI limit for now. Please try again later.",
    aiConnectionError: "Unable to reach the AI service. Please try again."
});

Object.assign(translations.hi, {
    aiSubtitle: "बुद्धिमान सहायता से अपने वित्त को समझें।",
    aiLocalModel: "Featherless AI द्वारा संचालित",
    aiNewChat: "+ नई बातचीत",
    aiWelcome: "आज मैं आपकी कैसे मदद कर सकता हूँ?",
    aiWelcomeDesc: "अपने नकदी प्रवाह, वित्तीय जोखिम और भविष्य के परिदृश्य समझें।",
    aiPrompt1: "मेरे नकदी प्रवाह का विश्लेषण करें",
    aiPrompt2: "मेरे वित्तीय जोखिम समझाएं",
    aiPrompt3: "मेरे सिमुलेशन परिणाम समझाएं",
    aiPrompt4: "मेरे मासिक खर्च समझाएं",
    aiPlaceholder: "CashFlow AI से पूछें...",
    aiDisclaimer: "AI गलतियां कर सकता है। महत्वपूर्ण वित्तीय जानकारी सत्यापित करें।",
    aiContext: "वित्तीय जानकारी",
    aiContextDesc: "AI के लिए उपलब्ध जानकारी",
    aiModelInfo: "AI मॉडल",
    aiReconnect: "↻ कनेक्शन जांचें",
    aiPrivacy: "AI प्रोसेसिंग",
    aiPrivacyDesc: "AI अनुरोध, आपके वित्तीय सारांश के साथ, ऑनलाइन सेवा Featherless AI को भेजे जाते हैं।",
    aiChecking: "कनेक्शन जांच रहे हैं...",
    aiConnected: "AI ऑनलाइन",
    aiDisconnected: "AI ऑफलाइन",
    aiModelMissing: "मॉडल इंस्टॉल नहीं है",
    aiThinking: "AI सोच रहा है",
    aiTimeout: "उत्तर देने में अधिक समय लगा। छोटा प्रश्न पूछें।",
    aiLimit: "अभी के लिए AI की सीमा पूरी हो गई है। बाद में प्रयास करें।",
    aiConnectionError: "AI सेवा से कनेक्शन नहीं हुआ। कृपया दोबारा प्रयास करें।"
});

Object.assign(translations.or, {
    aiSubtitle: "AI ସହାୟତାରେ ଆପଣଙ୍କ ଆର୍ଥିକ ସ୍ଥିତି ବୁଝନ୍ତୁ।",
    aiLocalModel: "Featherless AI ଦ୍ୱାରା ପରିଚାଳିତ",
    aiNewChat: "+ ନୂଆ କଥୋପକଥନ",
    aiWelcome: "ଆଜି ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?",
    aiWelcomeDesc: "ନଗଦ ପ୍ରବାହ, ଆର୍ଥିକ ବିପଦ ଓ ଭବିଷ୍ୟତ ପରିସ୍ଥିତି ବୁଝନ୍ତୁ।",
    aiPrompt1: "ମୋର ନଗଦ ପ୍ରବାହ ବିଶ୍ଳେଷଣ କରନ୍ତୁ",
    aiPrompt2: "ମୋର ଆର୍ଥିକ ବିପଦ ବୁଝାନ୍ତୁ",
    aiPrompt3: "ମୋର ସିମୁଲେସନ୍ ଫଳାଫଳ ବୁଝାନ୍ତୁ",
    aiPrompt4: "ମୋର ମାସିକ ଖର୍ଚ୍ଚ ବୁଝାନ୍ତୁ",
    aiPlaceholder: "CashFlow AI କୁ ପଚାରନ୍ତୁ...",
    aiDisclaimer: "AI ଭୁଲ କରିପାରେ। ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ଆର୍ଥିକ ସୂଚନା ଯାଞ୍ଚ କରନ୍ତୁ।",
    aiContext: "ଆର୍ଥିକ ସୂଚନା",
    aiContextDesc: "AI ପାଇଁ ଉପଲବ୍ଧ ସୂଚନା",
    aiModelInfo: "AI ମଡେଲ୍",
    aiReconnect: "↻ ସଂଯୋଗ ଯାଞ୍ଚ",
    aiPrivacy: "AI ପ୍ରକ୍ରିୟାକରଣ",
    aiPrivacyDesc: "AI ଅନୁରୋଧ, ଆପଣଙ୍କ ଆର୍ଥିକ ସାରାଂଶ ସହ, ଅନଲାଇନ୍ ସେବା Featherless AI କୁ ପଠାଯାଏ।",
    aiChecking: "ସଂଯୋଗ ଯାଞ୍ଚ ହେଉଛି...",
    aiConnected: "AI ଅନଲାଇନ୍",
    aiDisconnected: "AI ଅଫଲାଇନ୍",
    aiModelMissing: "ମଡେଲ୍ ଇନଷ୍ଟଲ୍ ହୋଇନାହିଁ",
    aiThinking: "AI ଚିନ୍ତା କରୁଛି",
    aiTimeout: "ଉତ୍ତର ପାଇଁ ଅଧିକ ସମୟ ଲାଗିଲା। ଛୋଟ ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ।",
    aiLimit: "ବର୍ତ୍ତମାନ ପାଇଁ AI ସୀମା ପୂରଣ ହୋଇଛି। ପରେ ଚେଷ୍ଟା କରନ୍ତୁ।",
    aiConnectionError: "AI ସେବା ସହ ସଂଯୋଗ ହୋଇପାରିଲା ନାହିଁ। ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।"
});
Object.assign(translations.en, {
    aiStopped: "Response generation stopped."
});

Object.assign(translations.hi, {
    aiStopped: "उत्तर बनाना रोक दिया गया है।"
});

Object.assign(translations.or, {
    aiStopped: "ଉତ୍ତର ତିଆରି କରିବା ବନ୍ଦ ହୋଇଛି।"
});

/* Financial Report Translations */

Object.assign(translations.en, {

    reportSubtitle: "Review and export your financial performance.",
    reportRefresh: "↻ Refresh",
    reportCSV: "↓ Export CSV",
    reportPDF: "↓ Save PDF",
    reportTitle: "Financial Performance Report",
    reportBreakdown: "Income & Expense Breakdown",
    reportExpenseRatio: "Expense Ratio",
    reportSurplus: "Monthly Surplus",
    reportSimulation: "Simulation Performance",
    reportRisk: "Financial Risk Summary",
    reportTransactions: "Transaction Summary",
    reportCount: "Total Transactions",
    reportHistory: "Detailed Transaction History",
    reportDate: "Date",
    reportCategory: "Category",
    reportEmpty: "No transactions recorded.",
    reportUnavailable: "Not applicable",
    reportMonths: "months",
    reportNoExpenses: "No estimated expenses",
    reportDisclaimer: "Generated from user-entered data. Simulations and risk scores are illustrative estimates, not guaranteed financial outcomes."

});

Object.assign(translations.hi, {

    reportSubtitle: "अपने वित्तीय प्रदर्शन की समीक्षा और निर्यात करें।",
    reportRefresh: "↻ रीफ्रेश",
    reportCSV: "↓ CSV डाउनलोड",
    reportPDF: "↓ PDF डाउनलोड",
    reportTitle: "वित्तीय प्रदर्शन रिपोर्ट",
    reportBreakdown: "आय और खर्च का विवरण",
    reportExpenseRatio: "खर्च अनुपात",
    reportSurplus: "मासिक अधिशेष",
    reportSimulation: "सिमुलेशन प्रदर्शन",
    reportRisk: "वित्तीय जोखिम सारांश",
    reportTransactions: "लेनदेन सारांश",
    reportCount: "कुल लेनदेन",
    reportHistory: "विस्तृत लेनदेन इतिहास",
    reportDate: "तारीख",
    reportCategory: "श्रेणी",
    reportEmpty: "कोई लेनदेन दर्ज नहीं है।",
    reportUnavailable: "लागू नहीं",
    reportMonths: "महीने",
    reportNoExpenses: "कोई अनुमानित खर्च नहीं",
    reportDisclaimer: "यह रिपोर्ट उपयोगकर्ता द्वारा दर्ज जानकारी पर आधारित है। सिमुलेशन और जोखिम स्कोर केवल अनुमान हैं।"

});

Object.assign(translations.or, {

    reportSubtitle: "ଆପଣଙ୍କ ଆର୍ଥିକ ପ୍ରଦର୍ଶନ ସମୀକ୍ଷା ଓ ଡାଉନଲୋଡ୍ କରନ୍ତୁ।",
    reportRefresh: "↻ ରିଫ୍ରେସ୍",
    reportCSV: "↓ CSV ଡାଉନଲୋଡ୍",
    reportPDF: "↓ PDF ଡାଉନଲୋଡ୍",
    reportTitle: "ଆର୍ଥିକ ପ୍ରଦର୍ଶନ ରିପୋର୍ଟ",
    reportBreakdown: "ଆୟ ଓ ଖର୍ଚ୍ଚ ବିବରଣୀ",
    reportExpenseRatio: "ଖର୍ଚ୍ଚ ଅନୁପାତ",
    reportSurplus: "ମାସିକ ବଳକା",
    reportSimulation: "ସିମୁଲେସନ୍ ପ୍ରଦର୍ଶନ",
    reportRisk: "ଆର୍ଥିକ ବିପଦ ସାରାଂଶ",
    reportTransactions: "କାରବାର ସାରାଂଶ",
    reportCount: "ମୋଟ କାରବାର",
    reportHistory: "ବିସ୍ତୃତ କାରବାର ଇତିହାସ",
    reportDate: "ତାରିଖ",
    reportCategory: "ବର୍ଗ",
    reportEmpty: "କୌଣସି କାରବାର ରେକର୍ଡ ହୋଇନାହିଁ।",
    reportUnavailable: "ପ୍ରଯୁଜ୍ୟ ନୁହେଁ",
    reportMonths: "ମାସ",
    reportNoExpenses: "କୌଣସି ଆନୁମାନିକ ଖର୍ଚ୍ଚ ନାହିଁ",
    reportDisclaimer: "ଏହି ରିପୋର୍ଟ ବ୍ୟବହାରକାରୀଙ୍କ ତଥ୍ୟ ଉପରେ ଆଧାରିତ। ସିମୁଲେସନ୍ ଓ ବିପଦ ସ୍କୋର କେବଳ ଆନୁମାନିକ।"

});

/* Settings Translations */

Object.assign(translations.en, {

    settingsSubtitle: "Manage your profile and preferences.",
    settingsProfile: "Financial Profile",
    settingsProfileDesc: "Update your financial information.",
    settingsOpening: "Opening Cash Balance",
    settingsOpeningNote: "Recorded transactions are applied separately to your opening balance.",
    settingsSave: "Save Changes",
    settingsSaved: "Financial profile updated successfully.",
    settingsInvalid: "Please enter valid financial amounts.",
    settingsAppearance: "Appearance",
    settingsAppearanceDesc: "Personalize your experience.",
    settingsTheme: "Website Theme",
    settingsLight: "Light Mode",
    settingsDark: "Dark Mode",
    settingsLanguage: "Preferred Language",
    settingsAI: "AI Configuration",
    settingsAIDesc: "Manage your AI connection.",
    settingsProvider: "AI Provider",
    settingsEndpoint: "API Endpoint",
    settingsThinking: "Thinking Mode",
    settingsStreaming: "Streaming",
    settingsEnabled: "Enabled",
    settingsDisabled: "Disabled",
    settingsData: "Data Management",
    settingsDataDesc: "Export and manage your financial data.",
    settingsBackup: "Download Data Backup",
    settingsBackupDesc: "Export your financial profile, transactions and simulation events as a JSON file.",
    settingsDownload: "Download Backup",
    settingsReset: "Reset Financial Data",
    settingsResetDesc: "Clear transactions, simulation events and AI conversations. Your opening financial profile is retained.",
    settingsResetConfirm: "Clear all transactions, simulation events and AI conversations? This cannot be undone.",
    settingsResetDone: "Financial records reset successfully.",
    settingsPrivacy: "Privacy & Security",
    settingsPrivacyDesc: "Understand how your information is handled.",
    settingsPrivacy1: "AI requests are processed by Featherless AI, an online service.",
    settingsPrivacy2: "Signed-in records are saved on the CashFlow AI server. Demo records are not saved.",
    settingsPrivacy3: "Passwords are stored only in hashed form.",
    settingsPrivacyNote: "Records are not end-to-end encrypted: whoever runs this site can read them.",
    settingsAbout: "About CashFlow AI",
    settingsLogout: "Logout",
    settingsLogoutConfirm: "Logout? Unsaved financial records will be lost."

});

Object.assign(translations.hi, {

    settingsSubtitle: "अपनी प्रोफाइल और प्राथमिकताएं प्रबंधित करें।",
    settingsProfile: "वित्तीय प्रोफाइल",
    settingsProfileDesc: "अपनी वित्तीय जानकारी अपडेट करें।",
    settingsOpening: "प्रारंभिक नकद राशि",
    settingsOpeningNote: "दर्ज लेनदेन प्रारंभिक राशि में अलग से जोड़े जाते हैं।",
    settingsSave: "बदलाव सहेजें",
    settingsSaved: "वित्तीय प्रोफाइल अपडेट हो गई।",
    settingsInvalid: "कृपया सही वित्तीय राशि दर्ज करें।",
    settingsAppearance: "दिखावट",
    settingsAppearanceDesc: "अपना अनुभव अनुकूलित करें।",
    settingsTheme: "वेबसाइट थीम",
    settingsLight: "लाइट मोड",
    settingsDark: "डार्क मोड",
    settingsLanguage: "पसंदीदा भाषा",
    settingsAI: "AI कॉन्फ़िगरेशन",
    settingsAIDesc: "AI कनेक्शन प्रबंधित करें।",
    settingsProvider: "AI प्रदाता",
    settingsEndpoint: "API पता",
    settingsThinking: "थिंकिंग मोड",
    settingsStreaming: "स्ट्रीमिंग",
    settingsEnabled: "सक्रिय",
    settingsDisabled: "बंद",
    settingsData: "डेटा प्रबंधन",
    settingsDataDesc: "अपना वित्तीय डेटा प्रबंधित करें।",
    settingsBackup: "डेटा बैकअप डाउनलोड करें",
    settingsBackupDesc: "वित्तीय जानकारी, लेनदेन और सिमुलेशन JSON फाइल में डाउनलोड करें।",
    settingsDownload: "बैकअप डाउनलोड",
    settingsReset: "वित्तीय डेटा रीसेट करें",
    settingsResetDesc: "लेनदेन, सिमुलेशन और AI बातचीत हटाएं। प्रारंभिक प्रोफाइल सुरक्षित रहेगी।",
    settingsResetConfirm: "सभी लेनदेन, सिमुलेशन और AI बातचीत हटाएं?",
    settingsResetDone: "वित्तीय रिकॉर्ड रीसेट हो गए।",
    settingsPrivacy: "गोपनीयता और सुरक्षा",
    settingsPrivacyDesc: "जानें आपकी जानकारी कैसे उपयोग होती है।",
    settingsPrivacy1: "AI अनुरोध ऑनलाइन सेवा Featherless AI द्वारा संसाधित होते हैं।",
    settingsPrivacy2: "साइन इन करने पर रिकॉर्ड CashFlow AI सर्वर पर सहेजे जाते हैं। डेमो के रिकॉर्ड सहेजे नहीं जाते।",
    settingsPrivacy3: "पासवर्ड केवल हैश रूप में रखे जाते हैं।",
    settingsPrivacyNote: "रिकॉर्ड एंड-टू-एंड एन्क्रिप्टेड नहीं हैं: यह साइट चलाने वाला उन्हें पढ़ सकता है।",
    settingsAbout: "CashFlow AI के बारे में",
    settingsLogout: "लॉगआउट",
    settingsLogoutConfirm: "लॉगआउट करें? बिना सहेजे वित्तीय रिकॉर्ड हट जाएंगे।"

});

Object.assign(translations.or, {

    settingsSubtitle: "ଆପଣଙ୍କ ପ୍ରୋଫାଇଲ୍ ଓ ପସନ୍ଦ ପରିଚାଳନା କରନ୍ତୁ।",
    settingsProfile: "ଆର୍ଥିକ ପ୍ରୋଫାଇଲ୍",
    settingsProfileDesc: "ଆପଣଙ୍କ ଆର୍ଥିକ ସୂଚନା ଅପଡେଟ୍ କରନ୍ତୁ।",
    settingsOpening: "ପ୍ରାରମ୍ଭିକ ନଗଦ ରାଶି",
    settingsOpeningNote: "ରେକର୍ଡ ହୋଇଥିବା କାରବାର ପୃଥକ ଭାବରେ ଗଣନା କରାଯାଏ।",
    settingsSave: "ପରିବର୍ତ୍ତନ ସେଭ୍ କରନ୍ତୁ",
    settingsSaved: "ଆର୍ଥିକ ପ୍ରୋଫାଇଲ୍ ଅପଡେଟ୍ ହୋଇଛି।",
    settingsInvalid: "ଦୟାକରି ସଠିକ୍ ରାଶି ଦିଅନ୍ତୁ।",
    settingsAppearance: "ଦୃଶ୍ୟ",
    settingsAppearanceDesc: "ଆପଣଙ୍କ ପସନ୍ଦ ଅନୁସାରେ ବଦଳାନ୍ତୁ।",
    settingsTheme: "ୱେବସାଇଟ୍ ଥିମ୍",
    settingsLight: "ଲାଇଟ୍ ମୋଡ୍",
    settingsDark: "ଡାର୍କ ମୋଡ୍",
    settingsLanguage: "ପସନ୍ଦର ଭାଷା",
    settingsAI: "AI ସେଟିଂସ୍",
    settingsAIDesc: "AI ସଂଯୋଗ ପରିଚାଳନା କରନ୍ତୁ।",
    settingsProvider: "AI ପ୍ରଦାନକାରୀ",
    settingsEndpoint: "API ଠିକଣା",
    settingsThinking: "ଥିଙ୍କିଂ ମୋଡ୍",
    settingsStreaming: "ଷ୍ଟ୍ରିମିଂ",
    settingsEnabled: "ସକ୍ରିୟ",
    settingsDisabled: "ବନ୍ଦ",
    settingsData: "ତଥ୍ୟ ପରିଚାଳନା",
    settingsDataDesc: "ଆର୍ଥିକ ତଥ୍ୟ ପରିଚାଳନା କରନ୍ତୁ।",
    settingsBackup: "ତଥ୍ୟ ବ୍ୟାକଅପ୍",
    settingsBackupDesc: "ଆର୍ଥିକ ତଥ୍ୟ JSON ଫାଇଲ୍ ଭାବରେ ଡାଉନଲୋଡ୍ କରନ୍ତୁ।",
    settingsDownload: "ବ୍ୟାକଅପ୍ ଡାଉନଲୋଡ୍",
    settingsReset: "ଆର୍ଥିକ ତଥ୍ୟ ରିସେଟ୍",
    settingsResetDesc: "କାରବାର, ସିମୁଲେସନ୍ ଓ AI କଥୋପକଥନ ହଟାନ୍ତୁ।",
    settingsResetConfirm: "ସମସ୍ତ କାରବାର ଓ ସିମୁଲେସନ୍ ହଟାଇବେ କି?",
    settingsResetDone: "ଆର୍ଥିକ ରେକର୍ଡ ରିସେଟ୍ ହୋଇଛି।",
    settingsPrivacy: "ଗୋପନୀୟତା ଓ ସୁରକ୍ଷା",
    settingsPrivacyDesc: "ଆପଣଙ୍କ ତଥ୍ୟ କିପରି ବ୍ୟବହାର ହୁଏ ଜାଣନ୍ତୁ।",
    settingsPrivacy1: "AI ଅନୁରୋଧ ଅନଲାଇନ୍ ସେବା Featherless AI ଦ୍ୱାରା ପ୍ରକ୍ରିୟା ହୁଏ।",
    settingsPrivacy2: "ସାଇନ୍ ଇନ୍ କଲେ ରେକର୍ଡ CashFlow AI ସର୍ଭରରେ ସଂରକ୍ଷିତ ହୁଏ। ଡେମୋ ରେକର୍ଡ ସଂରକ୍ଷିତ ହୁଏ ନାହିଁ।",
    settingsPrivacy3: "ପାସୱାର୍ଡ କେବଳ ହ୍ୟାସ୍ ରୂପରେ ରଖାଯାଏ।",
    settingsPrivacyNote: "ରେକର୍ଡଗୁଡ଼ିକ ଏଣ୍ଡ-ଟୁ-ଏଣ୍ଡ ଏନକ୍ରିପ୍ଟେଡ୍ ନୁହେଁ: ଏହି ସାଇଟ୍ ଚଳାଉଥିବା ବ୍ୟକ୍ତି ସେଗୁଡ଼ିକ ପଢ଼ିପାରିବେ।",
    settingsAbout: "CashFlow AI ବିଷୟରେ",
    settingsLogout: "ଲଗଆଉଟ୍",
    settingsLogoutConfirm: "ଲଗଆଉଟ୍ କରିବେ କି? ସେଭ୍ ହୋଇନଥିବା ତଥ୍ୟ ହଟିଯିବ।"

});

const savedLanguage = localStorage.getItem("cashflow-language") || "en";

languageSelect.value = savedLanguage;
changeLanguage(savedLanguage);

slider.addEventListener("input", updateRiskMessage);
languageSelect.addEventListener("change", updateRiskMessage);
updateRiskMessage();

languageSelect.addEventListener("change", updateButtonLanguage);
themeToggle.addEventListener("click", updateButtonLanguage);
togglePassword.addEventListener("click", updateButtonLanguage);
updateButtonLanguage();

const loginPage = document.getElementById("login-page");
const registerPage = document.getElementById("register-page");
const registerBtn = document.getElementById("register-btn");
const backToLogin = document.getElementById("back-to-login");

registerBtn.addEventListener("click", function () {
    loginPage.hidden = true;
    registerPage.hidden = false;
    window.scrollTo(0, 0);
});

backToLogin.addEventListener("click", function () {
    registerPage.hidden = true;
    loginPage.hidden = false;
    window.scrollTo(0, 0);
});

const registerForm = document.getElementById("register-form");
const registerError = document.getElementById("register-error");

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const password = document.getElementById("register-password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    registerError.textContent = "";

    if (password.length < 8) {
        registerError.textContent =
    translations[languageSelect.value].passwordLength;
        return;
    }

    if (password !== confirmPassword) {
        registerError.textContent =
    translations[languageSelect.value].passwordMismatch;
        return;
    }

    registerForm.reset();
registerPage.hidden = true;
professionPage.hidden = false;
window.scrollTo(0, 0);
});

const professionPage = document.getElementById("profession-page");
const professionCards = document.querySelectorAll(".profession-card");
const professionContinue = document.getElementById("profession-continue");

let selectedProfession = null;

professionCards.forEach(function (card) {
    card.setAttribute("aria-pressed", "false");

    card.addEventListener("click", function () {
        professionCards.forEach(function (item) {
            item.classList.remove("selected");
            item.setAttribute("aria-pressed", "false");
        });

        card.classList.add("selected");
        card.setAttribute("aria-pressed", "true");

        selectedProfession = card.dataset.profession;

        localStorage.setItem("cashflow-profession", selectedProfession);

        professionContinue.disabled = false;
    });
});
document.getElementById("demo-btn").addEventListener("click", function () {
    loginPage.hidden = true;
    professionPage.hidden = false;
    window.scrollTo(0, 0);
});

const startingBalance = document.getElementById("starting-balance");
const monthlyIncome = document.getElementById("monthly-income");
const monthlyExpenses = document.getElementById("monthly-expenses");

const projectedBalance = document.getElementById("projected-balance");
const netCashflowValue = document.getElementById("net-cashflow-value");
const financialRisk = document.getElementById("financial-risk");

const forecastLine = document.getElementById("forecast-line");
const forecastArea = document.getElementById("forecast-area");

function formatCurrency(amount) {
    return amount.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2,
        minimumFractionDigits: 0
    });
}

function updateFinancialPreview() {
    const cash = Number(startingBalance.value) || 0;
    const income = Number(monthlyIncome.value) || 0;
    const expenses = Number(monthlyExpenses.value) || 0;

    const netCashflow = income - expenses;
    const closingBalance = cash + netCashflow;

    projectedBalance.textContent = formatCurrency(closingBalance);
    netCashflowValue.textContent = formatCurrency(netCashflow);

    updateFinancialRisk(netCashflow, closingBalance);
    updateForecastGraph(cash, closingBalance);
}


   
function updateFinancialRisk(net, closing) {
    const t = translations[languageSelect.value];

    if (closing < 0) {
        financialRisk.textContent = t.financialShortfall;
        financialRisk.style.color = "#EF4444";

    } else if (net < 0) {
        financialRisk.textContent = t.financialNegative;
        financialRisk.style.color = "#F59E0B";

    } else if (net === 0) {
        financialRisk.textContent = t.financialBreakEven;
        financialRisk.style.color = "var(--secondary-text)";

    } else {
        financialRisk.textContent = t.financialPositive;
        financialRisk.style.color = "var(--primary)";
    }

    projectedBalance.style.color =
        closing < 0 ? "#EF4444" : "var(--primary)";

    netCashflowValue.style.color =
        net < 0 ? "#EF4444" : "var(--primary)";
}


function updateForecastGraph(cash, closing) {
    const scale = Math.max(Math.abs(cash), Math.abs(closing), 1);

    const startY = 60 - (cash / scale) * 45;
    const endY = 60 - (closing / scale) * 45;

    forecastLine.setAttribute("d",
        `M0 ${startY} L300 ${endY}`);

    forecastArea.setAttribute("d",
        `M0 ${startY} L300 ${endY} L300 120 L0 120 Z`);

    forecastLine.style.stroke =
        closing < cash ? "#EF4444" : "var(--primary)";
}

[startingBalance, monthlyIncome, monthlyExpenses]
    .forEach(function(input) {
        input.addEventListener("input", updateFinancialPreview);
    });

const financialPage = document.getElementById("financial-page");
const dashboardPage = document.getElementById("dashboard-page");
const financialForm = document.getElementById("financial-form");
const financialBack = document.getElementById("financial-back");

let financialProfile = null;

professionContinue.addEventListener("click", function() {
    if (!selectedProfession) return;

    professionPage.hidden = true;
    financialPage.hidden = false;

    updateFinancialPreview();

    window.scrollTo(0, 0);
});

financialBack.addEventListener("click", function() {
    financialPage.hidden = true;
    professionPage.hidden = false;

    window.scrollTo(0, 0);
});

financialForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const cash = Number(startingBalance.value);
    const income = Number(monthlyIncome.value);
    const expenses = Number(monthlyExpenses.value);

    if (![cash, income, expenses].every(
        value => Number.isFinite(value) && value >= 0
    )) {
        alert(translations[languageSelect.value].invalidFinancial);
        return;
    }

    financialProfile = {
        profession: selectedProfession,
        startingBalance: cash,
        monthlyIncome: income,
        monthlyExpenses: expenses,
        netCashflow: income - expenses,
        projectedBalance: cash + income - expenses
    };

    

financialPage.hidden = true;
dashboardPage.hidden = false;

updateDashboardProfile();
updateDashboardDate();
generateFinancialNotifications();
updateFinancialSummary();
updateDashboardAnalytics();
initialiseTransactions();
navigateWorkspace("dashboard");
window.scrollTo(0, 0);

});
languageSelect.addEventListener("change", updateFinancialPreview);

function updateDashboardProfile() {
    const professionKeys = {
        farmer: "farmer",
        small: "smallBusiness",
        large: "largeBusiness",
        individual: "individual"
    };

    const t = translations[languageSelect.value];
    const professionKey = professionKeys[selectedProfession];

    document.getElementById("dashboard-profession").textContent =
        t[professionKey] || t.individual;
}
languageSelect.addEventListener("change", updateDashboardProfile);

/* Dashboard Navigation */

const navItems = document.querySelectorAll(".nav-item");


/* Dashboard Logout */

const logoutBtn = document.getElementById("logout-btn");

logoutBtn.addEventListener("click", function() {
    dashboardPage.hidden = true;
    loginPage.hidden = false;

    financialProfile = null;
    financialForm.reset();

    navItems.forEach(item => item.classList.remove("active"));
    navItems[0].classList.add("active");

    window.scrollTo(0, 0);
});

/* Dynamic Dashboard Date */

function updateDashboardDate() {
    const today = new Date();

    const locales = {
        en: "en-IN",
        hi: "hi-IN",
        or: "or-IN"
    };

    const language = languageSelect.value;

    const formattedDate = today.toLocaleDateString(
        locales[language] || "en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
            numberingSystem: "latn"
        }
    );

    document.getElementById("dashboard-date").textContent =
        formattedDate;
}

updateDashboardDate();

languageSelect.addEventListener(
    "change", updateDashboardDate
);

/* Dashboard Theme Synchronisation */

const dashboardTheme = document.getElementById("dashboard-theme");

function updateDashboardTheme() {
    const isDark = root.getAttribute("data-theme") === "dark";
    const t = translations[languageSelect.value];

    dashboardTheme.textContent = isDark
        ? "☀ " + t.lightMode
        : "☾ " + t.darkMode;
}

dashboardTheme.addEventListener("click", function() {
    const current = root.getAttribute("data-theme");

    applyTheme(current === "dark" ? "light" : "dark");

    updateButtonLanguage();
    updateDashboardTheme();
});

themeToggle.addEventListener("click", updateDashboardTheme);

languageSelect.addEventListener("change", updateDashboardTheme);

updateDashboardTheme();

/* Dashboard Language Synchronisation */

const dashboardLanguage =
    document.getElementById("dashboard-language");

dashboardLanguage.value = languageSelect.value;

dashboardLanguage.addEventListener("change", function() {
    languageSelect.value = dashboardLanguage.value;

    languageSelect.dispatchEvent(new Event("change"));
});

languageSelect.addEventListener("change", function() {
    dashboardLanguage.value = languageSelect.value;
});

/* Notification Panel Functionality */

const notificationBtn = document.getElementById("notification-btn");
const notificationPanel = document.getElementById("notification-panel");
const closeNotifications = document.getElementById("close-notifications");
const notificationDot = document.querySelector(".notification-dot");

notificationBtn.setAttribute("aria-expanded", "false");
notificationBtn.setAttribute("aria-controls", "notification-panel");

function openNotificationPanel() {
    notificationPanel.hidden = false;
    notificationDot.hidden = true;

    notificationBtn.setAttribute("aria-expanded", "true");
}

function closeNotificationPanel() {
    notificationPanel.hidden = true;

    notificationBtn.setAttribute("aria-expanded", "false");
}

notificationBtn.addEventListener("click", function() {
    if (notificationPanel.hidden) {
        openNotificationPanel();
    } else {
        closeNotificationPanel();
    }
});

closeNotifications.addEventListener("click", closeNotificationPanel);

document.addEventListener("click", function(event) {
    if (
        !notificationPanel.hidden &&
        !notificationPanel.contains(event.target) &&
        !notificationBtn.contains(event.target)
    ) {
        closeNotificationPanel();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && !notificationPanel.hidden) {
        closeNotificationPanel();
        notificationBtn.focus();
    }
});

logoutBtn.addEventListener("click", closeNotificationPanel);

logoutBtn.addEventListener("click", function() {
    notificationList.innerHTML = "";
    notificationDot.hidden = true;
});

/* Dynamic Financial Notifications */

const notificationList = document.getElementById("notification-list");

function addNotification(type, icon, title, message) {
    const item = document.createElement("div");

    item.className = "notification-item";

    item.innerHTML = `
        <div class="notification-icon ${type}">${icon}</div>
        <div class="notification-content">
            <h4></h4>
            <p></p>
        </div>
    `;

    item.querySelector("h4").textContent = title;
    item.querySelector("p").textContent = message;

    notificationList.appendChild(item);
    notificationDot.hidden = !notificationPanel.hidden;
}

function generateFinancialNotifications() {
    if (!financialProfile) return;

    notificationList.innerHTML = "";
const t = translations[languageSelect.value];
    const cash = financialProfile.startingBalance;
    const income = financialProfile.monthlyIncome;
    const expenses = financialProfile.monthlyExpenses;

    const net = income - expenses;
    const closing = cash + net;

    addNotification(
    "success", "✓",
    t.notificationReady,
    t.notificationReadyDesc
);


if (closing < 0) {
    addNotification(
        "danger", "!",
        t.notificationShortfall,
        t.notificationClosing + formatCurrency(closing)
    );
} else if (closing < 20000) {
    addNotification(
        "warning", "⚠",
        t.notificationLowBalance,
        t.notificationClosing + formatCurrency(closing)
    );
}

if (net < 0) {
    addNotification(
        "warning", "↓",
        t.notificationNegative,
        t.notificationNet + formatCurrency(net)
    );
}
}

languageSelect.addEventListener("change", function() {
    if (financialProfile && !dashboardPage.hidden) {
        const wasUnread = !notificationDot.hidden;

        generateFinancialNotifications();

        notificationDot.hidden = !wasUnread;
    }
});

/* Dynamic Financial Summary Cards */

const dashboardCash = document.getElementById("dashboard-cash");
const dashboardIncome = document.getElementById("dashboard-income");
const dashboardExpenses = document.getElementById("dashboard-expenses");
const dashboardProjected = document.getElementById("dashboard-projected");


function updateFinancialSummary() {
    if (!financialProfile) return;

    animateCurrency(dashboardCash,
        financialProfile.startingBalance);

    animateCurrency(dashboardIncome,
        financialProfile.monthlyIncome);

    animateCurrency(dashboardExpenses,
        financialProfile.monthlyExpenses);

    animateCurrency(dashboardProjected,
        financialProfile.projectedBalance);
}



/* Animated Financial Counters */

function animateCurrency(element, target, duration = 1000) {

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    element.textContent = formatCurrency(target);
    return;
}

    const startTime = performance.now();

    function update(currentTime) {
        const progress = Math.min(
            Math.max((currentTime - startTime) / duration, 0), 1
        );

        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = formatCurrency(target * eased);

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

/* ===================================
   DASHBOARD ANALYTICS ENGINE
=================================== */

let cashflowChart = null;
let comparisonChart = null;

const forecastPeriod =
    document.getElementById("forecast-period");

/* Theme colour (#rrggbb custom property) as rgba, so chart fills follow the active theme. */
function themeAlpha(variable, alpha) {
    const value = getComputedStyle(document.documentElement)
        .getPropertyValue(variable).trim();
    const hex = /^#([0-9a-f]{6})$/i.exec(value);

    if (!hex) return value;

    const n = parseInt(hex[1], 16);
    return "rgba(" + (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + alpha + ")";
}

function getDashboardColors() {
    const styles = getComputedStyle(document.documentElement);

    return {
        primary: styles.getPropertyValue("--primary").trim(),
        accent: styles.getPropertyValue("--accent").trim(),
        text: styles.getPropertyValue("--secondary-text").trim(),
        border: styles.getPropertyValue("--border").trim()
    };
}

/* Cash Flow Forecast */

function renderCashflowChart() {
    if (!financialProfile) return;

    const days = Number(forecastPeriod.value);
    const cash = financialProfile.startingBalance;
    const monthlyNet =
        financialProfile.monthlyIncome -
        financialProfile.monthlyExpenses;

    const dailyNet = monthlyNet / 30;
    const labels = [];
    const values = [];

    const t = translations[languageSelect.value];

    for (let day = 0; day <= days; day++) {
        labels.push(
            day === 0
                ? t.today
                : (t.forecastDay || "Day") + " " + day
        );

        values.push(cash + dailyNet * day);
    }

    const finalBalance = values[values.length - 1];

    document.getElementById("forecast-total").textContent =
        formatCurrency(finalBalance);

    if (typeof Chart === "undefined") return;

    const colors = getDashboardColors();

    if (cashflowChart) {
        cashflowChart.destroy();
    }

    const ctx = document
        .getElementById("cashflow-chart")
        .getContext("2d");

    const gradient = ctx.createLinearGradient(0, 0, 0, 280);

    gradient.addColorStop(0, themeAlpha("--accent", 0.22));
    gradient.addColorStop(1, themeAlpha("--accent", 0.01));

    cashflowChart = new Chart(ctx, {
        type: "line",

        data: {
            labels: labels,
            datasets: [{
                label: t.forecastTitle || "Cash Flow Forecast",
                data: values,
                borderColor: colors.primary,
                backgroundColor: gradient,
                fill: true,
                borderWidth: 2,
                tension: 0,
                pointRadius: 0,
                pointHoverRadius: 6
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            animation: {
                duration: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? 0 : 700
            },

            interaction: {
                mode: "index",
                intersect: false
            },

            plugins: {
                legend: {
                    display: false
                },

                tooltip: {
                    callbacks: {
                        label: context =>
                            formatCurrency(context.parsed.y)
                    }
                }
            },

            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: colors.text,
                        maxTicksLimit: 6
                    }
                },

                y: {
                    grid: {
                        color: colors.border
                    },
                    ticks: {
                        color: colors.text,
                        callback: value =>
                            formatCurrency(value)
                    }
                }
            }
        }
    });
}

/* Income vs Expenses Chart */

function renderComparisonChart() {
    if (!financialProfile) return;

    const income = financialProfile.monthlyIncome;
    const expenses = financialProfile.monthlyExpenses;
    const net = income - expenses;

    const colors = getDashboardColors();
    const t = translations[languageSelect.value];

    const netElement =
        document.getElementById("dashboard-net");

    netElement.textContent = formatCurrency(net);

    netElement.style.color =
        net < 0 ? "#EF4444" : colors.primary;

    if (typeof Chart === "undefined") return;

    if (comparisonChart) {
        comparisonChart.destroy();
    }

    comparisonChart = new Chart(
        document.getElementById("comparison-chart"), {

        type: "bar",

        data: {
            labels: [
                t.monthlyIncomeCard || "Income",
                t.monthlyExpensesCard || "Expenses"
            ],

            datasets: [{
                data: [income, expenses],
                backgroundColor: [
                    getDashboardColors().accent,
                    "#C0763A"
                ],
                borderRadius: 3,
                maxBarThickness: 64
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                },

                tooltip: {
                    callbacks: {
                        label: context =>
                            formatCurrency(context.parsed.y)
                    }
                }
            },

            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: colors.text
                    }
                },

                y: {
                    beginAtZero: true,
                    grid: {
                        color: colors.border
                    },
                    ticks: {
                        color: colors.text,
                        callback: value =>
                            formatCurrency(value)
                    }
                }
            }
        }
    });
}

/* Illustrative Financial Health Score */

function updateFinancialHealth() {
    if (!financialProfile) return;

    const cash = financialProfile.startingBalance;
    const income = financialProfile.monthlyIncome;
    const expenses = financialProfile.monthlyExpenses;

    const net = income - expenses;
    const closing = cash + net;

    const margin =
        income > 0 ? net / income : 0;

    const reserve =
        expenses > 0
            ? cash / expenses
            : (cash > 0 ? 3 : 0);

    let score = Math.round(
        Math.max(0, Math.min(1, margin)) * 40 +
        Math.max(0, Math.min(1, reserve / 3)) * 40 +
        (closing > 0 ? 20 : 0)
    );

    if (closing < 0) {
        score = Math.min(score, 25);
    }

    const t = translations[languageSelect.value];

    let status;
    let description;
    let color;

    if (score >= 70) {
        status = t.healthStable || "Stable";
        description = t.healthStableDesc ||
            "Your estimated cash position is relatively strong.";
        color = "#10B981";
    } else if (score >= 40) {
        status = t.healthModerate || "Needs attention";
        description = t.healthModerateDesc ||
            "Review upcoming expenses and cash reserves.";
        color = "#F59E0B";
    } else {
        status = t.healthRisk || "Cash flow risk";
        description = t.healthRiskDesc ||
            "Your estimated cash reserves may be insufficient.";
        color = "#EF4444";
    }

    document.getElementById("health-score").textContent =
        score;

    const statusElement =
        document.getElementById("health-status");

    statusElement.textContent = status;
    statusElement.style.color = color;

    document.getElementById("health-description").textContent =
        description;

    document.getElementById("health-ring").style.background =
        `conic-gradient(
            ${color} ${score * 3.6}deg,
            var(--surface) 0deg
        )`;
}

/* Update Entire Dashboard */

function updateDashboardAnalytics() {
    if (!financialProfile) return;

    renderCashflowChart();
    renderComparisonChart();
    updateFinancialHealth();
}

forecastPeriod.addEventListener(
    "change",
    renderCashflowChart
);

/* Refresh Charts When Theme Changes */

const dashboardThemeObserver = new MutationObserver(() => {
    if (financialProfile && !dashboardPage.hidden) {
        updateDashboardAnalytics();
    }
});

dashboardThemeObserver.observe(
    document.documentElement,
    {
        attributes: true,
        attributeFilter: ["data-theme"]
    }
);

/* Refresh Charts When Language Changes */

languageSelect.addEventListener("change", () => {
    if (financialProfile && !dashboardPage.hidden) {
        updateDashboardAnalytics();
    }
});

/* Quick Action Navigation */

document.querySelectorAll(".quick-action").forEach(button => {
    button.addEventListener("click", () => {
        const target = button.dataset.target;

        const navButton = document.querySelector(
            `.nav-item[data-page="${target}"]`
        );

        if (navButton) {
            navButton.click();
        }
    });
});

/* ===================================
   TRANSACTION MANAGEMENT ENGINE
=================================== */

let transactions = [];
let editingTransactionId = null;
let baseCashBalance = 0;
let transactionReturnFocus = null;

const transactionsView =
    document.getElementById("transactions-view");

const transactionModal =
    document.getElementById("transaction-modal");

const transactionForm =
    document.getElementById("transaction-form");

const transactionList =
    document.getElementById("transaction-list");

const transactionSearch =
    document.getElementById("transaction-search");

const transactionFilter =
    document.getElementById("transaction-filter");

/* Translation Helper */

function transactionText(key) {
    return translations[languageSelect.value]?.[key]
        ?? translations.en[key]
        ?? key;
}

/* Initialise Transaction Session */

function initialiseTransactions() {
    if (!financialProfile) return;

    transactions = [];
    editingTransactionId = null;

    baseCashBalance = financialProfile.startingBalance;

    transactionSearch.value = "";
    transactionFilter.value = "all";

    renderTransactions();
}

/* Local Date Helper */

function getTransactionToday() {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

/* Open Add / Edit Modal */

function openTransactionModal(transaction = null) {
    transactionReturnFocus = document.activeElement;

    transactionForm.reset();

    document.getElementById("transaction-date").max =
        getTransactionToday();

    editingTransactionId = transaction
        ? transaction.id
        : null;

    document.getElementById(
        "transaction-modal-title"
    ).textContent = transaction
        ? transactionText("editTransaction")
        : transactionText("addTransaction");

    document.getElementById("transaction-date").value =
        getTransactionToday();

    if (transaction) {
        document.getElementById("transaction-name").value =
            transaction.name;

        document.getElementById("transaction-type").value =
            transaction.type;

        document.getElementById("transaction-category").value =
            transaction.category;

        document.getElementById("transaction-amount").value =
            transaction.amount;

        document.getElementById("transaction-date").value =
            transaction.date;
    }

    transactionModal.hidden = false;

    document.getElementById("transaction-name").focus();
}

/* Close Modal */

function closeTransactionModal() {
    transactionModal.hidden = true;
    editingTransactionId = null;

    if (transactionReturnFocus?.isConnected) {
        transactionReturnFocus.focus();
    }
}

document.getElementById("add-transaction-btn")
    .addEventListener("click", () => {
        openTransactionModal();
    });

document.getElementById("close-transaction-modal")
    .addEventListener("click", closeTransactionModal);

transactionModal.addEventListener("click", event => {
    if (event.target === transactionModal) {
        closeTransactionModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !transactionModal.hidden) {
        closeTransactionModal();
    }
});

/* Save Transaction */

transactionForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!financialProfile) return;

    const name = document
        .getElementById("transaction-name")
        .value.trim();

    const type = document
        .getElementById("transaction-type").value;

    const category = document
        .getElementById("transaction-category").value;

    const amount = Number(
        document.getElementById("transaction-amount").value
    );

    const date = document
        .getElementById("transaction-date").value;

    if (
        !name ||
        !Number.isFinite(amount) ||
        amount <= 0 ||
        !date ||
        date > getTransactionToday() ||
        !["income", "expense"].includes(type)
    ) {
        alert(transactionText("invalidTransaction"));
        return;
    }

    const transaction = {
        id: editingTransactionId ||
            Date.now().toString() + Math.random().toString(36).slice(2),

        name: name,
        type: type,
        category: category,
        amount: Math.round(amount * 100) / 100,
        date: date
    };

    if (editingTransactionId) {
        const index = transactions.findIndex(
            item => item.id === editingTransactionId
        );

        if (index !== -1) {
            transactions[index] = transaction;
        }
    } else {
        transactions.push(transaction);
    }

    closeTransactionModal();
    refreshTransactionData();
});

/* Delete Transaction */

function deleteTransaction(id) {
    if (!confirm(transactionText("confirmDeleteTransaction"))) {
        return;
    }

    transactions = transactions.filter(
        item => item.id !== id
    );

    refreshTransactionData();
}

/* Transaction Totals */

function getTransactionTotals() {
    let income = 0;
    let expenses = 0;

    transactions.forEach(transaction => {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expenses += transaction.amount;
        }
    });

    return {
        income: income,
        expenses: expenses,
        net: income - expenses
    };
}

/* Category Translation */

const transactionCategoryKeys = {
    Sales: "catSales",
    Salary: "catSalary",
    Agriculture: "catAgriculture",
    Inventory: "catInventory",
    Equipment: "catEquipment",
    Utilities: "catUtilities",
    Transport: "catTransport",
    Rent: "catRent",
    Other: "catOther"
};

function getTransactionCategory(category) {
    const key = transactionCategoryKeys[category];

    return key ? transactionText(key) : category;
}

/* Render Transaction Table */

function renderTransactions() {
    const totals = getTransactionTotals();

    document.getElementById("transaction-income").textContent =
        formatCurrency(totals.income);

    document.getElementById("transaction-expenses").textContent =
        formatCurrency(totals.expenses);

    document.getElementById("transaction-net").textContent =
        formatCurrency(totals.net);

    const search = transactionSearch.value
        .trim().toLowerCase();

    const filter = transactionFilter.value;

    const filtered = transactions.filter(transaction => {
        const matchesSearch =
            transaction.name.toLowerCase().includes(search) ||
            getTransactionCategory(transaction.category)
                .toLowerCase().includes(search);

        const matchesType =
            filter === "all" || transaction.type === filter;

        return matchesSearch && matchesType;
    });

    filtered.sort((a, b) => b.date.localeCompare(a.date));

    transactionList.replaceChildren();

    document.getElementById("transaction-empty").hidden =
        filtered.length > 0;

    filtered.forEach(transaction => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <div class="transaction-name-cell">
                    <span class="transaction-row-icon"></span>
                    <strong class="transaction-row-name"></strong>
                </div>
            </td>

            <td class="transaction-row-category"></td>
            <td class="transaction-row-date"></td>

            <td>
                <span class="transaction-type-badge"></span>
            </td>

            <td class="transaction-amount"></td>

            <td>
                <div class="transaction-row-actions">
                    <button type="button"
                            class="transaction-action-btn edit">✎</button>

                    <button type="button"
                            class="transaction-action-btn delete">×</button>
                </div>
            </td>
        `;

        const isIncome = transaction.type === "income";

        const icon = row.querySelector(".transaction-row-icon");

        icon.classList.add(transaction.type);
        icon.textContent = isIncome ? "↗" : "↘";

        row.querySelector(".transaction-row-name").textContent =
            transaction.name;

        row.querySelector(".transaction-row-category").textContent =
            getTransactionCategory(transaction.category);

        row.querySelector(".transaction-row-date").textContent =
            new Date(transaction.date + "T00:00:00")
                .toLocaleDateString("en-IN");

        const badge = row.querySelector(".transaction-type-badge");

        badge.classList.add(transaction.type);

        badge.textContent = transactionText(
            isIncome ? "incomeType" : "expenseType"
        );

        const amount = row.querySelector(".transaction-amount");

        amount.classList.add(transaction.type);

        amount.textContent =
            (isIncome ? "+" : "−") +
            formatCurrency(transaction.amount);

        const editButton = row.querySelector(".edit");
        const deleteButton = row.querySelector(".delete");

        editButton.setAttribute(
            "aria-label", transactionText("editTransaction")
        );

        deleteButton.setAttribute(
            "aria-label", transactionText("deleteTransaction")
        );

        editButton.addEventListener("click", () => {
            openTransactionModal(transaction);
        });

        deleteButton.addEventListener("click", () => {
            deleteTransaction(transaction.id);
        });

        transactionList.appendChild(row);
    });
}

/* Synchronise Financial Profile */

function refreshTransactionData() {
    if (!financialProfile) return;

    const totals = getTransactionTotals();

    financialProfile.startingBalance =
        baseCashBalance + totals.net;

    financialProfile.netCashflow =
        financialProfile.monthlyIncome -
        financialProfile.monthlyExpenses;

    financialProfile.projectedBalance =
        financialProfile.startingBalance +
        financialProfile.netCashflow;

    renderTransactions();

    updateFinancialSummary();
    updateDashboardAnalytics();
    generateFinancialNotifications();
}

/* Search and Filter */

transactionSearch.addEventListener(
    "input",
    renderTransactions
);

transactionFilter.addEventListener(
    "change",
    renderTransactions
);

/* Language Synchronisation */

languageSelect.addEventListener("change", () => {
    renderTransactions();

    if (!transactionModal.hidden) {
        document.getElementById(
            "transaction-modal-title"
        ).textContent = transactionText(
            editingTransactionId
                ? "editTransaction"
                : "addTransaction"
        );
    }
});

/* Clear Transaction Session on Logout */

logoutBtn.addEventListener("click", () => {
    transactions = [];
    baseCashBalance = 0;
    editingTransactionId = null;

    closeTransactionModal();
    renderTransactions();
});

/* ===================================
   WORKSPACE NAVIGATION SYSTEM
=================================== */

function navigateWorkspace(page) {

    const dashboardElements = document.querySelectorAll(
        ".dashboard-welcome, .financial-summary, " +
        ".dashboard-analytics, .dashboard-footer"
    );

    const workspaceViews = document.querySelectorAll(
        ".workspace-view"
    );

    const targetView = document.getElementById(
        page + "-view"
    );

    if (page !== "dashboard" && !targetView) {
        alert("This module is coming soon.");
        return;
    }

    dashboardElements.forEach(element => {
        element.hidden = page !== "dashboard";
    });

    workspaceViews.forEach(view => {
        view.hidden = true;
    });

    if (targetView) {
        targetView.hidden = false;
    }

    navItems.forEach(item => {
        const active = item.dataset.page === page;

        item.classList.toggle("active", active);

        if (active) {
            item.setAttribute("aria-current", "page");
        } else {
            item.removeAttribute("aria-current");
        }
    });

    closeNotificationPanel();

    if (page === "transactions") {
        renderTransactions();
    }
    if (page === "simulator") {
        renderSimulationEvents();
        runFinancialSimulation();
    }
    if (page === "risk") updateRiskAnalysis();
    if (page === "assistant") {
        updateAIContext();
        checkAIConnection();
    }
    if (page === "reports") updateFinancialReport();
    if (page === "settings") loadSettings();
    if (page === "dashboard" && financialProfile) {
        updateFinancialSummary();
        updateDashboardAnalytics();
    }

    window.scrollTo(0, 0);
}

navItems.forEach(item => {
    item.addEventListener("click", () => {
        navigateWorkspace(item.dataset.page);
    });
});

logoutBtn.addEventListener("click", () => {
    navigateWorkspace("dashboard");
});

/* ===================================
   DISCRETE EVENT SIMULATION ENGINE
=================================== */

let simulationEvents = [];
let simulationChart = null;
let lastSimulationResult = null;

const simulationDuration =
    document.getElementById("simulation-duration");

const simulationEventForm =
    document.getElementById("simulation-event-form");

const simulationEventList =
    document.getElementById("simulation-event-list");

function simText(key) {
    return translations[languageSelect.value]?.[key]
        ?? translations.en[key]
        ?? key;
}

/* Generate Recurring Financial Events */

function generateRecurringEvents(days) {

    const events = [];

    for (let day = 30; day <= days; day += 30) {

        events.push({
            day: day,
            type: "income",
            amount: financialProfile.monthlyIncome,
            name: "Monthly income",
            recurring: true
        });

        events.push({
            day: day,
            type: "expense",
            amount: financialProfile.monthlyExpenses,
            name: "Monthly expenses",
            recurring: true
        });
    }

    return events;
}

/* Process Events Chronologically */

function processFinancialEvents(startingCash, days, events) {

    const sortedEvents = events
        .filter(event => event.day <= days)
        .slice()
        .sort((a, b) => {

            if (a.day !== b.day) {
                return a.day - b.day;
            }

            // Conservative assumption:
            // Expenses occur before income on the same day.

            return Number(a.type === "income") -
                   Number(b.type === "income");
        });

    let balance = startingCash;
    let minimumBalance = startingCash;

    let firstShortageDay =
        startingCash < 0 ? 0 : null;

    let eventIndex = 0;

    const dailyBalances = [startingCash];
    const eventHistory = [];

    for (let day = 1; day <= days; day++) {

        while (
            eventIndex < sortedEvents.length &&
            sortedEvents[eventIndex].day === day
        ) {

            const event = sortedEvents[eventIndex];

            balance += event.type === "income"
                ? event.amount
                : -event.amount;

            balance = Math.round(balance * 100) / 100;

            minimumBalance = Math.min(
                minimumBalance,
                balance
            );

            if (balance < 0 && firstShortageDay === null) {
                firstShortageDay = day;
            }

            eventHistory.push({
                ...event,
                balanceAfter: balance
            });

            eventIndex++;
        }

        dailyBalances.push(balance);
    }

    return {
        finalBalance: balance,
        minimumBalance: minimumBalance,
        firstShortageDay: firstShortageDay,
        dailyBalances: dailyBalances,
        eventHistory: eventHistory
    };
}

/* Add Custom Financial Event */

simulationEventForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document
        .getElementById("simulation-event-name")
        .value.trim();

    const type = document
        .getElementById("simulation-event-type").value;

    const amount = Number(
        document.getElementById("simulation-event-amount").value
    );

    const day = Number(
        document.getElementById("simulation-event-day").value
    );

    if (
        !name ||
        !Number.isFinite(amount) ||
        amount <= 0 ||
        !Number.isInteger(day) ||
        day < 1 ||
        day > 180 ||
        !["income", "expense"].includes(type)
    ) {
        alert(simText("simInvalid"));
        return;
    }

    simulationEvents.push({
        id: Date.now().toString() +
            Math.random().toString(36).slice(2),

        name: name,
        type: type,
        amount: Math.round(amount * 100) / 100,
        day: day
    });

    simulationEventForm.reset();

    document.getElementById(
        "simulation-event-day"
    ).value = 10;

    renderSimulationEvents();
    runFinancialSimulation();
});

/* Quick Preset Scenarios */

document.querySelectorAll(".scenario-btn")
    .forEach(button => {

        button.addEventListener("click", () => {

            const scenario = button.dataset.scenario;

            const presets = {

                equipment: [{
                    nameKey: "simEquipment",
                    type: "expense",
                    amount: 25000,
                    day: 10
                }],

                emergency: [{
                    nameKey: "simEmergency",
                    type: "expense",
                    amount: 15000,
                    day: 15
                }],

                income: [{
                    nameKey: "simExtraIncome",
                    type: "income",
                    amount: 20000,
                    day: 20
                }],

                delay: [{
                    nameKey: "simDelay",
                    type: "expense",
                    amount: 10000,
                    day: 30,
                    delayAdjustment: true
                }, {
                    nameKey: "simRecovered",
                    type: "income",
                    amount: 10000,
                    day: 45,
                    delayAdjustment: true
                }]
            };

            const selected = presets[scenario];

            if (!selected) return;

            if (scenario === "delay") {

                const alreadyAdded = simulationEvents.some(
                    item => item.delayAdjustment
                );

                if (
                    alreadyAdded ||
                    !financialProfile ||
                    financialProfile.monthlyIncome < 10000
                ) {
                    alert(simText("simDelayUnavailable"));
                    return;
                }
            }

            const groupId = Date.now().toString() +
                Math.random().toString(36).slice(2);

            selected.forEach((item, index) => {

                simulationEvents.push({
                    ...item,
                    id: groupId + "-" + index,
                    groupId: groupId,
                    name: simText(item.nameKey)
                });
            });

            renderSimulationEvents();
            runFinancialSimulation();
        });
    });

/* Render Event Timeline */

function renderSimulationEvents() {

    simulationEventList.replaceChildren();

    const sorted = simulationEvents
        .slice()
        .sort((a, b) => a.day - b.day);

    document.getElementById("simulation-empty").hidden =
        sorted.length > 0;

    sorted.forEach(event => {

        const row = document.createElement("div");

        row.className = "simulation-event-row";

        row.innerHTML = `
            <div class="simulation-day">
                <small></small>
                <strong></strong>
            </div>

            <div class="simulation-event-info">
                <h4></h4>
                <p></p>
            </div>

            <span class="simulation-event-value"></span>

            <button type="button"
                    class="transaction-action-btn delete">
                ×
            </button>
        `;

        row.querySelector(".simulation-day small")
            .textContent = simText("forecastDay");

        row.querySelector(".simulation-day strong")
            .textContent = event.day;

        row.querySelector(".simulation-event-info h4")
            .textContent = event.nameKey
                ? simText(event.nameKey)
                : event.name;

        const outsideDuration =
            event.day > Number(simulationDuration.value);

        row.querySelector(".simulation-event-info p")
            .textContent = outsideDuration
                ? simText("simOutside")
                : simText(
                    event.type === "income"
                        ? "incomeType"
                        : "expenseType"
                );

        const value = row.querySelector(
            ".simulation-event-value"
        );

        value.classList.add(event.type);

        value.textContent =
            (event.type === "income" ? "+" : "−") +
            formatCurrency(event.amount);

        const deleteButton = row.querySelector("button");

        deleteButton.setAttribute(
            "aria-label",
            simText("simRemove")
        );

        deleteButton.addEventListener("click", () => {

            simulationEvents = simulationEvents.filter(
                item => event.groupId
                    ? item.groupId !== event.groupId
                    : item.id !== event.id
            );

            renderSimulationEvents();
            runFinancialSimulation();
        });

        simulationEventList.appendChild(row);
    });
}

/* Run Complete Simulation */

function runFinancialSimulation() {

    if (!financialProfile) return;

    const days = Number(simulationDuration.value);
    const cash = financialProfile.startingBalance;

    const recurringEvents = generateRecurringEvents(days);

    const baseline = processFinancialEvents(
        cash,
        days,
        recurringEvents
    );

    const scenario = processFinancialEvents(
        cash,
        days,
        [...recurringEvents, ...simulationEvents]
    );

    const impact =
        scenario.finalBalance - baseline.finalBalance;

    lastSimulationResult = {
        days: days,
        startingBalance: cash,
        baseline: baseline,
        scenario: scenario,
        impact: impact
    };

    document.getElementById(
        "simulation-starting-balance"
    ).textContent = formatCurrency(cash);

    document.getElementById(
        "simulation-baseline"
    ).textContent = formatCurrency(baseline.finalBalance);

    document.getElementById(
        "simulation-final"
    ).textContent = formatCurrency(scenario.finalBalance);

    document.getElementById(
        "simulation-minimum"
    ).textContent = formatCurrency(scenario.minimumBalance);

    const impactElement =
        document.getElementById("simulation-impact");

    impactElement.textContent =
        (impact > 0 ? "+" : "") +
        formatCurrency(impact);

    impactElement.style.color =
        impact < 0 ? "#EF4444" : "var(--primary)";

    document.getElementById(
        "simulation-minimum"
    ).style.color = scenario.minimumBalance < 0
        ? "#EF4444"
        : "var(--primary)";

    updateSimulationRisk(scenario);
    renderSimulationChart(baseline, scenario, days);
}

/* Financial Risk Detection */

function updateSimulationRisk(result) {

    const banner = document.getElementById(
        "simulation-risk-banner"
    );

    const title = document.getElementById(
        "simulation-risk-title"
    );

    const description = document.getElementById(
        "simulation-risk-description"
    );

    const icon = document.getElementById(
        "simulation-risk-icon"
    );

    banner.className = "simulation-risk-banner";

    if (result.firstShortageDay !== null) {

        banner.classList.add("danger");

        icon.textContent = "⚠";
        icon.style.color = "#EF4444";

        title.textContent = simText("simRiskHigh");

        description.textContent =
            simText("simShortage") + " " +
            result.firstShortageDay + ". " +
            simText("simMinimum") + ": " +
            formatCurrency(result.minimumBalance);

    } else if (
        result.minimumBalance <
        financialProfile.monthlyExpenses * 0.25
    ) {

        banner.classList.add("warning");

        icon.textContent = "!";
        icon.style.color = "#F59E0B";

        title.textContent = simText("simRiskMedium");
        description.textContent = simText("simLowReserve");

    } else {

        banner.classList.add("safe");

        icon.textContent = "✓";
        icon.style.color = "#10B981";

        title.textContent = simText("simRiskLow");
        description.textContent = simText("simSafe");
    }
}

/* Baseline vs Scenario Chart */

function renderSimulationChart(baseline, scenario, days) {

    if (typeof Chart === "undefined") return;

    const colors = getDashboardColors();

    if (simulationChart) {
        simulationChart.destroy();
    }

    const labels = Array.from(
        { length: days + 1 },
        (_, index) => index === 0
            ? simText("today")
            : simText("forecastDay") + " " + index
    );

    simulationChart = new Chart(
        document.getElementById("simulation-chart"), {

        type: "line",

        data: {
            labels: labels,

            datasets: [{
                label: simText("simBaseline"),
                data: baseline.dailyBalances,
                borderColor: "#94A3B8",
                borderDash: [6, 5],
                borderWidth: 2,
                pointRadius: 0,
                stepped: "before"
            }, {
                label: simText("simFinal"),
                data: scenario.dailyBalances,
                borderColor: colors.primary,
                backgroundColor: themeAlpha("--accent", 0.10),
                borderWidth: 3,
                pointRadius: 0,
                pointHoverRadius: 5,
                fill: true,
                stepped: "before"
            }, {
                label: simText("simZero"),
                data: Array(days + 1).fill(0),
                borderColor: "#EF4444",
                borderDash: [4, 4],
                borderWidth: 1,
                pointRadius: 0
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            interaction: {
                mode: "index",
                intersect: false
            },

            plugins: {
                legend: {
                    labels: {
                        color: colors.text,
                        usePointStyle: true,
                        boxWidth: 8
                    }
                },

                tooltip: {
                    callbacks: {
                        label: context =>
                            context.dataset.label + ": " +
                            formatCurrency(context.parsed.y)
                    }
                }
            },

            scales: {
                x: {
                    grid: {
                        display: false
                    },

                    ticks: {
                        color: colors.text,
                        maxTicksLimit: 7
                    }
                },

                y: {
                    grid: {
                        color: colors.border
                    },

                    ticks: {
                        color: colors.text,

                        callback: value =>
                            formatCurrency(value)
                    }
                }
            }
        }
    });
}

/* Simulation Controls */

document.getElementById("run-simulation")
    .addEventListener("click", runFinancialSimulation);

simulationDuration.addEventListener("change", () => {
    renderSimulationEvents();
    runFinancialSimulation();
});

document.getElementById("clear-simulation-events")
    .addEventListener("click", () => {

        simulationEvents = [];

        renderSimulationEvents();
        runFinancialSimulation();
    });

/* Language Synchronisation */

languageSelect.addEventListener("change", () => {

    renderSimulationEvents();

    if (
        financialProfile &&
        !document.getElementById("simulator-view").hidden
    ) {
        runFinancialSimulation();
    }
});

/* Theme Synchronisation */

const simulationThemeObserver = new MutationObserver(() => {

    if (
        financialProfile &&
        !document.getElementById("simulator-view").hidden
    ) {
        runFinancialSimulation();
    }
});

simulationThemeObserver.observe(
    document.documentElement,
    {
        attributes: true,
        attributeFilter: ["data-theme"]
    }
);

/* Reset Simulator On Logout */

logoutBtn.addEventListener("click", () => {

    simulationEvents = [];
    lastSimulationResult = null;

    simulationEventForm.reset();

    simulationDuration.value = "90";

    if (simulationChart) {
        simulationChart.destroy();
        simulationChart = null;
    }

    renderSimulationEvents();
});

/* ===================================
   FINANCIAL RISK ANALYSIS ENGINE
=================================== */

let riskChart = null;
let latestRiskAnalysis = null;

function riskText(key) {
    return translations[languageSelect.value]?.[key]
        ?? translations.en[key]
        ?? key;
}

function clampRisk(value) {
    return Math.max(0, Math.min(100, value));
}

/* Calculate Financial Risk */

function calculateFinancialRisk() {

    if (!financialProfile) return null;

    const cash = financialProfile.startingBalance;
    const income = financialProfile.monthlyIncome;
    const expenses = financialProfile.monthlyExpenses;

    const net = income - expenses;

    const coverage = expenses > 0
        ? Math.max(0, cash / expenses)
        : Infinity;

    const ratio = income > 0
        ? expenses / income
        : expenses > 0 ? Infinity : 0;

    /* Recalculate DES using current financial data */

    const days = Number(simulationDuration.value);

    const recurring = generateRecurringEvents(days);

    const result = processFinancialEvents(
        cash,
        days,
        [...recurring, ...simulationEvents]
    );

    /* Illustrative risk indicators */

    const liquidityRisk = clampRisk(
        cash < 0 ? 100 :
        expenses === 0 ? 0 :
        (1 - coverage / 3) * 100
    );

    const expenseRisk = clampRisk(
        Number.isFinite(ratio)
            ? ratio * 100
            : 100
    );

    const cashflowRisk = clampRisk(
        net < 0
            ? Math.abs(net) / Math.max(expenses, 1) * 100
            : 0
    );

    const simulationRisk =
        result.firstShortageDay !== null
            ? 100
            : expenses > 0
                ? clampRisk(
                    (1 - result.minimumBalance / expenses) * 100
                )
                : 0;

    let score = Math.round(
        liquidityRisk * 0.30 +
        expenseRisk * 0.20 +
        cashflowRisk * 0.20 +
        simulationRisk * 0.30
    );

    if (result.firstShortageDay !== null) {
        score = Math.max(score, 75);
    }

    if (cash < 0) {
        score = Math.max(score, 90);
    }

    return {
        cash,
        income,
        expenses,
        net,
        coverage,
        ratio,
        score,
        days,
        liquidityRisk,
        expenseRisk,
        cashflowRisk,
        simulationRisk,
        result
    };
}

/* Update Overall Risk Meter */

function updateRiskMeter(data) {

    const scoreElement = document.getElementById(
        "overall-risk-score"
    );

    const statusElement = document.getElementById(
        "overall-risk-status"
    );

    const descriptionElement = document.getElementById(
        "overall-risk-description"
    );

    let color;
    let status;
    let description;

    if (data.score >= 70) {

        color = "#EF4444";
        status = riskText("riskHigh");
        description = riskText("riskHighDesc");

    } else if (data.score >= 40) {

        color = "#F59E0B";
        status = riskText("riskModerate");
        description = riskText("riskModerateDesc");

    } else {

        color = "#10B981";
        status = riskText("riskLow");
        description = riskText("riskLowDesc");
    }

    scoreElement.textContent = data.score;
    scoreElement.style.color = color;

    statusElement.textContent = status;
    statusElement.style.color = color;

    descriptionElement.textContent = description;

    document.getElementById("risk-meter").style.background =
        `conic-gradient(
            ${color} ${data.score * 3.6}deg,
            var(--surface) 0deg
        )`;
}

/* Update Financial Risk Metrics */

function updateRiskMetrics(data) {

    document.getElementById(
        "risk-cash-reserve"
    ).textContent = formatCurrency(data.cash);

    document.getElementById(
        "risk-runway"
    ).textContent = Number.isFinite(data.coverage)
        ? data.coverage.toFixed(1)
        : "—";

    document.getElementById(
        "risk-expense-ratio"
    ).textContent = Number.isFinite(data.ratio)
        ? (data.ratio * 100).toFixed(1) + "%"
        : "—";

    document.getElementById(
        "risk-shortage-day"
    ).textContent = data.result.firstShortageDay !== null
        ? riskText("forecastDay") + " " +
          data.result.firstShortageDay
        : riskText("riskNone");
}

/* Create Detected Risk Item */

function addDetectedRisk(type, title, message) {

    const list = document.getElementById(
        "detected-risk-list"
    );

    const item = document.createElement("div");

    item.className = "detected-risk-item";

    item.innerHTML = `
        <div class="detected-risk-icon"></div>

        <div class="detected-risk-content">
            <h4></h4>
            <p></p>
        </div>
    `;

    const icon = item.querySelector(".detected-risk-icon");

    icon.classList.add(type);

    icon.textContent =
        type === "danger" ? "!" :
        type === "warning" ? "⚠" : "✓";

    item.querySelector("h4").textContent = title;
    item.querySelector("p").textContent = message;

    list.appendChild(item);
}

/* Detect Individual Risks */

function renderDetectedRisks(data) {

    const list = document.getElementById(
        "detected-risk-list"
    );

    list.replaceChildren();

    let detected = 0;

    if (data.cash < 0) {

        addDetectedRisk(
            "danger",
            riskText("riskNegativeCash"),
            formatCurrency(data.cash)
        );

        detected++;
    }

    if (data.net < 0) {

        addDetectedRisk(
            "danger",
            riskText("riskNegativeFlow"),
            riskText("netCashflow") + ": " +
            formatCurrency(data.net)
        );

        detected++;
    }

    if (data.expenses > 0 && data.coverage < 1) {

        addDetectedRisk(
            "warning",
            riskText("riskInsufficientReserve"),
            riskText("riskReserveDesc")
        );

        detected++;
    }

    if (data.ratio >= 0.8) {

        addDetectedRisk(
            "warning",
            riskText("riskHighExpenses"),
            riskText("riskHighExpensesDesc")
        );

        detected++;
    }

    if (data.result.firstShortageDay !== null) {

        addDetectedRisk(
            "danger",
            riskText("simRiskHigh"),
            riskText("simShortage") + " " +
            data.result.firstShortageDay + ". " +
            riskText("simMinimum") + ": " +
            formatCurrency(data.result.minimumBalance)
        );

        detected++;
    }

    if (detected === 0) {

        addDetectedRisk(
            "safe",
            riskText("riskNoCritical"),
            riskText("riskNoCriticalDesc")
        );
    }
}

/* Create Financial Insight */

function addRiskInsight(icon, title, message) {

    const item = document.createElement("div");

    item.className = "risk-insight-item";

    item.innerHTML = `
        <span></span>
        <div>
            <h4></h4>
            <p></p>
        </div>
    `;

    item.querySelector("span").textContent = icon;
    item.querySelector("h4").textContent = title;
    item.querySelector("p").textContent = message;

    document.getElementById(
        "risk-insight-list"
    ).appendChild(item);
}

/* Generate Financial Insights */

function renderRiskInsights(data) {

    document.getElementById(
        "risk-insight-list"
    ).replaceChildren();

    addRiskInsight(
        "₹",
        riskText("riskCashInsight"),
        riskText("riskCashInsightDesc") + " " +
        formatCurrency(data.cash)
    );

    addRiskInsight(
        "⇄",
        riskText("riskFlowInsight"),
        riskText("netCashflow") + ": " +
        formatCurrency(data.net)
    );

    addRiskInsight(
        "◈",
        riskText("riskSimulationInsight"),
        riskText("simMinimum") + ": " +
        formatCurrency(data.result.minimumBalance) +
        " · " + data.days + " " +
        riskText("riskDays")
    );

    if (data.result.firstShortageDay !== null) {

        addRiskInsight(
            "⚠",
            riskText("riskTimingInsight"),
            riskText("riskTimingInsightDesc")
        );
    }
}

/* Render Risk Exposure Chart */

function renderRiskChart(data) {

    if (typeof Chart === "undefined") return;

    if (riskChart) {
        riskChart.destroy();
    }

    const colors = getDashboardColors();

    const values = [
        data.liquidityRisk,
        data.expenseRisk,
        data.cashflowRisk,
        data.simulationRisk
    ];

    riskChart = new Chart(
        document.getElementById("risk-chart"), {

        type: "bar",

        data: {
            labels: [
                riskText("riskLiquidity"),
                riskText("riskExpenses"),
                riskText("riskCashflow"),
                riskText("riskScenario")
            ],

            datasets: [{
                data: values,

                backgroundColor: values.map(value =>
                    value >= 70 ? "#EF4444" :
                    value >= 40 ? "#F59E0B" :
                    "#10B981"
                ),

                borderRadius: 8,
                maxBarThickness: 30
            }]
        },

        options: {
            indexAxis: "y",
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                },

                tooltip: {
                    callbacks: {
                        label: context =>
                            Math.round(context.parsed.x) + " / 100"
                    }
                }
            },

            scales: {
                x: {
                    min: 0,
                    max: 100,

                    grid: {
                        color: colors.border
                    },

                    ticks: {
                        color: colors.text
                    }
                },

                y: {
                    grid: {
                        display: false
                    },

                    ticks: {
                        color: colors.text
                    }
                }
            }
        }
    });
}

/* Refresh Complete Risk Analysis */

function updateRiskAnalysis() {

    const data = calculateFinancialRisk();

    if (!data) return;

    latestRiskAnalysis = data;

    updateRiskMeter(data);
    updateRiskMetrics(data);
    renderDetectedRisks(data);
    renderRiskInsights(data);
    renderRiskChart(data);
}

/* Risk Analysis Controls */

document.getElementById("refresh-risk")
    .addEventListener("click", updateRiskAnalysis);

document.getElementById("risk-open-simulator")
    .addEventListener("click", () => {
        navigateWorkspace("simulator");
    });

/* Language Synchronisation */

languageSelect.addEventListener("change", () => {

    if (
        financialProfile &&
        !document.getElementById("risk-view").hidden
    ) {
        updateRiskAnalysis();
    }
});

/* Theme Synchronisation */

const riskThemeObserver = new MutationObserver(() => {

    if (
        financialProfile &&
        !document.getElementById("risk-view").hidden
    ) {
        updateRiskAnalysis();
    }
});

riskThemeObserver.observe(
    document.documentElement,
    {
        attributes: true,
        attributeFilter: ["data-theme"]
    }
);

/* Clear Risk Analysis On Logout */

logoutBtn.addEventListener("click", () => {

    latestRiskAnalysis = null;

    if (riskChart) {
        riskChart.destroy();
        riskChart = null;
    }

    document.getElementById(
        "detected-risk-list"
    ).replaceChildren();

    document.getElementById(
        "risk-insight-list"
    ).replaceChildren();
});

/* ===================================
   CASHFLOW AI - FEATHERLESS AI INTEGRATION
=================================== */

const AI_API = "/api/ai";
const AI_MODEL = "Featherless AI";

let aiConversation = [];
let aiBusy = false;
let aiConnected = false;
let aiRequestController = null;
let aiSession = 0;

const aiMessages =
    document.getElementById("ai-messages");

const aiChatForm =
    document.getElementById("ai-chat-form");

const aiChatInput =
    document.getElementById("ai-chat-input");

const aiSendBtn =
    document.getElementById("ai-send-btn");
const aiStopBtn =
    document.getElementById("ai-stop-btn");

let aiStoppedByUser = false;

function setAIStreamingState(active) {

    aiBusy = active;

    aiSendBtn.disabled = active;

    aiSendBtn.hidden = active;

    aiStopBtn.hidden = !active;
}

aiStopBtn.addEventListener("click", () => {

    if (aiRequestController) {

        aiStoppedByUser = true;

        aiRequestController.abort();
    }
});
const aiWelcome =
    document.getElementById("ai-welcome");

function aiText(key) {
    return translations[languageSelect.value]?.[key]
        ?? translations.en[key]
        ?? key;
}

/* Check AI Connection */

async function checkAIConnection() {

    const status = document.getElementById(
        "ai-connection-status"
    );

    const text = document.getElementById(
        "ai-status-text"
    );

    status.className = "ai-connection-status";
    text.textContent = aiText("aiChecking");

    try {

        const response = await fetch(
            AI_API + "/status",
            {
                signal: AbortSignal.timeout(5000)
            }
        );

        if (!response.ok) {
            throw new Error("Connection failed");
        }

        const data = await response.json();

        const modelAvailable = data.configured === true;

        if (!modelAvailable) {

            aiConnected = false;

            status.classList.add("disconnected");

            text.textContent =
                aiText("aiModelMissing");

            return false;
        }

        aiConnected = true;

        status.classList.add("connected");

        text.textContent = aiText("aiConnected");

        return true;

    } catch (error) {

        aiConnected = false;

        status.classList.add("disconnected");

        text.textContent =
            aiText("aiDisconnected");

        return false;
    }
}

/* Update Financial Context Panel */

function updateAIContext() {

    if (!financialProfile) return;

    const data = calculateFinancialRisk();

    if (!data) return;

    document.getElementById(
        "ai-context-cash"
    ).textContent = formatCurrency(data.cash);

    document.getElementById(
        "ai-context-income"
    ).textContent = formatCurrency(data.income);

    document.getElementById(
        "ai-context-expenses"
    ).textContent = formatCurrency(data.expenses);

    document.getElementById(
        "ai-context-net"
    ).textContent = formatCurrency(data.net);

    document.getElementById(
        "ai-context-risk"
    ).textContent =
        data.score >= 70
            ? riskText("riskHigh")
            : data.score >= 40
                ? riskText("riskModerate")
                : riskText("riskLow");
}

/* Build Financial Context For AI */

function buildAIFinancialContext() {

    const data = calculateFinancialRisk();

    if (!data) {
        return "No financial profile available.";
    }

    return JSON.stringify({

        currency: "INR",

        profession: financialProfile.profession,

        availableCash: data.cash,

        monthlyIncome: data.income,

        monthlyExpenses: data.expenses,

        monthlyNetCashflow: data.net,

        estimatedRiskScore: data.score,

        expenseCoverageMonths:
            Number.isFinite(data.coverage)
                ? data.coverage
                : null,

        simulation: {

            durationDays: data.days,

            finalBalance:
                data.result.finalBalance,

            minimumBalance:
                data.result.minimumBalance,

            firstShortageDay:
                data.result.firstShortageDay
        },

        hypotheticalEvents: simulationEvents.map(
            event => ({
                type: event.type,
                amount: event.amount,
                day: event.day
            })
        )

    });
}

/* AI System Instructions */

function buildAISystemPrompt() {

    const languages = {
        en: "English",
        hi: "Hindi",
        or: "Odia"
    };

    const language =
        languages[languageSelect.value] || "English";

    return `
You are CashFlow AI, an educational financial
information assistant.

Explain financial data in simple language suitable
for farmers, individuals and business owners.

Respond in ${language}.
Always use English digits for numerical values.

Use only the supplied financial data when discussing
the user's financial position.

Do not invent income, expenses, transactions,
interest rates or financial information.

Explain cash flow, financial risks and hypothetical
simulation results.

Do not recommend specific investments, loans,
financial products or binding financial decisions.

Do not claim that a simulation guarantees future
financial outcomes.

The risk score is an illustrative prototype score,
not a validated financial assessment.

Distinguish actual recorded cash from hypothetical
future simulation results.

Keep answers concise, clear and educational.
If information is missing, explain what is missing.

Financial context:
${buildAIFinancialContext()}
    `;
}

/* Create Chat Message */

function appendAIMessage(role, content) {

    aiWelcome.hidden = true;

    const message = document.createElement("div");

    message.className = "ai-message " + role;

    const avatar = document.createElement("div");

    avatar.className = "ai-message-avatar";

    avatar.textContent =
        role === "user" ? "U" : "✦";

    const body = document.createElement("div");

    body.className = "ai-message-content";

    body.textContent = content;

    message.appendChild(avatar);
    message.appendChild(body);

    aiMessages.appendChild(message);

    aiMessages.scrollTop = aiMessages.scrollHeight;

    return message;
}

/* Show Thinking Animation */

function showAIThinking() {

    const message = appendAIMessage("assistant", "");

    const body = message.querySelector(
        ".ai-message-content"
    );

    body.innerHTML = `
        <div class="ai-thinking">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;

    message.setAttribute(
        "aria-label",
        aiText("aiThinking")
    );

    return message;
}

/* Send Message To Featherless AI */


async function sendAIMessage(question) {

    question = question.trim();

    if (!question || aiBusy || !financialProfile) {
        return;
    }

    const currentSession = aiSession;

    aiStoppedByUser = false;

    setAIStreamingState(true);

    aiChatInput.value = "";

    appendAIMessage("user", question);

    const thinking = showAIThinking();

    let responseMessage = null;
    let responseBody = null;
    let fullAnswer = "";
    let completed = false;
    let reader = null;

    const controller = new AbortController();

    aiRequestController = controller;

    const timeout = setTimeout(() => {
        controller.abort();
    }, 180000);

    try {

        const connected =
            await checkAIConnection();

        if (currentSession !== aiSession) return;

        if (controller.signal.aborted) {
            throw new DOMException(
                "Request stopped",
                "AbortError"
            );
        }

        if (!connected) {
            throw new Error("AI unavailable");
        }

        const history = [
            ...aiConversation.slice(-4),
            {
                role: "user",
                content: question
            }
        ];

        const response = await fetch(
            AI_API + "/chat",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                signal: controller.signal,

                body: JSON.stringify({

                    messages: [
                        {
                            role: "system",
                            content: buildAISystemPrompt()
                        },
                        ...history
                    ],

                    stream: true

                })
            }
        );

        if (!response.ok) {
            throw new Error(
                "AI HTTP " + response.status
            );
        }

        if (!response.body) {
            throw new Error("Empty response stream");
        }

        if (currentSession !== aiSession) return;

        reader = response.body.getReader();

        const decoder = new TextDecoder();

        let buffer = "";

        function processStreamLine(line) {

            line = line.trim();

            if (!line.startsWith("data:")) return;

            const payload = line.slice(5).trim();

            if (payload === "[DONE]") {
                completed = true;
                return;
            }

            const data = JSON.parse(payload);

            if (data.error) {
                throw new Error(
                    data.error.message || "AI error"
                );
            }

            const choice = data.choices?.[0];

            const token =
                choice?.delta?.content || "";

            if (token) {

                if (!responseMessage) {

                    thinking.remove();

                    responseMessage =
                        appendAIMessage("assistant", "");

                    responseMessage.classList.add(
                        "ai-streaming"
                    );

                    responseBody =
                        responseMessage.querySelector(
                            ".ai-message-content"
                        );
                }

                fullAnswer += token;

                responseBody.textContent = fullAnswer;

                aiMessages.scrollTop =
                    aiMessages.scrollHeight;
            }

            if (choice?.finish_reason) {
                completed = true;
            }
        }

        while (true) {

            const { done, value } =
                await reader.read();

            if (currentSession !== aiSession) {
                return;
            }

            if (done) break;

            buffer += decoder.decode(value, {
                stream: true
            });

            const lines = buffer.split("\n");

            buffer = lines.pop();

            for (const line of lines) {
                processStreamLine(line);
            }
        }

        buffer += decoder.decode();

        if (buffer.trim()) {
            processStreamLine(buffer);
        }

        if (!fullAnswer.trim() || !completed) {
            throw new Error(
                "Incomplete AI response"
            );
        }

        aiConversation.push(
            {
                role: "user",
                content: question
            },
            {
                role: "assistant",
                content: fullAnswer
            }
        );

        aiConversation =
            aiConversation.slice(-4);

    } catch (error) {

        if (currentSession !== aiSession) return;

        thinking.remove();

        if (error.name === "AbortError") {

            appendAIMessage(
                "assistant",
                aiStoppedByUser
                    ? aiText("aiStopped")
                    : aiText("aiTimeout")
            );

        } else {

            appendAIMessage(
                "error",
                aiText(error.message === "AI HTTP 429" ? "aiLimit" : "aiConnectionError")
            );

            console.error(
                "CashFlow AI streaming:",
                error
            );
        }

    } finally {

        clearTimeout(timeout);

        if (reader) {

            try {
                await reader.cancel();
            } catch (error) {
                // Stream already closed.
            }

            reader.releaseLock();
        }

        if (currentSession === aiSession) {

            thinking.remove();

            if (responseMessage) {

                responseMessage.classList.remove(
                    "ai-streaming"
                );
            }

            setAIStreamingState(false);

            aiRequestController = null;

            aiStoppedByUser = false;

            aiChatInput.focus();
        }
    }
}

/* Chat Form Submission */

aiChatForm.addEventListener("submit", event => {

    event.preventDefault();

    sendAIMessage(aiChatInput.value);
});

/* Enter To Send */

aiChatInput.addEventListener("keydown", event => {

    if (
        event.key === "Enter" &&
        !event.shiftKey &&
        !event.isComposing
    ) {

        event.preventDefault();

        sendAIMessage(aiChatInput.value);
    }
});

/* Suggested Questions */

document.querySelectorAll(".ai-suggestion")
    .forEach(button => {

        button.addEventListener("click", () => {

            sendAIMessage(
                aiText(button.dataset.prompt)
            );
        });
    });

/* Clear Conversation */

function clearAIConversation() {

    aiSession++;

    if (aiRequestController) {
        aiRequestController.abort();
    }

    aiRequestController = null;

    aiConversation = [];

   setAIStreamingState(false);

aiStoppedByUser = false;

    aiChatInput.value = "";

    aiMessages.querySelectorAll(".ai-message")
        .forEach(message => message.remove());

    aiWelcome.hidden = false;
}

document.getElementById("ai-clear-chat")
    .addEventListener("click", clearAIConversation);

/* Reconnect Button */

document.getElementById("ai-reconnect")
    .addEventListener("click", checkAIConnection);

/* Language Synchronisation */

languageSelect.addEventListener("change", () => {

    if (
        financialProfile &&
        !document.getElementById("assistant-view").hidden
    ) {

        updateAIContext();

        checkAIConnection();
    }
});

/* Reset AI Assistant On Logout */

logoutBtn.addEventListener("click", () => {

    clearAIConversation();
});

/* ===================================
   FINANCIAL REPORTS ENGINE
=================================== */

let reportChart = null;

function reportText(key) {

    return translations[languageSelect.value]?.[key]
        ?? translations.en[key]
        ?? key;
}

function setReportValue(id, value) {

    document.getElementById(id).textContent = value;
}

/* Generate Report Data */

function getFinancialReportData() {

    if (!financialProfile) return null;

    const risk = calculateFinancialRisk();

    if (!risk) return null;

    const totals = getTransactionTotals();

    const baseline = processFinancialEvents(
        risk.cash,
        risk.days,
        generateRecurringEvents(risk.days)
    );

    return {

        generatedAt: new Date(),

        cash: risk.cash,

        income: risk.income,

        expenses: risk.expenses,

        net: risk.net,

        ratio: risk.ratio,

        coverage: risk.coverage,

        days: risk.days,

        baseline: baseline.finalBalance,

        finalBalance: risk.result.finalBalance,

        minimumBalance: risk.result.minimumBalance,

        impact:
            risk.result.finalBalance -
            baseline.finalBalance,

        riskScore: risk.score,

        riskLevel:
            risk.score >= 70
                ? "riskHigh"
                : risk.score >= 40
                    ? "riskModerate"
                    : "riskLow",

        shortageDay:
            risk.result.firstShortageDay,

        transactionCount: transactions.length,

        recordedIncome: totals.income,

        recordedExpenses: totals.expenses,

        recordedNet: totals.net
    };
}

/* Update Report Interface */

function updateFinancialReport() {

    const data = getFinancialReportData();

    if (!data) return;

    setReportValue(
        "report-date",
        data.generatedAt.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        })
    );

    const currencyFields = {

        "report-cash": data.cash,

        "report-income": data.income,

        "report-expenses": data.expenses,

        "report-net": data.net,

        "report-surplus": data.net,

        "report-baseline": data.baseline,

        "report-final": data.finalBalance,

        "report-minimum": data.minimumBalance,

        "report-impact": data.impact,

        "report-recorded-income":
            data.recordedIncome,

        "report-recorded-expenses":
            data.recordedExpenses,

        "report-recorded-net":
            data.recordedNet
    };

    Object.entries(currencyFields)
        .forEach(([id, amount]) => {

            setReportValue(
                id,
                formatCurrency(amount)
            );
        });

    setReportValue(
        "report-ratio",
        Number.isFinite(data.ratio)
            ? (data.ratio * 100).toFixed(1) + "%"
            : reportText("reportUnavailable")
    );

    setReportValue(
        "report-duration",
        data.days + " " + reportText("riskDays")
    );

    setReportValue(
        "report-risk-score",
        data.riskScore + "/100"
    );

    setReportValue(
        "report-risk-level",
        reportText(data.riskLevel)
    );

    setReportValue(
        "report-shortage",
        data.shortageDay === null
            ? reportText("riskNone")
            : reportText("forecastDay") +
              " " + data.shortageDay
    );

    setReportValue(
        "report-coverage",
        Number.isFinite(data.coverage)
            ? data.coverage.toFixed(1) +
              " " + reportText("reportMonths")
            : reportText("reportNoExpenses")
    );

    setReportValue(
        "report-count",
        data.transactionCount
    );

    const riskFill = document.getElementById(
        "report-risk-fill"
    );

    const riskColor =
        data.riskScore >= 70
            ? "#EF4444"
            : data.riskScore >= 40
                ? "#F59E0B"
                : "#10B981";

    riskFill.style.width =
        data.riskScore + "%";

    riskFill.style.background = riskColor;

    document.getElementById(
        "report-risk-score"
    ).style.color = riskColor;

    renderReportChart(data);

    renderReportTransactions();
}

/* Income and Expense Chart */

function renderReportChart(data) {

    if (typeof Chart === "undefined") return;

    if (reportChart) {
        reportChart.destroy();
    }

    const colors = getDashboardColors();

    reportChart = new Chart(

        document.getElementById("report-chart"),

        {
            type: "doughnut",

            data: {

                labels: [
                    reportText("monthlyIncomeCard"),
                    reportText("monthlyExpensesCard")
                ],

                datasets: [{
                    data: [
                        data.income,
                        data.expenses
                    ],

                    backgroundColor: [
                        "#10B981",
                        "#F59E0B"
                    ],

                    borderWidth: 0,

                    hoverOffset: 5
                }]
            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                cutout: "72%",

                plugins: {

                    legend: {

                        position: "bottom",

                        labels: {
                            color: colors.text,
                            padding: 20
                        }
                    },

                    tooltip: {

                        callbacks: {

                            label: context => {

                                return context.label +
                                    ": " +
                                    formatCurrency(
                                        context.raw
                                    );
                            }
                        }
                    }
                }
            }
        }
    );
}

/* Transaction History */

function renderReportTransactions() {

    const tbody = document.getElementById(
        "report-transaction-list"
    );

    tbody.replaceChildren();

    document.getElementById(
        "report-empty"
    ).hidden = transactions.length !== 0;

    const sortedTransactions =
        [...transactions].sort(
            (a, b) => b.date.localeCompare(a.date)
        );

    sortedTransactions.forEach(transaction => {

        const row = document.createElement("tr");

        const values = [

            transaction.date,

            transaction.name,

            reportText(
                transaction.type === "income"
                    ? "incomeType"
                    : "expenseType"
            ),

            getTransactionCategory(
                transaction.category
            ),

            formatCurrency(transaction.amount)
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);
        });

        tbody.appendChild(row);
    });
}

/* Safe CSV Formatting */

function escapeReportCSV(value) {

    if (typeof value === "number") {

        return Number.isFinite(value)
            ? String(value)
            : "";
    }

    let text = String(value ?? "");

    // Prevent spreadsheet formula injection.

    if (/^[\s]*[=+\-@]/.test(text)) {
        text = "'" + text;
    }

    return '"' +
        text.replace(/"/g, '""') +
        '"';
}

/* Export Financial Report */

function exportFinancialCSV() {

    const data = getFinancialReportData();

    if (!data) return;

    const rows = [

        ["CashFlow AI Financial Report"],

        ["Generated", data.generatedAt.toISOString()],

        ["Currency", "INR"],

        [],

        ["Financial Summary", "Amount"],

        ["Available Cash", data.cash],

        ["Estimated Monthly Income", data.income],

        ["Estimated Monthly Expenses", data.expenses],

        ["Estimated Monthly Net Cash Flow", data.net],

        [],

        ["Simulation Summary", "Value"],

        ["Duration Days", data.days],

        ["Baseline Balance", data.baseline],

        ["Simulated Final Balance", data.finalBalance],

        ["Minimum Balance", data.minimumBalance],

        ["Scenario Impact", data.impact],

        [],

        ["Illustrative Risk Analysis", "Value"],

        ["Risk Score Out Of 100", data.riskScore],

        [
            "First Shortage Day",
            data.shortageDay ?? "None"
        ],

        [],

        ["Transaction Summary", "Value"],

        ["Total Transactions", data.transactionCount],

        ["Recorded Income", data.recordedIncome],

        ["Recorded Expenses", data.recordedExpenses],

        ["Recorded Net", data.recordedNet],

        [],

        ["Date", "Name", "Type", "Category", "Amount"]

    ];

    transactions.forEach(transaction => {

        rows.push([

            transaction.date,

            transaction.name,

            transaction.type,

            transaction.category,

            transaction.amount
        ]);
    });

    rows.push(
        [],
        [
            "Disclaimer",
            "User-entered data and illustrative simulations. Future outcomes are not guaranteed."
        ]
    );

    const csv = rows.map(row => {

        return row.map(escapeReportCSV).join(",");

    }).join("\r\n");

    const blob = new Blob(

        ["\uFEFF", csv],

        {
            type: "text/csv;charset=utf-8;"
        }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download =
        "CashFlow-AI-Report-" +
        new Date().toISOString().slice(0, 10) +
        ".csv";

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);
}

/* Print and PDF Export */

function printFinancialReport() {

    if (!financialProfile) return;

    updateFinancialReport();

    document.body.classList.add(
        "printing-report"
    );

    if (reportChart) {

        reportChart.options.plugins.legend
            .labels.color = "#0F172A";

        reportChart.update("none");
    }

    requestAnimationFrame(() => {

        requestAnimationFrame(() => {

            window.print();
        });
    });
}

window.addEventListener("afterprint", () => {

    document.body.classList.remove(
        "printing-report"
    );

    if (financialProfile) {

        updateFinancialReport();
    }
});

/* Report Buttons */

document.getElementById("report-refresh")
    .addEventListener(
        "click",
        updateFinancialReport
    );

document.getElementById("report-csv")
    .addEventListener(
        "click",
        exportFinancialCSV
    );

document.getElementById("report-print")
    .addEventListener(
        "click",
        printFinancialReport
    );

/* Language Synchronisation */

languageSelect.addEventListener("change", () => {

    if (
        financialProfile &&
        !document.getElementById("reports-view").hidden
    ) {

        updateFinancialReport();
    }
});

/* Theme Synchronisation */

const reportThemeObserver = new MutationObserver(() => {

    if (
        financialProfile &&
        !document.getElementById("reports-view").hidden
    ) {

        updateFinancialReport();
    }
});

reportThemeObserver.observe(
    document.documentElement,
    {
        attributes: true,
        attributeFilter: ["data-theme"]
    }
);

/* Reset Report On Logout */

logoutBtn.addEventListener("click", () => {

    if (reportChart) {

        reportChart.destroy();

        reportChart = null;
    }

    document.getElementById(
        "report-transaction-list"
    ).replaceChildren();

    document.body.classList.remove(
        "printing-report"
    );
});

/* ===================================
   SETTINGS ENGINE
=================================== */

const settingsFinancialForm =
    document.getElementById("settings-financial-form");

const settingsLanguage =
    document.getElementById("settings-language");

function settingsText(key) {

    return translations[languageSelect.value]?.[key]
        ?? translations.en[key]
        ?? key;
}

/* Load Settings */

function loadSettings() {

    if (!financialProfile) return;

    document.getElementById(
        "settings-cash"
    ).value = baseCashBalance;

    document.getElementById(
        "settings-income"
    ).value = financialProfile.monthlyIncome;

    document.getElementById(
        "settings-expenses"
    ).value = financialProfile.monthlyExpenses;

    settingsLanguage.value =
        languageSelect.value;

    updateSettingsTheme();

    document.getElementById(
        "settings-save-status"
    ).textContent = "";

    document.getElementById(
        "settings-ai-status"
    ).textContent = "--";
}

/* Update Financial Profile */

settingsFinancialForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();

        if (!financialProfile) return;

        const cash = Number(
            document.getElementById(
                "settings-cash"
            ).value
        );

        const income = Number(
            document.getElementById(
                "settings-income"
            ).value
        );

        const expenses = Number(
            document.getElementById(
                "settings-expenses"
            ).value
        );

        const valid = [cash, income, expenses]
            .every(value =>
                Number.isFinite(value) &&
                value >= 0 &&
                value <= 1000000000000
            );

        if (!valid) {

            alert(settingsText("settingsInvalid"));

            return;
        }

        baseCashBalance = cash;

        financialProfile.monthlyIncome = income;

        financialProfile.monthlyExpenses = expenses;

        refreshTransactionData();

        lastSimulationResult = null;

        latestRiskAnalysis = null;

        clearAIConversation();

        document.getElementById(
            "settings-save-status"
        ).textContent =
            settingsText("settingsSaved");
    }
);

/* Theme Selection */

function updateSettingsTheme() {

    const currentTheme =
        document.documentElement.dataset.theme;

    document.querySelectorAll(
        ".settings-theme-option"
    ).forEach(button => {

        const active =
            button.dataset.settingsTheme === currentTheme;

        button.classList.toggle(
            "active",
            active
        );

        button.setAttribute(
            "aria-pressed",
            String(active)
        );
    });
}

document.querySelectorAll(
    ".settings-theme-option"
).forEach(button => {

    button.addEventListener("click", () => {

        const theme =
            button.dataset.settingsTheme;

        applyTheme(theme);
        updateButtonLanguage();
        updateDashboardTheme();
        updateSettingsTheme();
    });
});

/* Theme Synchronisation */

const settingsThemeObserver =
    new MutationObserver(updateSettingsTheme);

settingsThemeObserver.observe(
    document.documentElement,
    {
        attributes: true,
        attributeFilter: ["data-theme"]
    }
);

/* Language Preferences */

settingsLanguage.addEventListener(
    "change",
    () => {

        languageSelect.value =
            settingsLanguage.value;

        document.getElementById(
            "dashboard-language"
        ).value = settingsLanguage.value;

        languageSelect.dispatchEvent(
            new Event("change")
        );
    }
);

languageSelect.addEventListener(
    "change",
    () => {

        settingsLanguage.value =
            languageSelect.value;

        document.getElementById(
            "settings-save-status"
        ).textContent = "";

        document.getElementById(
            "settings-ai-status"
        ).textContent = "--";
    }
);

/* AI Connection Check */

document.getElementById(
    "settings-ai-check"
).addEventListener("click", async () => {

    const status = document.getElementById(
        "settings-ai-status"
    );

    status.textContent =
        settingsText("aiChecking");

    const connected =
        await checkAIConnection();

    status.textContent =
        connected
            ? settingsText("aiConnected")
            : document.getElementById(
                "ai-status-text"
            ).textContent;

    status.style.color =
        connected
            ? "var(--accent)"
            : "#EF4444";
});

/* Download Financial Backup */

function downloadFinancialBackup() {

    if (!financialProfile) return;

    const backup = {

        application: "CashFlow AI",

        version: "1.0.0",

        exportedAt: new Date().toISOString(),

        currency: "INR",

        financialProfile: {
            ...financialProfile,
            openingCashBalance: baseCashBalance
        },

        transactions: transactions,

        simulation: {

            duration: Number(
                simulationDuration.value
            ),

            events: simulationEvents
        },

        preferences: {

            language: languageSelect.value,

            theme:
                document.documentElement.dataset.theme,

            aiModel: AI_MODEL
        }
    };

    const json = JSON.stringify(
        backup,
        null,
        2
    );

    const blob = new Blob(
        [json],
        {
            type: "application/json"
        }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download =
        "CashFlow-AI-Backup-" +
        new Date().toISOString().slice(0, 10) +
        ".json";

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => {

        URL.revokeObjectURL(url);

    }, 1000);
}

document.getElementById(
    "settings-backup"
).addEventListener(
    "click",
    downloadFinancialBackup
);

/* Reset Financial Records */

function resetFinancialRecords() {

    if (!financialProfile) return;

    const confirmed = confirm(
        settingsText("settingsResetConfirm")
    );

    if (!confirmed) return;

    transactions = [];

    simulationEvents = [];

    editingTransactionId = null;

    lastSimulationResult = null;

    latestRiskAnalysis = null;

    clearAIConversation();

    refreshTransactionData();

    renderSimulationEvents();

    loadSettings();

    alert(settingsText("settingsResetDone"));
}

document.getElementById(
    "settings-reset"
).addEventListener(
    "click",
    resetFinancialRecords
);

/* Logout */

document.getElementById(
    "settings-logout"
).addEventListener("click", () => {

    const confirmed = confirm(
        settingsText("settingsLogoutConfirm")
    );

    if (confirmed) {

        logoutBtn.click();
    }
});




