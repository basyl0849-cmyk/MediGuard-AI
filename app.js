const routes = [
  { path: '#/login', icon: 'shield', labelKey: 'nav.login' },
  { path: '#/dashboard', icon: 'dashboard', labelKey: 'nav.dashboard' },
  { path: '#/patients', icon: 'users', labelKey: 'nav.patients' },
  { path: '#/drug-search', icon: 'pill', labelKey: 'nav.drugSearch' },
  { path: '#/drug-details', icon: 'file', labelKey: 'nav.drugDetails' },
  { path: '#/interactions', icon: 'link', labelKey: 'nav.interactions' },
  { path: '#/disease', icon: 'heart', labelKey: 'nav.disease' },
  { path: '#/pregnancy', icon: 'baby', labelKey: 'nav.pregnancy' },
  { path: '#/allergy', icon: 'alert', labelKey: 'nav.allergy' },
  { path: '#/reports', icon: 'chart', labelKey: 'nav.reports' },
  { path: '#/settings', icon: 'gear', labelKey: 'nav.settings' }
];

const fallbackTranslations = {
  en: {
    brandTitle: 'MediGuard AI',
    brandSubtitle: 'Clinical command center',
    searchPlaceholder: 'Search patients, drugs, reports',
    userName: 'Dr. Sara',
    userRole: 'Clinical Lead',
    footerText: 'MediGuard AI • Smart clinical systems • Secure by design',
    footerLink: 'Open system settings',
    sidebarHint: 'Secure collaboration',
    sidebarStatus: '98.2% uptime',
    loginTitle: 'Clinical intelligence, reimagined',
    loginSubtitle: 'Secure workflows for modern hospitals and care networks.',
    loginButton: 'Secure sign in',
    dashboardTitle: 'Patient intelligence overview',
    dashboardSubtitle: 'An always-on view of care performance, medication safety, and operational health.',
    patientsTitle: 'Patient management',
    patientsSubtitle: 'Coordinate admissions, follow-ups, and discharge readiness with one command surface.',
    reportsTitle: 'Operational insights',
    reportsSubtitle: 'Capture outcomes with elegant reports that support planning and audit readiness.',
    nav: {
      login: 'Login',
      dashboard: 'Dashboard',
      patients: 'Patient Management',
      drugSearch: 'Drug Search',
      drugDetails: 'Drug Details',
      interactions: 'Interaction Checker',
      disease: 'Disease Checker',
      pregnancy: 'Pregnancy Checker',
      allergy: 'Allergy Checker',
      reports: 'Reports',
      settings: 'Settings'
    }
  },
  ar: {
    brandTitle: 'MediGuard AI',
    brandSubtitle: 'مركز القيادة السريرية',
    searchPlaceholder: 'ابحث عن المرضى أو الأدوية أو التقارير',
    userName: 'الدكتورة سارة',
    userRole: 'قائدة سريرية',
    footerText: 'MediGuard AI • أنظمة سريرية ذكية • آمنة من البداية',
    footerLink: 'فتح إعدادات النظام',
    sidebarHint: 'تعاون آمن',
    sidebarStatus: '98.2% وقت تشغيل',
    loginTitle: 'الذكاء السريري، من جديد',
    loginSubtitle: 'سير عمل آمن لشبكات المستشفيات والرعاية الحديثة.',
    loginButton: 'تسجيل دخول آمن',
    dashboardTitle: 'نظرة عامة على ذكاء المرضى',
    dashboardSubtitle: 'عرض دائم لأداء الرعاية وسلامة الأدوية والصحة التشغيلية.',
    patientsTitle: 'إدارة المرضى',
    patientsSubtitle: 'تنسيق الإدخال والمتابعة وجاهزية الخروج من خلال سطح قيادة واحد.',
    reportsTitle: 'الرؤى التشغيلية',
    reportsSubtitle: 'التقاط النتائج مع تقارير أنيقة تدعم التخطيط والاستعداد للمراجعة.',
    nav: {
      login: 'تسجيل الدخول',
      dashboard: 'لوحة التحكم',
      patients: 'إدارة المرضى',
      drugSearch: 'بحث عن الأدوية',
      drugDetails: 'تفاصيل الأدوية',
      interactions: 'فاحص التفاعلات',
      disease: 'فاحص الأمراض',
      pregnancy: 'فاحص الحمل',
      allergy: 'فاحص الحساسية',
      reports: 'التقارير',
      settings: 'الإعدادات'
    }
  }
};

let translations = fallbackTranslations;

const state = {
  theme: localStorage.getItem('mediguard-theme') || 'light',
  lang: localStorage.getItem('mediguard-lang') || 'en',
  route: window.location.hash || '#/login'
};

function applyTheme() {
  document.body.classList.toggle('dark', state.theme === 'dark');
  document.body.classList.toggle('rtl', state.lang === 'ar');
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
}

function getCurrentTranslations() {
  return translations[state.lang] || translations.en || fallbackTranslations.en;
}

function applyTranslations() {
  const t = getCurrentTranslations();
  document.getElementById('brand-title').textContent = t.brandTitle || fallbackTranslations.en.brandTitle;
  document.getElementById('brand-subtitle').textContent = t.brandSubtitle || fallbackTranslations.en.brandSubtitle;
  document.getElementById('global-search').placeholder = t.searchPlaceholder || fallbackTranslations.en.searchPlaceholder;
  document.getElementById('user-name').textContent = t.userName || fallbackTranslations.en.userName;
  document.getElementById('user-role').textContent = t.userRole || fallbackTranslations.en.userRole;
  document.getElementById('footer-text').textContent = t.footerText || fallbackTranslations.en.footerText;
  document.getElementById('footer-link').textContent = t.footerLink || fallbackTranslations.en.footerLink;
  document.getElementById('sidebar-hint').textContent = t.sidebarHint || fallbackTranslations.en.sidebarHint;
  document.getElementById('sidebar-status').textContent = t.sidebarStatus || fallbackTranslations.en.sidebarStatus;
}

function renderLoadingState() {
  const content = document.getElementById('page-content');
  content.innerHTML = `
    <section class="panel">
      <div class="skeleton">
        <div class="skeleton-line" style="width: 45%"></div>
        <div class="skeleton-line" style="width: 70%"></div>
        <div class="skeleton-line" style="width: 90%"></div>
        <div class="skeleton-line" style="width: 34%"></div>
      </div>
    </section>
  `;
}

function renderNav() {
  const nav = document.getElementById('nav-links');
  const t = getCurrentTranslations();
  nav.innerHTML = routes.map(route => {
    const isActive = state.route === route.path;
    const label = t.nav?.[route.labelKey.split('.').pop()] || route.labelKey;
    return `<button class="nav-item ${isActive ? 'active' : ''}" data-route="${route.path}" type="button" aria-label="${label}">
      <svg viewBox="0 0 24 24" aria-hidden="true">${getIcon(route.icon)}</svg>
      <span>${label}</span>
    </button>`;
  }).join('');
}

function getIcon(name) {
  const icons = {
    shield: '<path d="M12 3l7 4v5c0 4.4-2.8 8.3-7 9-4.2-.7-7-4.6-7-9V7l7-4Z"></path>',
    dashboard: '<path d="M4 13h7V4H4zM13 20h7v-9h-7zM13 4h7v5h-7zM4 20h7v-5H4z"></path>',
    users: '<path d="M16 19v-1a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v1"></path><circle cx="10" cy="7" r="3"></circle><path d="M17 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm4 10v-1a2 2 0 0 0-1.5-1.9"></path>',
    pill: '<path d="M8 8l8 8"></path><rect x="4" y="4" width="16" height="16" rx="4" transform="rotate(45 12 12)"></rect>',
    file: '<path d="M8 3h6l4 4v14H8z"></path><path d="M14 3v4h4"></path>',
    link: '<path d="M10 13a3 3 0 0 0 4.2 0"></path><path d="M8 11a5 5 0 0 1 7.1-1.5"></path><path d="M16 11a5 5 0 0 1-7.1 1.5"></path>',
    heart: '<path d="M12 20s-7-4.3-7-10a4.5 4.5 0 0 1 7.5-3A4.5 4.5 0 0 1 19 10c0 5.7-7 10-7 10Z"></path>',
    baby: '<path d="M10 8c0-1.2.9-2 2-2s2 .8 2 2"></path><path d="M8 13c0-2.2 1.8-4 4-4h0c2.2 0 4 1.8 4 4v1H8z"></path><path d="M10 15h4"></path><path d="M12 9v8"></path>',
    alert: '<path d="M12 3l9 16H3L12 3Z"></path><path d="M12 9v4"></path><circle cx="12" cy="16" r="1"></circle>',
    chart: '<path d="M5 19V9"></path><path d="M12 19V5"></path><path d="M19 19v-7"></path>',
    gear: '<path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"></path><path d="M19 12a7 7 0 0 0-.1-1.1l2-1.5-2-3.4-2.4 1a7 7 0 0 0-1.9-1.1L14 2h-4l-.6 2.9a7 7 0 0 0-1.9 1.1l-2.4-1-2 3.4 2 1.5A7 7 0 0 0 5 12a7 7 0 0 0 .1 1.1l-2 1.5 2 3.4 2.4-1a7 7 0 0 0 1.9 1.1L10 22h4l.6-2.9a7 7 0 0 0 1.9-1.1l2.4 1 2-3.4-2-1.5c.1-.4.1-.7.1-1.1Z"></path>'
  };
  return icons[name] || icons.shield;
}

function renderPage() {
  const content = document.getElementById('page-content');
  const route = state.route;
  const t = getCurrentTranslations();

  if (route === '#/login') {
    content.innerHTML = `
      <section class="hero">
        <div>
          <span class="badge">${state.lang === 'ar' ? 'مستشفى ذكي' : 'Smart hospital suite'}</span>
          <h2>${t.loginTitle}</h2>
          <p>${t.loginSubtitle}</p>
          <div class="hero-actions">
            <button class="btn" id="login-action" type="button">${t.loginButton}</button>
            <button class="btn btn-ghost" type="button">${state.lang === 'ar' ? 'استكشف الحلول' : 'Explore platform'}</button>
          </div>
        </div>
        <div class="panel">
          <h3>${state.lang === 'ar' ? 'تسجيل دخول آمن' : 'Secure access'}</h3>
          <div class="form-grid">
            <label class="card">
              <span>${state.lang === 'ar' ? 'اسم المستخدم' : 'Username'}</span>
              <input class="input" value="dr.sara@mediguard.ai" />
            </label>
            <label class="card">
              <span>${state.lang === 'ar' ? 'كلمة المرور' : 'Password'}</span>
              <input class="input" type="password" value="••••••••" />
            </label>
          </div>
          <div class="alert">${state.lang === 'ar' ? 'تم تمكين المصادقة الثنائية وسياسة الوصول الفعالة.' : 'Two-factor authentication and role-based access are enabled.'}</div>
        </div>
      </section>
      <section class="grid-3">
        <article class="card">
          <h3>${state.lang === 'ar' ? 'مراقبة المرضى' : 'Patient monitoring'}</h3>
          <p>${state.lang === 'ar' ? 'إشعارات فورية للفريق السريري.' : 'Instant team alerts for evolving patient conditions.'}</p>
        </article>
        <article class="card">
          <h3>${state.lang === 'ar' ? 'سلامة الدواء' : 'Medication safety'}</h3>
          <p>${state.lang === 'ar' ? 'فحوصات تفاعلات ذكية قبل الوصف.' : 'Smart interaction checks before any prescription moves forward.'}</p>
        </article>
        <article class="card">
          <h3>${state.lang === 'ar' ? 'التقارير' : 'Reporting'}</h3>
          <p>${state.lang === 'ar' ? 'تقارير جاهزة للتدقيق والقرارات.' : 'Audit-ready reporting for leadership and care teams.'}</p>
        </article>
      </section>
    `;
    bindLoginButton();
    return;
  }

  if (route === '#/dashboard') {
    content.innerHTML = `
      <section class="hero">
        <div>
          <span class="badge">${state.lang === 'ar' ? 'تحليل فوري' : 'Live clinical view'}</span>
          <h2>${t.dashboardTitle}</h2>
          <p>${t.dashboardSubtitle}</p>
          <div class="hero-actions">
            <button class="btn" type="button">${state.lang === 'ar' ? 'إنشاء تقرير' : 'Generate report'}</button>
            <button class="btn btn-ghost" type="button">${state.lang === 'ar' ? 'تصدير البيانات' : 'Export data'}</button>
          </div>
        </div>
        <div class="panel">
          <h3>${state.lang === 'ar' ? 'مؤشرات النظام' : 'System health'}</h3>
          <div class="stats-grid">
            <div class="stat-card"><div class="value">94%</div><div class="label">${state.lang === 'ar' ? 'رضا المرضى' : 'Patient satisfaction'}</div></div>
            <div class="stat-card"><div class="value">17</div><div class="label">${state.lang === 'ar' ? 'تنبيهات نشطة' : 'Active alerts'}</div></div>
          </div>
        </div>
      </section>
      <section class="grid-2">
        <article class="chart-card">
          <h3>${state.lang === 'ar' ? 'المؤشرات الأسبوعية' : 'Weekly indicators'}</h3>
          <div class="chart-bars">
            <span style="height:60%"></span><span style="height:80%"></span><span style="height:72%"></span><span style="height:92%"></span><span style="height:88%"></span><span style="height:95%"></span><span style="height:84%"></span>
          </div>
        </article>
        <article class="card">
          <h3>${state.lang === 'ar' ? 'مستجدات اليوم' : 'Today highlights'}</h3>
          <div class="alert">${state.lang === 'ar' ? 'تم اكتشاف 3 تفاعلات محتملة بين الأدوية خلال آخر 24 ساعة.' : 'Three potential medication interactions were flagged in the last 24 hours.'}</div>
          <ul>
            <li>${state.lang === 'ar' ? 'تحديثات مرضى عاجلة' : 'Urgent patient updates'}</li>
            <li>${state.lang === 'ar' ? 'التحضير للدورة القادمة' : 'Preparation for upcoming rounds'}</li>
          </ul>
        </article>
      </section>
    `;
    return;
  }

  if (route === '#/patients') {
    content.innerHTML = `
      <section class="panel">
        <div class="toolbar">
          <h2>${t.patientsTitle}</h2>
          <button class="btn" type="button">${state.lang === 'ar' ? 'إضافة مريض' : 'Add patient'}</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>${state.lang === 'ar' ? 'المريض' : 'Patient'}</th><th>${state.lang === 'ar' ? 'الحالة' : 'Status'}</th><th>${state.lang === 'ar' ? 'آخر تحديث' : 'Last update'}</th><th>${state.lang === 'ar' ? 'الإجراءات' : 'Actions'}</th></tr></thead>
            <tbody>
              <tr><td>Layla Hassan</td><td><span class="badge">Stable</span></td><td>9 min ago</td><td><button class="btn btn-sm" type="button">Open</button></td></tr>
              <tr><td>Omar Nabil</td><td><span class="badge">Monitoring</span></td><td>16 min ago</td><td><button class="btn btn-sm" type="button">Open</button></td></tr>
              <tr><td>Rania Kamel</td><td><span class="badge">Ready</span></td><td>32 min ago</td><td><button class="btn btn-sm" type="button">Open</button></td></tr>
            </tbody>
          </table>
        </div>
      </section>
    `;
    return;
  }

  if (route === '#/drug-search') {
    content.innerHTML = `
      <section class="panel">
        <h2>${state.lang === 'ar' ? 'بحث عن الأدوية' : 'Drug search'}</h2>
        <div class="search-box" style="margin: 12px 0 16px; max-width: 620px;">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"></circle><path d="M20 20L16.7 16.7"></path></svg>
          <input id="drug-search-input" type="text" placeholder="${state.lang === 'ar' ? 'ابحث عن دواء' : 'Search for a drug'}" />
        </div>
        <div class="grid-3">
          <article class="card"><h3>Metformin</h3><p>${state.lang === 'ar' ? 'مضاد للسكري' : 'Antidiabetic therapy'}</p></article>
          <article class="card"><h3>Amoxicillin</h3><p>${state.lang === 'ar' ? 'مضاد حيوي واسع الطيف' : 'Broad-spectrum antibiotic'}</p></article>
          <article class="card"><h3>Atorvastatin</h3><p>${state.lang === 'ar' ? 'مخفض للكوليسترول' : 'Lipid-lowering therapy'}</p></article>
        </div>
      </section>
    `;
    return;
  }

  if (route === '#/drug-details') {
    content.innerHTML = `
      <section class="grid-2">
        <article class="card">
          <span class="badge">Metformin</span>
          <h2>${state.lang === 'ar' ? 'تفاصيل الدواء' : 'Drug details'}</h2>
          <p>${state.lang === 'ar' ? 'دواء موثوق يساعد على إدارة مستويات السكر في الدم.' : 'A trusted agent that helps manage blood sugar levels.'}</p>
          <div class="alert">${state.lang === 'ar' ? 'مناسب للمرضى الذين يحتاجون إلى تدبير دقيق.' : 'Suitable for patients requiring carefully titrated dosing.'}</div>
        </article>
        <article class="panel">
          <h3>${state.lang === 'ar' ? 'ملف الدواء' : 'Medication profile'}</h3>
          <ul>
            <li>${state.lang === 'ar' ? 'الجرعة: 500 مجم مرتان يوميا' : 'Dose: 500 mg twice daily'}</li>
            <li>${state.lang === 'ar' ? 'الاستعمال: عن طريق الفم' : 'Route: oral'}</li>
            <li>${state.lang === 'ar' ? 'التحذيرات: راقب وظائف الكلى' : 'Warnings: monitor renal function'}</li>
          </ul>
        </article>
      </section>
    `;
    return;
  }

  if (route === '#/interactions') {
    content.innerHTML = `
      <section class="panel">
        <h2>${state.lang === 'ar' ? 'فاحص التفاعلات' : 'Interaction checker'}</h2>
        <div class="form-grid">
          <label class="card"><span>${state.lang === 'ar' ? 'الدواء الأول' : 'Primary drug'}</span><input class="input" value="Warfarin" /></label>
          <label class="card"><span>${state.lang === 'ar' ? 'الدواء الثاني' : 'Secondary drug'}</span><input class="input" value="Amoxicillin" /></label>
        </div>
        <button class="btn" type="button" id="check-interaction">${state.lang === 'ar' ? 'فحص التفاعل' : 'Check interaction'}</button>
      </section>
    `;
    bindInteractionChecker();
    return;
  }

  if (route === '#/disease') {
    content.innerHTML = `
      <section class="panel">
        <h2>${state.lang === 'ar' ? 'فاحص الأمراض' : 'Disease checker'}</h2>
        <div class="form-grid">
          <label class="card"><span>${state.lang === 'ar' ? 'الأعراض' : 'Symptoms'}</span><textarea>${state.lang === 'ar' ? 'ألم في الصدر، ضيق تنفس' : 'Chest pain, breathlessness'}</textarea></label>
          <label class="card"><span>${state.lang === 'ar' ? 'المعلومات السريرية' : 'Clinical context'}</span><textarea>${state.lang === 'ar' ? 'مريض يملك تاريخا من ارتفاع الضغط' : 'Patient with history of hypertension'}</textarea></label>
        </div>
        <button class="btn" type="button">${state.lang === 'ar' ? 'تحليل الحالة' : 'Analyze case'}</button>
      </section>
    `;
    return;
  }

  if (route === '#/pregnancy') {
    content.innerHTML = `
      <section class="panel">
        <h2>${state.lang === 'ar' ? 'فاحص الحمل' : 'Pregnancy checker'}</h2>
        <div class="empty-state">
          <h3>${state.lang === 'ar' ? 'أدوات مدعومة بشكل آمن' : 'Safe decision support'}</h3>
          <p>${state.lang === 'ar' ? 'يرجى استخدام هذا العرض كعامل دعم إداري وليس بديلا عن التقييم الطبي.' : 'Use this as supportive guidance, not a substitute for licensed medical assessment.'}</p>
        </div>
      </section>
    `;
    return;
  }

  if (route === '#/allergy') {
    content.innerHTML = `
      <section class="panel">
        <h2>${state.lang === 'ar' ? 'فاحص الحساسية' : 'Allergy checker'}</h2>
        <div class="grid-2">
          <article class="card"><h3>${state.lang === 'ar' ? 'الحساسيات المسجلة' : 'Known allergies'}</h3><p>Penicillin • Latex • Nuts</p></article>
          <article class="card"><h3>${state.lang === 'ar' ? 'التوصيات' : 'Recommendations'}</h3><p>${state.lang === 'ar' ? 'التحقق من التوافق قبل كل وصف جديد.' : 'Verify compatibility before each new prescription.'}</p></article>
        </div>
      </section>
    `;
    return;
  }

  if (route === '#/reports') {
    content.innerHTML = `
      <section class="panel">
        <h2>${t.reportsTitle}</h2>
        <p>${t.reportsSubtitle}</p>
        <div class="grid-3">
          <article class="card"><h3>${state.lang === 'ar' ? 'التقارير السريرية' : 'Clinical reports'}</h3><p>65%</p></article>
          <article class="card"><h3>${state.lang === 'ar' ? 'المخاطر' : 'Risk trends'}</h3><p>12%</p></article>
          <article class="card"><h3>${state.lang === 'ar' ? 'التوصيات' : 'Recommendations'}</h3><p>7</p></article>
        </div>
      </section>
    `;
    return;
  }

  if (route === '#/settings') {
    content.innerHTML = `
      <section class="panel">
        <h2>${state.lang === 'ar' ? 'الإعدادات' : 'Settings'}</h2>
        <div class="form-grid">
          <label class="card"><span>${state.lang === 'ar' ? 'اسم المؤسسة' : 'Organization name'}</span><input class="input" value="MediGuard AI" /></label>
          <label class="card"><span>${state.lang === 'ar' ? 'المنطقة' : 'Region'}</span><input class="input" value="Riyadh" /></label>
        </div>
        <button class="btn" type="button" id="save-settings">${state.lang === 'ar' ? 'حفظ الإعدادات' : 'Save settings'}</button>
      </section>
    `;
    bindSettingsActions();
    return;
  }

  content.innerHTML = '<div class="empty-state"><h3>Not found</h3><p>Choose a page from the navigation.</p></div>';
}

function navigate(route) {
  state.route = route;
  window.location.hash = route;
  renderNav();
  renderPage();
  closeSidebar();
}

function bindNav() {
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-route]');
    if (button) {
      navigate(button.getAttribute('data-route'));
    }
  });
}

function bindSearch() {
  const input = document.getElementById('global-search');
  const suggestions = document.getElementById('search-suggestions');
  const terms = ['Patient admission', 'Metformin', 'Interaction check', 'Clinical report', 'Allergy review'];
  input.addEventListener('focus', () => {
    suggestions.innerHTML = terms.map(term => `<div class="search-suggestion"><span>${term}</span><span>↗</span></div>`).join('');
    suggestions.classList.add('show');
  });
  input.addEventListener('blur', () => setTimeout(() => suggestions.classList.remove('show'), 120));
  suggestions.addEventListener('click', (event) => {
    const suggestion = event.target.closest('.search-suggestion');
    if (suggestion) {
      input.value = suggestion.querySelector('span').textContent;
      showToast(state.lang === 'ar' ? 'تم حفظ البحث' : 'Search saved');
    }
  });
}

function bindThemeToggle() {
  document.getElementById('theme-toggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('mediguard-theme', state.theme);
    applyTheme();
    showToast(state.theme === 'dark' ? 'Dark mode enabled' : 'Light mode enabled');
  });
}

function bindLanguageToggle() {
  document.getElementById('language-toggle').addEventListener('click', () => {
    state.lang = state.lang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('mediguard-lang', state.lang);
    applyTheme();
    applyTranslations();
    renderNav();
    renderPage();
    showToast(state.lang === 'ar' ? 'تم تبديل اللغة' : 'Language switched');
  });
}

function bindUserMenu() {
  const trigger = document.getElementById('user-menu-trigger');
  const menu = document.getElementById('user-menu');
  trigger.addEventListener('click', () => {
    menu.parentElement.classList.toggle('open');
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.dropdown')) {
      menu.parentElement.classList.remove('open');
    }
  });
}

function bindMobileMenu() {
  document.getElementById('mobile-menu').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });
  document.getElementById('menu-toggle').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
}

function bindLoginButton() {
  const button = document.getElementById('login-action');
  if (button) {
    button.addEventListener('click', () => {
      navigate('#/dashboard');
      showToast(state.lang === 'ar' ? 'تم تسجيل الدخول بنجاح' : 'Signed in successfully');
    });
  }
}

function bindInteractionChecker() {
  const button = document.getElementById('check-interaction');
  if (button) {
    button.addEventListener('click', () => {
      showModal(state.lang === 'ar' ? 'تحذير تفاعل' : 'Interaction alert', state.lang === 'ar' ? 'توجد تفاعلات محتملة مع مضاد الحيوية المختار.' : 'Potential interaction detected with the selected antibiotic.');
    });
  }
}

function bindSettingsActions() {
  const button = document.getElementById('save-settings');
  if (button) {
    button.addEventListener('click', () => {
      showToast(state.lang === 'ar' ? 'تم حفظ الإعدادات' : 'Settings saved');
    });
  }
}

function showModal(title, content) {
  const overlay = document.getElementById('modal-overlay');
  const modal = document.getElementById('modal-card');
  modal.innerHTML = `
    <div class="panel">
      <h3 id="modal-title">${title}</h3>
      <p>${content}</p>
      <div class="toolbar">
        <button class="btn btn-ghost" id="close-modal" type="button">${state.lang === 'ar' ? 'إغلاق' : 'Close'}</button>
        <button class="btn" id="confirm-modal" type="button">${state.lang === 'ar' ? 'تأكيد' : 'Confirm'}</button>
      </div>
    </div>
  `;
  overlay.classList.add('show');
  modal.classList.add('show');
  document.getElementById('close-modal').addEventListener('click', closeModal);
  document.getElementById('confirm-modal').addEventListener('click', () => { showToast(state.lang === 'ar' ? 'تم التأكيد' : 'Confirmed'); closeModal(); });
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('show');
  document.getElementById('modal-card').classList.remove('show');
}

function showToast(message) {
  const stack = document.getElementById('toast-stack');
  const toast = document.createElement('div');
  toast.className = 'toast info';
  toast.textContent = message;
  stack.appendChild(toast);
  setTimeout(() => toast.remove(), 2600);
}

function routeFromHash() {
  state.route = window.location.hash || '#/login';
  renderNav();
  renderPage();
}

async function initTranslations() {
  try {
    const [enResponse, arResponse] = await Promise.all([
      fetch('lang/en.json'),
      fetch('lang/ar.json')
    ]);
    const en = await enResponse.json();
    const ar = await arResponse.json();
    translations = { en, ar };
  } catch (error) {
    translations = fallbackTranslations;
  }
  applyTranslations();
  renderNav();
  renderPage();
}

window.addEventListener('hashchange', routeFromHash);
window.addEventListener('DOMContentLoaded', async () => {
  applyTheme();
  renderLoadingState();
  bindNav();
  bindSearch();
  bindThemeToggle();
  bindLanguageToggle();
  bindUserMenu();
  bindMobileMenu();
  document.getElementById('modal-overlay').addEventListener('click', closeModal);
  document.getElementById('shortcut-trigger').addEventListener('click', () => showToast(state.lang === 'ar' ? 'اختصارات لوحة المفاتيح متاحة' : 'Keyboard shortcuts available'));
  await initTranslations();
  routeFromHash();
});
