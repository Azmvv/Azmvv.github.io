/* ==========================================================================
   Azmvv — Portfolio translations (English · Русский · Azərbaycanca)
   --------------------------------------------------------------------------
   Vanilla JS, zero dependencies, no build step.

   Globals: translations, currentLang, t(), setLanguage(), initLanguage(),
   updatePageLanguage(). main.js listens for the "i18n:change" event to
   refresh dynamic UI (palette commands, clock locale, toast, copy hint).

   Markup hooks:
     data-i18n              → textContent
     data-i18n-html         → innerHTML (trusted dictionary strings with inline markup)
     data-i18n-aria         → aria-label (supports {title} via data-i18n-arg)
     data-i18n-alt          → img alt (supports {issuer} + {title} args)
     data-i18n-placeholder  → input placeholder
     data-i18n-content      → meta content
     data-i18n-date         → formatted <time> (month-year | day-month-year)
   ========================================================================== */
const translations = {
  en: {
    // Meta & accessibility
    metaTitle: "Azmvv — Full-Stack Developer & Junior Penetration Tester",
    metaDescription: "Portfolio of Azmvv — Full-Stack Developer and Junior Penetration Tester building resilient web systems, geospatial backends, and security-hardened infrastructure.",
    skipToMain: "Skip to main content",
    navAria: "Primary",
    brandAria: "azmvv@portfolio — back to top",
    langLabel: "Language",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    paletteOpenAria: "Open command palette (Ctrl+K)",

    // Navbar (legacy keys kept for compatibility)
    navHome: "Home",
    navProjects: "Projects",
    navSkills: "Skills",
    navStack: "Stack",
    navEducation: "Education",
    navCourses: "Courses",
    navCertificates: "Certificates",
    navContact: "Contact",
    themeToggle: "Toggle theme",

    // Hero
    heroGreeting: "Hey, I'm",
    heroTitle: "Pentester & Fullstack Web Developer",
    heroDesc: "I build secure and user-friendly applications. Passionate about cybersecurity and web development.",
    heroRoleHtml: 'Full-Stack Developer <span class="role-amp">&amp;</span> Junior Penetration Tester',
    heroSummary: "I build resilient web systems, geospatial backends, and security-hardened infrastructure. I work like an attacker and ship like an engineer — mapping failure points first, then designing the data layer, API, and deployment to hold under pressure.",
    heroExplore: "Explore Architecture",
    blueprintAria: "Request path blueprint: Cloudflare edge, FastAPI and Next.js API, Redis cache, and PostgreSQL with PostGIS.",
    bpCaption: "REQUEST PATH",
    bpEdge: "EDGE",
    bpApi: "API",
    bpCache: "CACHE",
    bpData: "DATA",

    // GitHub Stats (legacy keys)
    githubStats: "GitHub Stats",
    repos: "Repos",
    stars: "Stars",
    followers: "Followers",

    // About (legacy keys)
    aboutTitle: "About Me",
    aboutText: "I'm a passionate developer specializing in cybersecurity and web development. I love building secure, user-friendly applications and exploring new technologies.",

    // Live status / telemetry
    statusTitle: "Live Telemetry",
    bakuLocalTime: "Baku local time",
    statusAvailable: "Available for Full-Stack & Security Roles",
    statusFocus: "Current Focus",
    focus1: "Systems Architecture",
    focus2: "Workflow Automation",
    focus3: "Self-Hosted Infra",

    // Projects
    projectsTitle: "Selected Projects",
    projectsMetaHtml: 'Problem <span class="arrow" aria-hidden="true">→</span><span class="sr-only">to</span> Architecture <span class="arrow" aria-hidden="true">→</span><span class="sr-only">to</span> Result',
    parProblem: "Problem",
    parArchitecture: "Architecture",
    parResult: "Result",
    tagsAria: "Technologies used",
    p1Type: "Geospatial Data Platform",
    p1Live: "Live",
    p1LiveAria: "dclocate.com — live site (opens in new tab)",
    p1GitHubAria: "dclocate.com source on GitHub (opens in new tab)",
    p1ProblemHtml: 'A 221 MB <code>.shp</code> dataset threatened query bottlenecks for an interactive site-selection platform.',
    p1Architecture: "A PostgreSQL/PostGIS spatial indexing pipeline, a Redis caching layer, and a Docker Compose deployment sitting behind Cloudflare.",
    p1Result: "The full 221 MB dataset is served without query bottlenecks, with cache-backed reads and a reproducible, edge-fronted deployment.",
    p1StatsAria: "dclocate.com at a glance",
    p1Stat1: ".shp dataset",
    p1Stat2: "spatial index",
    p1Stat3: "cache layer",
    p2Type: "High-Throughput REST Service",
    p2Title: "Earthquake API",
    p2Problem: "Clients needed fast, authenticated access to paginated seismic feeds without hammering the origin.",
    p2Architecture: "A Next.js API backend with OAuth authentication, Redis response caching, paginated endpoints, and full Swagger/OpenAPI documentation.",
    p2Result: "Cache-backed responses and a self-documenting API contract, built to stay responsive under high-throughput traffic.",
    p3Type: "ML Time-Series Pipeline",
    p3Title: "LSTM Financial Asset Forecaster",
    p3GitHubAria: "LSTM forecaster source on GitHub — YFinance-Analyzer (opens in new tab)",
    p3Problem: "Turning raw market history into forward-looking forecasts required a repeatable ingest, train, and predict pipeline.",
    p3Architecture: "A Python LSTM forecasting engine ingesting Yahoo Finance market data, paired with a Next.js analytical frontend.",
    p3Result: "An end-to-end time-series workflow that turns live market data into interactive, visual asset forecasts.",
    p4Type: "Low-Level & Recon Labs",
    p4Title: "Systems & Security Tooling",
    p4GitHubAria: "Port scanner utility source on GitHub (opens in new tab)",
    p4Problem: "Reconnaissance and ledger fundamentals are best understood by building the primitives instead of only operating off-the-shelf tools.",
    p4ArchitectureHtml: "<code>my_blockchain</code>, a custom blockchain ledger implemented in C/Ruby, alongside JavaScript and Bash network reconnaissance and port-scanning utilities.",
    p4Result: "Working low-level tooling for host discovery, port scanning, and ledger assembly — a foundation that sharpens how I audit and harden production stacks.",
    tagRecon: "Network Recon",

    // Legacy project keys
    noProjects: "No projects added yet",
    viewOnGithub: "View on GitHub",
    projectDesc: {
      dclocate: "A multi-criteria decision support system for identifying optimal data center locations",
      yfinance: "Command-line tool that fetches real-time market data, trains an LSTM model on historical prices, and produces a forecast chart",
      portscanner: "A fast and lightweight TCP port scanner built with Node.js. No external dependencies required."
    },

    // Stack
    stackTitle: "Technical Stack",
    stackMeta: "04 domains · 29 tools",
    stackAria: "Technical stack by domain",
    stackBackend: "Backend & Systems",
    stackFrontend: "Frontend",
    stackData: "Data & Infrastructure",
    stackSecurity: "Security",
    stackBackendAria: "Backend and systems technologies",
    stackFrontendAria: "Frontend technologies",
    stackDataAria: "Data and infrastructure technologies",
    stackSecurityAria: "Security skills and tools",
    codeStack: "Code Stack",
    other: "Other",
    noData: "No data",

    // Legacy skill keys
    skillsTitle: "Skills",
    securityTools: "🛡️ Security Tools",
    webDev: "🌐 Web Development",
    progLangs: "💻 Programming Languages",
    tools: "🔧 Tools",

    // Education
    educationTitle: "Education",
    eduMeta: "Academic background",
    eduDegreeKicker: "Degree",
    university: "Western Caspian University",
    degree: "Bachelor of Computer Science",
    field: "Computer Science",
    eduDegree: "Bachelor of Computer Science",
    eduPresent: "Present",
    eduField: "Computer Science",

    // Courses
    coursesTitle: "Courses",
    coursesMeta: "02 programs",
    course1Title: "Red Team",
    course2Title: "Fullstack Web Development",
    course1Name: "Millisec Academy — Red Team",
    course2Name: "Peerstack Academy — Fullstack Web Development",

    // Certificates
    certificatesTitle: "Certificates",
    certsMeta: "07 certificates · select to preview",
    certsAria: "Certificates gallery",
    certArcTitle: "Introduction to Software Engineering",
    cert1Foot: 'Level I <span aria-hidden="true">·</span> 16 projects in C',
    cert2Foot: 'Level II <span aria-hidden="true">·</span> 25 projects in C',
    cert3Title: "Introduction to Fullstack Development",
    cert3Foot: "15 projects in JavaScript",
    cert4Title: "Google Cloud Fundamentals: Core Infrastructure",
    cert5Title: "Introduction to Cybersecurity Essentials",
    cert6Title: "Incident Response and Digital Forensics",
    cert7Title: "Bash Scripting and System Configuration",
    certVerify: "Verify on Coursera",
    certPreviewAria: "Open {title} certificate image in a new tab",
    certVerifyAria: "Verify {title} certificate on Coursera (opens in new tab)",
    certAltTpl: "{issuer} certificate — {title}, awarded to Murshud Azimov",
    certAlt: {
      arc1: "Arc Certificate 1",
      arc2: "Arc Certificate 2",
      fullstack: "Fullstack Certificate",
      googleCloud: "Google Cloud Certificate",
      ibmCyber: "IBM Cybersecurity Certificate",
      ibmIR: "IBM Incident Response Certificate",
      codio: "Codio Certificate"
    },
    enlargeHint: "click to enlarge",
    imageLoadError: "Image failed to load",
    lightboxLabel: "Certificate viewer",
    closeLabel: "Close",

    // Contact + footer
    contactKicker: "Contact",
    contactTitle: "Have a system to ship — or harden?",
    contactText: "I'm open to full-stack and security roles. Email is the fastest way to reach me; the button copies my address in one click.",
    copyEmailAria: "Copy email address {email} to clipboard",
    copyLabel: "Copy",
    copiedLabel: "Copied",
    footerNoteText: "Azmvv. Static, zero-build, and deployed on GitHub Pages.",
    backToTop: "Back to top",
    githubProfile: "GitHub Profile",

    // Toast + palette
    toastCopied: "Copied to clipboard",
    copyBlocked: "Copy blocked — email: {email}",
    paletteTitle: "azmvv@portfolio: ~ — command palette",
    paletteCloseAria: "Close command palette",
    paletteSearchLabel: "Search commands",
    palettePlaceholder: "type a command…",
    paletteListAria: "Commands",
    paletteNav: "navigate",
    paletteRun: "run",
    paletteClose: "close",
    paletteEmpty: "bash: {query}: command not found. Try whoami, projects, stack, education, courses, certificates, copy-email, or github.",
    cmdWhoamiDesc: "Jump to the top — bio and intro",
    cmdWhoamiHint: "↑ top",
    cmdWhoamiKeywords: "about home hero profile bio intro",
    cmdProjectsDesc: "Jump to selected projects",
    cmdProjectsHint: "↓ work",
    cmdProjectsKeywords: "work case studies dclocate earthquake lstm security tooling",
    cmdStackDesc: "Jump to the technical stack",
    cmdStackHint: "↓ skills",
    cmdStackKeywords: "skills tools technologies backend frontend data security",
    cmdEducationDesc: "Jump to education and degree",
    cmdEducationHint: "↓ study",
    cmdEducationKeywords: "university degree western caspian bachelor computer science academic",
    cmdCoursesDesc: "Jump to courses and training",
    cmdCoursesHint: "↓ training",
    cmdCoursesKeywords: "millisec peerstack red team fullstack web development programs",
    cmdCertificatesDesc: "Jump to certificates and credentials",
    cmdCertificatesHint: "↓ certs",
    cmdCertificatesKeywords: "certs credentials qwasar google cloud ibm codio coursera verify",
    cmdCopyDesc: "Copy email address to clipboard",
    cmdCopyHint: "copy",
    cmdCopyKeywords: "mail contact email clipboard",
    cmdGithubDesc: "Open github.com/Azmvv in a new tab",
    cmdGithubHint: "↗ open",
    cmdGithubKeywords: "git repos source profile"
  },

  ru: {
    // Meta & accessibility
    metaTitle: "Azmvv — Fullstack-разработчик и начинающий пентестер",
    metaDescription: "Портфолио Azmvv — Fullstack-разработчика и начинающего пентестера: устойчивые веб-системы, геопространственные бэкенды и защищённая инфраструктура.",
    skipToMain: "Перейти к основному содержимому",
    navAria: "Основная навигация",
    brandAria: "azmvv@portfolio — наверх",
    langLabel: "Язык",
    themeToLight: "Включить светлую тему",
    themeToDark: "Включить тёмную тему",
    paletteOpenAria: "Открыть палитру команд (Ctrl+K)",

    // Navbar
    navHome: "Главная",
    navProjects: "Проекты",
    navSkills: "Навыки",
    navStack: "Стек",
    navEducation: "Образование",
    navCourses: "Курсы",
    navCertificates: "Сертификаты",
    navContact: "Контакты",
    themeToggle: "Переключить тему",

    // Hero
    heroGreeting: "Привет, я",
    heroTitle: "Пентестер и Fullstack Веб-Разработчик",
    heroDesc: "Я создаю безопасные и удобные приложения. Увлечён кибербезопасностью и веб-разработкой.",
    heroRoleHtml: 'Fullstack-разработчик <span class="role-amp">&amp;</span> начинающий пентестер',
    heroSummary: "Я создаю устойчивые веб-системы, геопространственные бэкенды и защищённую инфраструктуру. Думаю как атакующий и выпускаю продукт как инженер: сначала нахожу слабые места, затем проектирую слой данных, API и развёртывание, способные выдержать нагрузку.",
    heroExplore: "Изучить архитектуру",
    blueprintAria: "Схема пути запроса: Cloudflare edge, FastAPI и Next.js API, кэш Redis и PostgreSQL с PostGIS.",
    bpCaption: "ПУТЬ ЗАПРОСА",
    bpEdge: "ПЕРИМЕТР",
    bpApi: "API",
    bpCache: "КЭШ",
    bpData: "ДАННЫЕ",

    // GitHub Stats
    githubStats: "GitHub Статистика",
    repos: "Репозитории",
    stars: "Звёзды",
    followers: "Подписчики",

    // About
    aboutTitle: "Обо мне",
    aboutText: "Я увлечённый разработчик, специализирующийся на кибербезопасности и веб-разработке. Люблю создавать безопасные, удобные приложения и изучать новые технологии.",

    // Live status / telemetry
    statusTitle: "Живая телеметрия",
    bakuLocalTime: "Местное время в Баку",
    statusAvailable: "Открыт к Fullstack- и Security-ролям",
    statusFocus: "Текущий фокус",
    focus1: "Системная архитектура",
    focus2: "Автоматизация процессов",
    focus3: "Self-hosted инфраструктура",

    // Projects
    projectsTitle: "Избранные проекты",
    projectsMetaHtml: 'Проблема <span class="arrow" aria-hidden="true">→</span><span class="sr-only">к</span> Архитектура <span class="arrow" aria-hidden="true">→</span><span class="sr-only">к</span> Результат',
    parProblem: "Проблема",
    parArchitecture: "Архитектура",
    parResult: "Результат",
    tagsAria: "Используемые технологии",
    p1Type: "Геопространственная платформа данных",
    p1Live: "Сайт",
    p1LiveAria: "dclocate.com — живой сайт (открывается в новой вкладке)",
    p1GitHubAria: "Исходный код dclocate.com на GitHub (открывается в новой вкладке)",
    p1ProblemHtml: 'Набор данных <code>.shp</code> размером 221 МБ создавал угрозу узких мест при запросах для интерактивной платформы выбора площадок.',
    p1Architecture: "Конвейер пространственной индексации PostgreSQL/PostGIS, слой кэширования Redis и развёртывание через Docker Compose за Cloudflare.",
    p1Result: "Полный набор данных на 221 МБ отдаётся без узких мест при запросах: чтение из кэша и воспроизводимое развёртывание на периметре сети.",
    p1StatsAria: "dclocate.com кратко",
    p1Stat1: "набор .shp",
    p1Stat2: "пространственный индекс",
    p1Stat3: "слой кэша",
    p2Type: "Высоконагруженный REST-сервис",
    p2Title: "API землетрясений",
    p2Problem: "Клиентам нужен быстрый аутентифицированный доступ к пагинированным сейсмическим лентам без перегрузки источника.",
    p2Architecture: "Бэкенд на Next.js API с OAuth-аутентификацией, кэшированием ответов в Redis, пагинацией и полной документацией Swagger/OpenAPI.",
    p2Result: "Ответы из кэша и самодокументируемый API-контракт, рассчитанный на высокую пропускную способность.",
    p3Type: "ML-конвейер временных рядов",
    p3Title: "LSTM-прогнозист финансовых активов",
    p3GitHubAria: "Исходный код LSTM-прогнозиста на GitHub — YFinance-Analyzer (открывается в новой вкладке)",
    p3Problem: "Чтобы превратить сырую рыночную историю в прогнозы, требовался воспроизводимый конвейер загрузки, обучения и предсказания.",
    p3Architecture: "Прогнозный движок на Python LSTM, потребляющий рыночные данные Yahoo Finance, в паре с аналитическим фронтендом на Next.js.",
    p3Result: "Сквозной workflow для временных рядов, превращающий живые рыночные данные в интерактивные визуальные прогнозы активов.",
    p4Type: "Низкоуровневые и разведывательные лаборатории",
    p4Title: "Системные и security-инструменты",
    p4GitHubAria: "Исходный код сканера портов на GitHub (открывается в новой вкладке)",
    p4Problem: "Основы разведки и учётных реестров лучше всего понимать, создавая примитивы самостоятельно, а не только используя готовые инструменты.",
    p4ArchitectureHtml: "<code>my_blockchain</code> — собственная блокчейн-бухгалтерия на C/Ruby, а также утилиты сетевой разведки и сканирования портов на JavaScript и Bash.",
    p4Result: "Рабочие низкоуровневые инструменты для обнаружения хостов, сканирования портов и сборки реестра — фундамент, который оттачивает мой подход к аудиту и защите продакшн-стеков.",
    tagRecon: "Сетевая разведка",

    // Legacy project keys
    noProjects: "Проекты ещё не добавлены",
    viewOnGithub: "Смотреть на GitHub",
    projectDesc: {
      dclocate: "Многокритериальная система поддержки принятия решений для определения оптимальных локаций дата-центров",
      yfinance: "Инструмент командной строки для получения рыночных данных, обучения LSTM-модели и построения прогнозных графиков",
      portscanner: "Быстрый и лёгкий TCP сканер портов на Node.js. Без внешних зависимостей."
    },

    // Stack
    stackTitle: "Технический стек",
    stackMeta: "04 домена · 29 инструментов",
    stackAria: "Технический стек по доменам",
    stackBackend: "Бэкенд и системы",
    stackFrontend: "Frontend",
    stackData: "Данные и инфраструктура",
    stackSecurity: "Безопасность",
    stackBackendAria: "Технологии бэкенда и систем",
    stackFrontendAria: "Технологии фронтенда",
    stackDataAria: "Технологии данных и инфраструктуры",
    stackSecurityAria: "Навыки и инструменты безопасности",
    codeStack: "Стек кода",
    other: "Другое",
    noData: "Нет данных",

    // Legacy skill keys
    skillsTitle: "Навыки",
    securityTools: "🛡️ Инструменты безопасности",
    webDev: "🌐 Веб-разработка",
    progLangs: "💻 Языки программирования",
    tools: "🔧 Инструменты",

    // Education
    educationTitle: "Образование",
    eduMeta: "Академическая база",
    eduDegreeKicker: "Степень",
    university: "Western Caspian University",
    degree: "Бакалавр компьютерных наук",
    field: "Компьютерные науки",
    eduDegree: "Бакалавр компьютерных наук",
    eduPresent: "Наст. время",
    eduField: "Компьютерные науки",

    // Courses
    coursesTitle: "Курсы",
    coursesMeta: "02 программы",
    course1Title: "Red Team",
    course2Title: "Fullstack веб-разработка",
    course1Name: "Millisec Academy — Red Team",
    course2Name: "Peerstack Academy — Fullstack Веб-Разработка",

    // Certificates
    certificatesTitle: "Сертификаты",
    certsMeta: "07 сертификатов · нажмите для просмотра",
    certsAria: "Галерея сертификатов",
    certArcTitle: "Введение в программную инженерию",
    cert1Foot: 'Уровень I <span aria-hidden="true">·</span> 16 проектов на C',
    cert2Foot: 'Уровень II <span aria-hidden="true">·</span> 25 проектов на C',
    cert3Title: "Введение в fullstack-разработку",
    cert3Foot: "15 проектов на JavaScript",
    cert4Title: "Основы Google Cloud: базовая инфраструктура",
    cert5Title: "Введение в основы кибербезопасности",
    cert6Title: "Реагирование на инциденты и цифровая криминалистика",
    cert7Title: "Скрипты Bash и настройка системы",
    certVerify: "Проверить на Coursera",
    certPreviewAria: "Открыть изображение сертификата «{title}» в новой вкладке",
    certVerifyAria: "Проверить сертификат «{title}» на Coursera (открывается в новой вкладке)",
    certAltTpl: "Сертификат {issuer} — «{title}», выдан Муршуду Азимову",
    certAlt: {
      arc1: "Сертификат Arc 1",
      arc2: "Сертификат Arc 2",
      fullstack: "Сертификат Fullstack",
      googleCloud: "Сертификат Google Cloud",
      ibmCyber: "Сертификат IBM Кибербезопасность",
      ibmIR: "Сертификат IBM Реагирование на инциденты",
      codio: "Сертификат Codio"
    },
    enlargeHint: "нажмите для увеличения",
    imageLoadError: "Не удалось загрузить изображение",
    lightboxLabel: "Просмотр сертификата",
    closeLabel: "Закрыть",

    // Contact + footer
    contactKicker: "Контакты",
    contactTitle: "Есть система, которую нужно запустить или укрепить?",
    contactText: "Я открыт к fullstack- и security-ролям. Быстрее всего связаться по email; кнопка копирует адрес в один клик.",
    copyEmailAria: "Скопировать email {email} в буфер обмена",
    copyLabel: "Копировать",
    copiedLabel: "Скопировано",
    footerNoteText: "Azmvv. Статичный сайт без сборки, размещён на GitHub Pages.",
    backToTop: "Наверх",
    githubProfile: "Профиль GitHub",

    // Toast + palette
    toastCopied: "Скопировано в буфер обмена",
    copyBlocked: "Копирование заблокировано — email: {email}",
    paletteTitle: "azmvv@portfolio: ~ — палитра команд",
    paletteCloseAria: "Закрыть палитру команд",
    paletteSearchLabel: "Поиск команд",
    palettePlaceholder: "введите команду…",
    paletteListAria: "Команды",
    paletteNav: "навигация",
    paletteRun: "запуск",
    paletteClose: "закрыть",
    paletteEmpty: "bash: {query}: команда не найдена. Попробуйте whoami, projects, stack, education, courses, certificates, copy-email или github.",
    cmdWhoamiDesc: "Перейти наверх — био и вступление",
    cmdWhoamiHint: "↑ верх",
    cmdWhoamiKeywords: "about home hero profile bio intro о себе главная профиль вступление",
    cmdProjectsDesc: "Перейти к избранным проектам",
    cmdProjectsHint: "↓ работы",
    cmdProjectsKeywords: "work case studies dclocate earthquake lstm security tooling проекты работы",
    cmdStackDesc: "Перейти к техническому стеку",
    cmdStackHint: "↓ навыки",
    cmdStackKeywords: "skills tools technologies backend frontend data security стек навыки инструменты",
    cmdEducationDesc: "Перейти к образованию и степени",
    cmdEducationHint: "↓ учёба",
    cmdEducationKeywords: "university degree western caspian bachelor computer science academic образование университет степень",
    cmdCoursesDesc: "Перейти к курсам и обучению",
    cmdCoursesHint: "↓ курсы",
    cmdCoursesKeywords: "millisec peerstack red team fullstack web development programs курсы обучение",
    cmdCertificatesDesc: "Перейти к сертификатам и подтверждениям",
    cmdCertificatesHint: "↓ сертификаты",
    cmdCertificatesKeywords: "certs credentials qwasar google cloud ibm codio coursera verify сертификаты подтверждения",
    cmdCopyDesc: "Скопировать email в буфер обмена",
    cmdCopyHint: "копия",
    cmdCopyKeywords: "mail contact email clipboard почта контакт email буфер копировать",
    cmdGithubDesc: "Открыть github.com/Azmvv в новой вкладке",
    cmdGithubHint: "↗ открыть",
    cmdGithubKeywords: "git repos source profile github репозитории исходники профиль"
  },

  az: {
    // Meta & accessibility
    metaTitle: "Azmvv — Fullstack Tərtibatçı və Gənc Penetrasiya Testçisi",
    metaDescription: "Azmvv portfeli — Fullstack Tərtibatçı və Gənc Penetrasiya Testçisi: dayanıqlı veb sistemlər, geofəza backendləri və təhlükəsizlik üçün sərtləşdirilmiş infrastruktur.",
    skipToMain: "Əsas məzmuna keç",
    navAria: "Əsas naviqasiya",
    brandAria: "azmvv@portfolio — yuxarı",
    langLabel: "Dil",
    themeToLight: "İşıq mövzusuna keç",
    themeToDark: "Qaranlıq mövzusuna keç",
    paletteOpenAria: "Əmr palitrasını aç (Ctrl+K)",

    // Navbar
    navHome: "Ana Səhifə",
    navProjects: "Layihələr",
    navSkills: "Bacarıqlar",
    navStack: "Stek",
    navEducation: "Təhsil",
    navCourses: "Kurslar",
    navCertificates: "Sertifikatlar",
    navContact: "Əlaqə",
    themeToggle: "Temanı dəyiş",

    // Hero
    heroGreeting: "Salam, mən",
    heroTitle: "Pentester və Fullstack Veb Developer",
    heroDesc: "Təhlükəsiz və istifadəçi dostu tətbiqlər yaradıram. Kibertəhlükəsizlik və veb inkişaf sahəsində çalışıram.",
    heroRoleHtml: 'Fullstack Tərtibatçı <span class="role-amp">&amp;</span> Gənc Penetrasiya Testçisi',
    heroSummary: "Dayanıqlı veb sistemlər, geofəza backendləri və təhlükəsizlik üçün sərtləşdirilmiş infrastruktur yaradıram. Hücumçu kimi düşünür, mühəndis kimi təhvil verirəm — əvvəl uğursuzluq nöqtələrini xəritələyir, sonra məlumat qatını, API-ni və yerləşdirməni təzyiqə davamlı dizayn edirəm.",
    heroExplore: "Arxitekturaya bax",
    blueprintAria: "Sorğu yolu sxemi: Cloudflare edge, FastAPI və Next.js API, Redis keşi və PostGIS ilə PostgreSQL.",
    bpCaption: "SORĞU YOLU",
    bpEdge: "PERİMETR",
    bpApi: "API",
    bpCache: "KEŞ",
    bpData: "MƏLUMAT",

    // GitHub Stats
    githubStats: "GitHub Statistika",
    repos: "Repolar",
    stars: "Ulduzlar",
    followers: "İzləyicilər",

    // About
    aboutTitle: "Haqqımda",
    aboutText: "Kibertəhlükəsizlik və veb inkişaf sahəsində ixtisaslaşmış həvəsli bir tərtibatçıyam. Təhlükəsiz, istifadəçi dostu tətbiqlər yaratmağı və yeni texnologiyaları öyrənməyi sevirəm.",

    // Live status / telemetry
    statusTitle: "Canlı Telemetriya",
    bakuLocalTime: "Bakı yerli vaxtı",
    statusAvailable: "Fullstack və Təhlükəsizlik rollarına açıqdır",
    statusFocus: "Cari Fokus",
    focus1: "Sistem Arxitekturası",
    focus2: "İş Axınının Avtomatlaşdırılması",
    focus3: "Öz Hostinqində İnfrastruktur",

    // Projects
    projectsTitle: "Seçilmiş Layihələr",
    projectsMetaHtml: 'Problem <span class="arrow" aria-hidden="true">→</span><span class="sr-only">→</span> Arxitektura <span class="arrow" aria-hidden="true">→</span><span class="sr-only">→</span> Nəticə',
    parProblem: "Problem",
    parArchitecture: "Arxitektura",
    parResult: "Nəticə",
    tagsAria: "İstifadə olunan texnologiyalar",
    p1Type: "Geofəza Məlumat Platforması",
    p1Live: "Canlı",
    p1LiveAria: "dclocate.com — canlı sayt (yeni pəncərədə açılır)",
    p1GitHubAria: "dclocate.com mənbə kodu GitHub-da (yeni pəncərədə açılır)",
    p1ProblemHtml: '221 MB-lıq <code>.shp</code> məlumat dəsti interaktiv sahə seçimi platformasında sorğu darboğazları yaradırdı.',
    p1Architecture: "PostgreSQL/PostGIS məkan indeksləmə konveyeri, Redis keş qatı və Cloudflare arxasında Docker Compose yerləşdirməsi.",
    p1Result: "Bütün 221 MB-lıq məlumat dəsti sorğu darboğazları olmadan təqdim olunur — keş əsaslı oxumalar və təkraredilə bilən, edge önündə yerləşdirilmiş qurulum.",
    p1StatsAria: "dclocate.com bir baxışda",
    p1Stat1: ".shp dəsti",
    p1Stat2: "məkan indeksi",
    p1Stat3: "keş qatı",
    p2Type: "Yüksək Ötürməli REST Xidməti",
    p2Title: "Zəlzələ API",
    p2Problem: "Müştərilərə mənbəni yükləmədən səhifələnmiş seysmik lentlərə sürətli, autentifikasiyalı çıxış lazım idi.",
    p2Architecture: "OAuth autentifikasiyası, Redis cavab keşi, səhifələnmiş endpoint-lər və tam Swagger/OpenAPI sənədləşməsi ilə Next.js API backend.",
    p2Result: "Keş əsaslı cavablar və yüksək ötürmə qabiliyyəti üçün qurulmuş özünü sənədləşdirən API müqaviləsi.",
    p3Type: "ML Zaman Seriyası Konveyeri",
    p3Title: "LSTM Maliyyə Aktivi Proqnozlaşdırıcısı",
    p3GitHubAria: "LSTM proqnozlaşdırıcısının mənbə kodu GitHub-da — YFinance-Analyzer (yeni pəncərədə açılır)",
    p3Problem: "Xam bazar tarixçəsini gələcəyə baxan proqnozlara çevirmək üçün təkraredilə bilən yükləmə, öyrətmə və proqnozlaşdırma konveyeri tələb olunurdu.",
    p3Architecture: "Yahoo Finance bazar məlumatlarını qəbul edən Python LSTM proqnoz mühərriki və Next.js analitik frontend.",
    p3Result: "Canlı bazar məlumatlarını interaktiv, vizual aktiv proqnozlarına çevirən başdan-başa zaman seriyası iş axını.",
    p4Type: "Aşağı Səviyyə və Kəşfiyyat Laboratoriyaları",
    p4Title: "Sistem və Təhlükəsizlik Alətləri",
    p4GitHubAria: "Port skaneri utilitinin mənbə kodu GitHub-da (yeni pəncərədə açılır)",
    p4Problem: "Kəşfiyyat və reyestr əsaslarını yalnız hazır alətlərdən istifadə etməklə deyil, primitivləri özün qurmaqla daha yaxşı anlamaq olar.",
    p4ArchitectureHtml: "<code>my_blockchain</code> — C/Ruby ilə yazılmış fərdi blokçeyn reyestri, həmçinin JavaScript və Bash şəbəkə kəşfiyyatı və port skaneri utilitləri.",
    p4Result: "Host aşkarlanması, port skanlanması və reyestr yığılması üçün işlək aşağı səviyyəli alətlər — istehsal stack-lərini audit etmə və sərtləşdirmə bacarığımı kəskinləşdirən təməl.",
    tagRecon: "Şəbəkə Kəşfiyyatı",

    // Legacy project keys
    noProjects: "Hələ layihə əlavə edilməyib",
    viewOnGithub: "GitHub-da bax",
    projectDesc: {
      dclocate: "Data mərkəzləri üçün optimal yerləri müəyyən edən çoxmeyarlı qərar dəstək sistemi",
      yfinance: "Real vaxt bazar məlumatlarını alan, LSTM modeli öyrədən və proqnoz qrafiki yaradan komanda xətti aləti",
      portscanner: "Node.js ilə qurulmuş sürətli və yüngül TCP port skaneri. Xarici asılılıq tələb etmir."
    },

    // Stack
    stackTitle: "Texniki Stek",
    stackMeta: "04 sahə · 29 alət",
    stackAria: "Sahələr üzrə texniki stek",
    stackBackend: "Backend və Sistemlər",
    stackFrontend: "Frontend",
    stackData: "Məlumat və İnfrastruktur",
    stackSecurity: "Təhlükəsizlik",
    stackBackendAria: "Backend və sistem texnologiyaları",
    stackFrontendAria: "Frontend texnologiyaları",
    stackDataAria: "Məlumat və infrastruktur texnologiyaları",
    stackSecurityAria: "Təhlükəsizlik bacarıqları və alətləri",
    codeStack: "Kod Yığını",
    other: "Digər",
    noData: "Məlumat yoxdur",

    // Legacy skill keys
    skillsTitle: "Bacarıqlar",
    securityTools: "🛡️ Təhlükəsizlik Alətləri",
    webDev: "🌐 Veb İnkişaf",
    progLangs: "💻 Proqramlaşdırma Dilləri",
    tools: "🔧 Alətlər",

    // Education
    educationTitle: "Təhsil",
    eduMeta: "Akademik baza",
    eduDegreeKicker: "Dərəcə",
    university: "Western Caspian University",
    degree: "Kompüter Elmləri Bakalavrı",
    field: "Kompüter Elmləri",
    eduDegree: "Kompüter Elmləri Bakalavrı",
    eduPresent: "Hazırda",
    eduField: "Kompüter Elmləri",

    // Courses
    coursesTitle: "Kurslar",
    coursesMeta: "02 proqram",
    course1Title: "Red Team",
    course2Title: "Fullstack Veb İnkişaf",
    course1Name: "Millisec Academy — Red Team",
    course2Name: "Peerstack Academy — Fullstack Veb İnkişaf",

    // Certificates
    certificatesTitle: "Sertifikatlar",
    certsMeta: "07 sertifikat · baxmaq üçün seçin",
    certsAria: "Sertifikat qalereyası",
    certArcTitle: "Proqram Mühəndisliyinə Giriş",
    cert1Foot: 'Səviyyə I <span aria-hidden="true">·</span> C dilində 16 layihə',
    cert2Foot: 'Səviyyə II <span aria-hidden="true">·</span> C dilində 25 layihə',
    cert3Title: "Fullstack İnkişafa Giriş",
    cert3Foot: "JavaScript ilə 15 layihə",
    cert4Title: "Google Cloud Əsasları: Əsas İnfrastruktur",
    cert5Title: "Kibertəhlükəsizliyin Əsaslarına Giriş",
    cert6Title: "İnsidentlərə Cavab və Rəqəmsal Kriminalistika",
    cert7Title: "Bash Skriptləri və Sistem Konfiqurasiyası",
    certVerify: "Coursera-da təsdiqlə",
    certPreviewAria: "{title} sertifikatının şəklini yeni pəncərədə aç",
    certVerifyAria: "{title} sertifikatını Coursera-da təsdiqlə (yeni pəncərədə açılır)",
    certAltTpl: "{issuer} sertifikatı — {title}, Mürşüd Əzimova təqdim edilib",
    certAlt: {
      arc1: "Arc Sertifikat 1",
      arc2: "Arc Sertifikat 2",
      fullstack: "Fullstack Sertifikat",
      googleCloud: "Google Cloud Sertifikat",
      ibmCyber: "IBM Kibertəhlükəsizlik Sertifikat",
      ibmIR: "IBM İnsident Cavab Sertifikat",
      codio: "Codio Sertifikat"
    },
    enlargeHint: "böyütmək üçün klikləyin",
    imageLoadError: "Şəkil yüklənə bilmədi",
    lightboxLabel: "Sertifikat görüntüləyici",
    closeLabel: "Bağla",

    // Contact + footer
    contactKicker: "Əlaqə",
    contactTitle: "Təhvil veriləcək və ya sərtləşdiriləcək bir sisteminiz var?",
    contactText: "Fullstack və təhlükəsizlik rollarına açığam. Ən sürətli əlaqə email ilədir; düymə ünvanı bir kliklə kopyalayır.",
    copyEmailAria: "{email} email ünvanını mübadilə buferinə kopyala",
    copyLabel: "Kopyala",
    copiedLabel: "Kopyalandı",
    footerNoteText: "Azmvv. Statik, buildsiz və GitHub Pages-də yerləşdirilib.",
    backToTop: "Yuxarı",
    githubProfile: "GitHub Profil",

    // Toast + palette
    toastCopied: "Mübadilə buferinə kopyalandı",
    copyBlocked: "Kopyalama bloklandı — email: {email}",
    paletteTitle: "azmvv@portfolio: ~ — əmr palitrası",
    paletteCloseAria: "Əmr palitrasını bağla",
    paletteSearchLabel: "Əmrləri axtar",
    palettePlaceholder: "əmr yazın…",
    paletteListAria: "Əmrlər",
    paletteNav: "hərəkət",
    paletteRun: "işə sal",
    paletteClose: "bağla",
    paletteEmpty: "bash: {query}: əmr tapılmadı. whoami, projects, stack, education, courses, certificates, copy-email və ya github yoxlayın.",
    cmdWhoamiDesc: "Yuxarı keç — bio və giriş",
    cmdWhoamiHint: "↑ yuxarı",
    cmdWhoamiKeywords: "about home hero profile bio intro haqqımda əsas profil giriş",
    cmdProjectsDesc: "Seçilmiş layihələrə keç",
    cmdProjectsHint: "↓ işlər",
    cmdProjectsKeywords: "work case studies dclocate earthquake lstm security tooling layihələr işlər",
    cmdStackDesc: "Texniki stekə keç",
    cmdStackHint: "↓ bacarıqlar",
    cmdStackKeywords: "skills tools technologies backend frontend data security stek bacarıqlar alətlər",
    cmdEducationDesc: "Təhsil və dərəcəyə keç",
    cmdEducationHint: "↓ təhsil",
    cmdEducationKeywords: "university degree western caspian bachelor computer science academic təhsil universitet dərəcə",
    cmdCoursesDesc: "Kurs və təlimlərə keç",
    cmdCoursesHint: "↓ təlim",
    cmdCoursesKeywords: "millisec peerstack red team fullstack web development programs kurslar təlim",
    cmdCertificatesDesc: "Sertifikat və təsdiqlərə keç",
    cmdCertificatesHint: "↓ sertifikatlar",
    cmdCertificatesKeywords: "certs credentials qwasar google cloud ibm codio coursera verify sertifikatlar təsdiq",
    cmdCopyDesc: "Email ünvanını buferə kopyala",
    cmdCopyHint: "kopya",
    cmdCopyKeywords: "mail contact email clipboard poçt əlaqə email bufer kopyala",
    cmdGithubDesc: "github.com/Azmvv yeni pəncərədə aç",
    cmdGithubHint: "↗ aç",
    cmdGithubKeywords: "git repos source profile github repolar mənbə profil"
  }
};

const SUPPORTED_LANGS = ["en", "ru", "az"];

const MONTHS_SHORT = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  ru: ["Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек"],
  az: ["Yan", "Fev", "Mar", "Apr", "May", "İyn", "İyl", "Avq", "Sen", "Okt", "Noy", "Dek"]
};

let currentLang = "en";

function lookup(dict, key) {
  return key.split(".").reduce((val, part) => (val && typeof val === "object" ? val[part] : undefined), dict);
}

function fillVars(template, vars) {
  return template.replace(/\{(\w+)\}/g, (match, name) => (name in vars && vars[name] != null ? vars[name] : match));
}

function t(key, vars) {
  let value = lookup(translations[currentLang], key);
  if (typeof value !== "string") value = lookup(translations.en, key);
  if (typeof value !== "string") return key;

  const copyBtn = typeof document !== "undefined" ? document.getElementById("copy-email") : null;
  const data = Object.assign(
    { email: (copyBtn && copyBtn.dataset.email) || "" },
    vars || {}
  );
  return fillVars(value, data);
}

function getCurrentLang() {
  return currentLang;
}

function formatI18nDate(iso, format) {
  const parts = String(iso || "").split("-").map(Number);
  if (parts.length < 2 || !parts[0] || !parts[1]) return "";
  const [year, month, day] = parts;
  const months = MONTHS_SHORT[currentLang] || MONTHS_SHORT.en;
  const monthLabel = months[month - 1] || "";
  if (format === "day-month-year" && day) {
    return `${String(day).padStart(2, "0")} ${monthLabel} ${year}`;
  }
  return `${monthLabel} ${year}`;
}

function elementVars(el) {
  const vars = {};
  const titleKey = el.getAttribute("data-i18n-arg");
  if (titleKey) vars.title = t(titleKey);
  const issuer = el.getAttribute("data-i18n-issuer");
  if (issuer) vars.issuer = issuer;
  return vars;
}

function updatePageLanguage() {
  const root = document.documentElement;
  root.setAttribute("lang", currentLang);

  // Text content
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });

  // Trusted dictionary markup (inline spans / code)
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.innerHTML = t(el.getAttribute("data-i18n-html"));
  });

  // Accessible labels, alt text, placeholders and meta content
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"), elementVars(el)));
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    el.setAttribute("alt", t(el.getAttribute("data-i18n-alt"), elementVars(el)));
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
  });

  document.querySelectorAll("[data-i18n-content]").forEach((el) => {
    el.setAttribute("content", t(el.getAttribute("data-i18n-content")));
  });

  // Locale-formatted dates
  document.querySelectorAll("time[data-i18n-date]").forEach((el) => {
    const formatted = formatI18nDate(el.getAttribute("datetime"), el.getAttribute("data-i18n-date"));
    if (formatted) el.textContent = formatted;
  });

  // Document title
  const titleEl = document.querySelector("title[data-i18n]");
  if (titleEl) document.title = t(titleEl.getAttribute("data-i18n"));

  // Language switcher state
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle("is-active", active);
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  document.dispatchEvent(new CustomEvent("i18n:change", { detail: { lang: currentLang } }));
}

function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  try {
    localStorage.setItem("lang", lang);
  } catch (e) {
    // localStorage not available (private browsing etc.)
  }
  updatePageLanguage();
}

function initLanguage() {
  let saved = null;
  try {
    saved = localStorage.getItem("lang");
  } catch (e) {
    // localStorage not available
  }
  if (!saved || !translations[saved]) {
    const attr = document.documentElement.getAttribute("lang");
    saved = SUPPORTED_LANGS.includes(attr) ? attr : "en";
  }
  currentLang = saved;
  document.documentElement.setAttribute("lang", currentLang);
  updatePageLanguage();
}
