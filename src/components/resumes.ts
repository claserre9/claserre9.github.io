// Contenu et mise en page du CV.
// Pour mettre le CV à jour, modifier seulement les objets `fr` et `en`.

interface Link { label: string; url: string }
interface Job { title: string; company: string; period: string; note?: string; points: string[] }
interface Project { name: string; description: string; tags: string[]; links: Link[] }
interface Group { label: string; items: string[] }

interface Resume {
    lang: "fr" | "en";
    role: string;
    focus: string;
    availability: string;
    summary: string[];
    jobs: Job[];
    projects: Project[];
    skills: Group[];
    education: { title: string; place: string }[];
    training: { label: string; items: string[] };
    languages: { name: string; level: string }[];
    ui: {
        profile: string; experience: string; projects: string; skills: string; education: string;
        languages: string; contact: string; pdf: string; theme: string; switchLang: string; references: string;
    };
}

const URLS = {
    portfolio: "https://claserre9.com",
    github: "https://github.com/claserre9",
    linkedin: "https://linkedin.com/in/cliffordlaserre",
    scanner: "https://chromewebstore.google.com/detail/knockout-js-scanner/dhhijgihdocnghjfbpbalcpcohfhlgij",
};

const repo = (name: string): string => `${URLS.github}/${name}`;

const fr: Resume = {
    lang: "fr",
    role: "Développeur full stack",
    focus: "PHP / Symfony · Python / Django · TypeScript",
    availability: "Disponible · Montréal, hybride ou à distance",
    summary: [
        "Développeur full stack avec 7 ans d’expérience, spécialisé en PHP et Symfony, avec un faible pour le backend. Chez Valnet, j’ai participé pendant cinq ans à la conception, à l’optimisation et à la maintenance de sites accueillant plus de 10 millions de visiteurs par mois.",
        "Ma maîtrise de l’écosystème Symfony (Doctrine ORM, architecture MVC, API REST) est complétée par une solide expérience en Python/Django et Node.js. Je privilégie les revues de code rigoureuses, les tests automatisés et une documentation claire. J’utilise aussi Claude Code et Codex, branchés par MCP sur Jira et YouTrack, pour documenter les tickets et écrire des tests.",
    ],
    jobs: [
        {
            title: "Développeur full stack",
            company: "Valnet Inc. — Montréal, QC",
            period: "Mai 2021 – Août 2026",
            points: [
                "Développement de sites web sous PHP/Symfony accueillant plus de 10 millions de visiteurs par mois, et du CMS interne utilisé par les équipes éditoriales : backend en PHP/Slim, frontend en Knockout.js et TypeScript.",
                "Implémentation de la gestion des pages statiques : création dans le CMS et synchronisation vers les sites web.",
                "Développement d’une interface de gestion des vidéos permettant aux rédacteurs d’insérer une ou plusieurs vidéos dans leurs articles ; contribution à l’intégration de contenus embarqués (embeds).",
                "Implémentation des mécanismes de génération des sitemaps au fil de l’ajout de contenus sur les sites web.",
                "Développement d’une bibliothèque JavaScript de suivi des clics, avec transmission des événements à un serveur dédié, dans le cadre d’une solution interne destinée à remplacer Google Analytics.",
                "Création d’utilitaires internes en Knockout.js, notamment des fonctionnalités de glisser-déposer pour les interfaces du CMS.",
                "Maintenance et refactorisation du code pour améliorer les performances et les pratiques de développement ; optimisation du cache Redis et des requêtes MySQL.",
                "Intégration de tests unitaires et d’intégration PHPUnit aux pipelines de déploiement pour fiabiliser les mises en production.",
                "Diagnostic des erreurs en production à partir des journaux Grafana, correction et documentation de la cause.",
            ],
        },
        {
            title: "Technicien en Administration - Intelligence d’affaires",
            company: "CIUSSS du Centre-Sud-de-l’Île-de-Montréal — Montréal, QC",
            period: "Janv. 2020 – Mai 2021",
            points: [
                "Automatisation de l’extraction et de la transmission quotidiennes de données clés au ministère de la Santé, selon les exigences de soumission établies.",
                "Automatisation de la production de tableaux de bord sur la présence du personnel soignant dans les milieux de vie, notamment les préposés aux bénéficiaires et le personnel infirmier.",
                "Développement de formulaires web avec Django pour la collecte de données liées à la COVID-19.",
                "Contribution à la conception d’une base de données dédiée à la gestion des plaintes en ressources humaines ; conception de bases de données internes sous Microsoft Access.",
                "Développement de scripts Python pour l’importation et la transformation des données, et de macros Excel pour simplifier les tâches quotidiennes des utilisateurs.",
                "Conception de tableaux de bord Power BI pour plusieurs départements, en collaboration avec les équipes métier pour définir des indicateurs utiles à la prise de décision.",
                "Optimisation de requêtes SQL Server complexes pour accélérer la génération des rapports sur des volumes de données importants.",
            ],
        },
        {
            title: "Développeur full stack indépendant",
            company: "Appanoo Labs — Montréal, QC",
            period: "Nov. 2018 – Juin 2021",
            note: "Mandats réalisés en parallèle des études, puis du poste au CIUSSS",
            points: [
                "Participation aux échanges avec les clients pour recueillir leurs besoins, préciser les fonctionnalités attendues et définir les spécifications des applications.",
                "Intégration de maquettes en interfaces web avec React, en respectant le design et les interactions prévus.",
                "Contribution au développement d’API REST avec Django et Django REST Framework ou Express (Node.js), selon les projets.",
                "Participation au déploiement des applications sur Heroku.",
            ],
        },
    ],
    projects: [
        {
            name: "Lumen Market",
            description: "Boutique en ligne complète, du catalogue au paiement : panier conservé entre deux visites, comptes avec activation par e-mail, commande sans compte et paiement Stripe confirmé par un webhook signé. 110 tests. Projet personnel pour approfondir Django, réalisé avec l’aide d’une IA.",
            tags: ["Django", "Stripe", "Bootstrap", "Docker"],
            links: [{ label: "Démo", url: "https://django-shop.claserre9.com" }, { label: "Code", url: repo("django-shop") }],
        },
        {
            name: "NET & CO.",
            description: "Site d’une entreprise d’entretien ménager résidentiel et commercial de la région de Mascouche, avec pages de services et demande de soumission protégée contre les abus.",
            tags: ["Symfony", "Twig", "Tailwind CSS", "Doctrine", "Docker"],
            links: [{ label: "netetco.ca", url: "https://netetco.ca" }],
        },
        {
            name: "claserre9.com",
            description: "Portfolio bilingue qui présente mes projets, mon expertise et mon parcours. Autohébergé avec Docker, Caddy et Cloudflare.",
            tags: ["Symfony", "Stimulus", "daisyUI", "Docker"],
            links: [{ label: "Visiter", url: URLS.portfolio }],
        },
        {
            name: "Quiz Math",
            description: "Jeu de calcul pour enfants : exercices variés, profils locaux et entraînement adaptatif ciblant les difficultés. Tests unitaires et de bout en bout.",
            tags: ["TypeScript", "Knockout.js", "Vite", "Playwright"],
            links: [{ label: "Jouer", url: "https://claserre9.github.io/vite-quiz-game/" }, { label: "Code", url: repo("vite-quiz-game") }],
        },
        {
            name: "Slim + Doctrine",
            description: "Socle PHP pour démarrer une API avec Slim 4, Doctrine, injection de dépendances, migrations, validation et Docker.",
            tags: ["PHP", "Slim", "Doctrine", "Docker"],
            links: [{ label: "Code", url: repo("slim-doctrine-framework") }],
        },
        {
            name: "Knockout JS Scanner",
            description: "Extension Chrome qui affiche dans les DevTools les données Knockout.js liées à l’élément sélectionné, pour accélérer le débogage.",
            tags: ["TypeScript", "Chrome Extension"],
            links: [{ label: "Chrome Web Store", url: URLS.scanner }, { label: "Code", url: repo("ko-scanner") }],
        },
        {
            name: "WakaTime Stats",
            description: "Outil PHP en ligne de commande qui met à jour les statistiques de programmation d’un README GitHub, via GitHub Actions.",
            tags: ["PHP", "GitHub Actions", "API REST"],
            links: [{ label: "Code", url: repo("wakatime-stats") }],
        },
    ],
    skills: [
        { label: "Langages", items: ["PHP", "TypeScript", "JavaScript", "Python", "SQL"] },
        { label: "Backend", items: ["Symfony", "Doctrine ORM", "Slim", "Django", "Node.js", "REST / OpenAPI"] },
        { label: "Frontend", items: ["React", "Knockout.js", "Twig", "Tailwind CSS", "Vite", "Webpack"] },
        { label: "Bases de données", items: ["MySQL", "PostgreSQL", "SQL Server", "Redis", "MongoDB"] },
        { label: "DevOps et qualité", items: ["Docker", "GitHub Actions", "Jenkins", "Git", "Linux", "PHPUnit", "Grafana", "AWS (S3, EC2 — connaissances personnelles)"] },
        { label: "Pratiques", items: ["Architecture logicielle", "Revue de code", "TDD", "Sécurité applicative (JWT, contrôle d’accès)", "Agile / Scrum", "Jira, YouTrack"] },
        { label: "IA appliquée au développement", items: ["Claude Code", "Codex", "Cursor", "Serveurs MCP"] },
    ],
    education: [{ title: "DEC en Techniques de l’informatique", place: "Collège de Rosemont, Montréal · 2017 – 2020" }],
    training: { label: "Formations SymfonyCasts · 2021", items: ["Symfony 5 Fundamentals", "Doctrine, Symfony & the Database", "Symfony Form Themes"] },
    languages: [{ name: "Français", level: "Langue maternelle" }, { name: "Anglais", level: "Professionnel courant" }],
    ui: {
        profile: "Profil", experience: "Expérience professionnelle", projects: "Projets", skills: "Compétences",
        education: "Formation", languages: "Langues", contact: "Coordonnées", pdf: "Télécharger en PDF",
        theme: "Changer de thème", switchLang: "Langue", references: "Références disponibles sur demande.",
    },
};

const en: Resume = {
    lang: "en",
    role: "Full Stack Developer",
    focus: "PHP / Symfony · Python / Django · TypeScript",
    availability: "Available · Montreal, hybrid or remote",
    summary: [
        "Full stack developer with 7 years of experience, specializing in PHP and Symfony, with a particular focus on the backend. At Valnet, I spent five years helping design, optimize and maintain websites serving more than 10 million visitors per month.",
        "My strong command of the Symfony ecosystem (Doctrine ORM, MVC architecture, REST APIs) is complemented by solid experience with Python/Django and Node.js. I value thorough code reviews, automated testing and clear documentation. I also use Claude Code and Codex, connected through MCP to Jira and YouTrack, to document tickets and write tests.",
    ],
    jobs: [
        {
            title: "Full Stack Developer",
            company: "Valnet Inc. — Montreal, QC",
            period: "May 2021 – Aug. 2026",
            points: [
                "Developed websites built with PHP/Symfony serving more than 10 million visitors per month, alongside the internal CMS used by editorial teams, with a PHP/Slim backend and a Knockout.js and TypeScript frontend.",
                "Implemented static page management, from page creation in the CMS to synchronization with the websites.",
                "Built a video management interface enabling writers to insert one or more videos into their articles; contributed to support for embedded content.",
                "Implemented sitemap generation mechanisms to incorporate newly added website content.",
                "Developed a JavaScript click-tracking library that sends events to a dedicated server, as part of an internal solution intended to replace Google Analytics.",
                "Created internal Knockout.js utilities, including drag-and-drop functionality for CMS interfaces.",
                "Maintained and refactored code to improve performance and development practices; optimized Redis caching and MySQL queries.",
                "Integrated PHPUnit unit and integration tests into deployment pipelines to improve release reliability.",
                "Diagnosed production errors from Grafana logs, fixed them, and documented the root cause.",
            ],
        },
        {
            title: "Administrative Technician - Business Intelligence",
            company: "CIUSSS du Centre-Sud-de-l’Île-de-Montréal — Montreal, QC",
            period: "Jan. 2020 – May 2021",
            points: [
                "Automated the daily extraction and submission of key data to the Ministry of Health, following established reporting requirements.",
                "Automated the production of dashboards tracking healthcare staff presence in residential care settings, including personal care attendants and nursing staff.",
                "Developed web forms with Django to collect COVID-19 data.",
                "Contributed to the design of a database for managing human resources complaints; designed internal databases with Microsoft Access.",
                "Developed Python scripts for data import and transformation, and Excel macros to simplify users’ daily tasks.",
                "Designed Power BI dashboards for multiple departments, working with business teams to define metrics that support decision-making.",
                "Optimized complex SQL Server queries to speed up report generation on large data volumes.",
            ],
        },
        {
            title: "Independent Full Stack Developer",
            company: "Appanoo Labs — Montreal, QC",
            period: "Nov. 2018 – June 2021",
            note: "Freelance projects completed alongside studies and later the CIUSSS role",
            points: [
                "Participated in client discussions to gather requirements, clarify expected features, and define application specifications.",
                "Translated mockups into React web interfaces, following the intended design and interactions.",
                "Contributed to REST API development using Django and Django REST Framework or Express (Node.js), depending on the project.",
                "Participated in application deployment on Heroku.",
            ],
        },
    ],
    projects: [
        {
            name: "Lumen Market",
            description: "A complete online store, from catalog to payment: cart saved between visits, accounts with email activation, guest checkout, and Stripe payments confirmed by a signed webhook. 110 tests. A personal project to go deeper into Django, built with AI assistance.",
            tags: ["Django", "Stripe", "Bootstrap", "Docker"],
            links: [{ label: "Demo", url: "https://django-shop.claserre9.com" }, { label: "Code", url: repo("django-shop") }],
        },
        {
            name: "NET & CO.",
            description: "Website for a residential and commercial cleaning company in the Mascouche area, with service pages and a quote request form protected against abuse.",
            tags: ["Symfony", "Twig", "Tailwind CSS", "Doctrine", "Docker"],
            links: [{ label: "netetco.ca", url: "https://netetco.ca" }],
        },
        {
            name: "claserre9.com",
            description: "Bilingual portfolio presenting my projects, expertise and career. Self-hosted with Docker, Caddy and Cloudflare.",
            tags: ["Symfony", "Stimulus", "daisyUI", "Docker"],
            links: [{ label: "Visit", url: `${URLS.portfolio}/en` }],
        },
        {
            name: "Quiz Math",
            description: "A French-language math practice game for children: varied exercises, local profiles and adaptive practice targeting difficulties. Unit and end-to-end tests.",
            tags: ["TypeScript", "Knockout.js", "Vite", "Playwright"],
            links: [{ label: "Play", url: "https://claserre9.github.io/vite-quiz-game/" }, { label: "Code", url: repo("vite-quiz-game") }],
        },
        {
            name: "Slim + Doctrine",
            description: "A PHP foundation for building APIs with Slim 4, Doctrine, dependency injection, migrations, validation and Docker.",
            tags: ["PHP", "Slim", "Doctrine", "Docker"],
            links: [{ label: "Code", url: repo("slim-doctrine-framework") }],
        },
        {
            name: "Knockout JS Scanner",
            description: "A Chrome extension that shows the Knockout.js data bound to the selected element in DevTools, speeding up debugging.",
            tags: ["TypeScript", "Chrome Extension"],
            links: [{ label: "Chrome Web Store", url: URLS.scanner }, { label: "Code", url: repo("ko-scanner") }],
        },
        {
            name: "WakaTime Stats",
            description: "A PHP command-line tool that keeps the coding stats in a GitHub README up to date through GitHub Actions.",
            tags: ["PHP", "GitHub Actions", "REST API"],
            links: [{ label: "Code", url: repo("wakatime-stats") }],
        },
    ],
    skills: [
        { label: "Languages", items: ["PHP", "TypeScript", "JavaScript", "Python", "SQL"] },
        { label: "Backend", items: ["Symfony", "Doctrine ORM", "Slim", "Django", "Node.js", "REST / OpenAPI"] },
        { label: "Frontend", items: ["React", "Knockout.js", "Twig", "Tailwind CSS", "Vite", "Webpack"] },
        { label: "Databases", items: ["MySQL", "PostgreSQL", "SQL Server", "Redis", "MongoDB"] },
        { label: "DevOps & quality", items: ["Docker", "GitHub Actions", "Jenkins", "Git", "Linux", "PHPUnit", "Grafana", "AWS (S3, EC2 — personal knowledge)"] },
        { label: "Practices", items: ["Software architecture", "Code review", "TDD", "Application security (JWT, access control)", "Agile / Scrum", "Jira, YouTrack"] },
        { label: "AI-assisted development", items: ["Claude Code", "Codex", "Cursor", "MCP servers"] },
    ],
    education: [{ title: "DEC, Computer Science Technology", place: "Collège de Rosemont, Montreal · 2017 – 2020" }],
    training: { label: "SymfonyCasts courses · 2021", items: ["Symfony 5 Fundamentals", "Doctrine, Symfony & the Database", "Symfony Form Themes"] },
    languages: [{ name: "French", level: "Native speaker" }, { name: "English", level: "Professional working proficiency" }],
    ui: {
        profile: "Profile", experience: "Work experience", projects: "Projects", skills: "Skills",
        education: "Education", languages: "Languages", contact: "Contact", pdf: "Download as PDF",
        theme: "Change theme", switchLang: "Language", references: "References available upon request.",
    },
};

// ── Mise en page (classes daisyUI et Tailwind) ──

const escapeHtml = (text: string): string =>
    text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const each = <T>(items: T[], render: (item: T) => string): string => items.map(render).join("");

const external = `target="_blank" rel="noopener noreferrer"`;

const sectionTitle = (text: string): string =>
    `<h2 class="text-xl font-bold tracking-tight print:text-lg">${text}</h2>`;

const badges = (items: string[]): string => `
    <ul class="flex flex-wrap gap-1.5 print:gap-x-2 print:gap-y-0">
        ${each(items, (item) => `<li class="badge badge-soft h-auto min-h-6 py-0.5 text-left print:badge-ghost print:min-h-0 print:border-0 print:bg-transparent print:p-0 print:not-last:after:-ml-2 print:not-last:after:content-[',']">${escapeHtml(item)}</li>`)}
    </ul>`;

const renderHeader = (r: Resume): string => {
    const langLink = (lang: "fr" | "en", href: string, label: string): string =>
        `<a href="${href}" lang="${lang}" hreflang="${lang}" class="btn btn-sm join-item ${r.lang === lang ? "btn-primary" : "btn-ghost text-neutral-content hover:text-base-content"}"${r.lang === lang ? ' aria-current="page"' : ""}>${label}</a>`;
    const contacts: [string, string][] = [
        ["mailto:claserre9@gmail.com", "claserre9@gmail.com"],
        ["tel:+15149675802", "514-967-5802"],
        [r.lang === "fr" ? URLS.portfolio : `${URLS.portfolio}/en`, "claserre9.com"],
        [URLS.github, "github.com/claserre9"],
        [URLS.linkedin, "linkedin.com/in/cliffordlaserre"],
    ];
    return `
    <header class="bg-neutral text-neutral-content print:bg-transparent print:text-base-content">
        <div class="mx-auto max-w-6xl px-5 pb-10 sm:px-8 print:max-w-none print:p-0">
            <div class="navbar min-h-0 justify-end gap-3 px-0 py-4 print:hidden">
                <nav class="join" aria-label="${r.ui.switchLang}">
                    ${langLink("fr", "/", "Français")}${langLink("en", "/en/", "English")}
                </nav>
                <label class="btn btn-ghost btn-sm btn-square text-neutral-content hover:text-base-content swap swap-rotate" title="${r.ui.theme}">
                    <input type="checkbox" aria-label="${r.ui.theme}" data-bind="checked: isDark">
                    <svg class="swap-off size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>
                    <svg class="swap-on size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></svg>
                </label>
            </div>
            <div class="flex flex-col gap-7 pt-4 lg:flex-row lg:items-end lg:justify-between print:gap-2 print:pt-0">
                <div>
                    <p class="badge badge-primary mb-5 h-auto min-h-6 py-1 font-medium print:hidden">${r.availability}</p>
                    <h1 class="text-4xl font-bold tracking-tight text-balance sm:text-6xl print:text-3xl">Clifford Laserre</h1>
                    <p class="mt-3 text-xl font-medium print:mt-0 print:text-base">${r.role}</p>
                    <p class="mt-1 opacity-80 print:text-sm">${r.focus}</p>
                </div>
                <button type="button" class="btn btn-primary self-start lg:self-auto print:hidden" onclick="window.print()">${r.ui.pdf}</button>
            </div>
            <address class="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-current/20 pt-5 text-sm not-italic print:mt-2 print:gap-x-4 print:gap-y-0 print:pt-2 print:text-xs" aria-label="${r.ui.contact}">
                ${each(contacts, ([href, label]) => `<a class="link link-hover" href="${href}"${href.startsWith("http") ? ` ${external}` : ""}>${label}</a>`)}
            </address>
        </div>
    </header>`;
};

const renderJobs = (r: Resume): string => `
    <section aria-label="${r.ui.experience}">
        ${sectionTitle(r.ui.experience)}
        <ul class="timeline timeline-vertical timeline-compact timeline-snap-icon mt-5 print:mt-2 print:block">
            ${r.jobs.map((job, i) => `
            <li class="print:mb-3 print:block">
                ${i > 0 ? `<hr class="bg-base-300 print:hidden">` : ""}
                <div class="timeline-middle print:hidden"><span class="block size-3 rounded-full bg-secondary"></span></div>
                <article class="timeline-end mb-10 ml-4 w-auto justify-self-stretch print:m-0">
                    <div class="flex flex-wrap items-baseline justify-between gap-x-4 print:break-after-avoid">
                        <h3 class="text-lg font-semibold print:text-base">${job.title}</h3>
                        <p class="text-sm font-medium text-secondary">${job.period}</p>
                    </div>
                    <p class="font-medium opacity-80 print:text-sm">${job.company}</p>
                    ${job.note ? `<p class="text-sm opacity-80">${job.note}</p>` : ""}
                    <ul class="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-secondary print:mt-1 print:space-y-0.5 print:text-sm print:leading-snug">
                        ${each(job.points, (point) => `<li class="print:break-inside-avoid">${escapeHtml(point)}</li>`)}
                    </ul>
                </article>
                ${i < r.jobs.length - 1 ? `<hr class="bg-base-300 print:hidden">` : ""}
            </li>`).join("")}
        </ul>
    </section>`;

const renderProjects = (r: Resume): string => `
    <section aria-label="${r.ui.projects}">
        ${sectionTitle(r.ui.projects)}
        <div class="mt-5 grid gap-4 sm:grid-cols-2 print:mt-2 print:grid-cols-2 print:gap-x-5 print:gap-y-2">
            ${r.projects.map((project, i) => `
            <article class="card card-border border-base-300 bg-base-100 print:break-inside-avoid print:border-0 ${i === 0 ? "sm:col-span-2 print:col-span-2" : ""}">
                <div class="card-body gap-3 p-5 print:gap-0.5 print:p-0">
                    <div class="flex flex-wrap items-baseline justify-between gap-x-4">
                        <h3 class="card-title text-lg print:text-base">${escapeHtml(project.name)}</h3>
                        <div class="flex gap-4 text-sm">
                            ${each(project.links, (link) => `<a class="link font-medium" href="${link.url}" ${external} aria-label="${escapeHtml(`${project.name} — ${link.label}`)}">${link.label}</a>`)}
                        </div>
                    </div>
                    <p class="text-sm leading-relaxed print:leading-snug">${escapeHtml(project.description)}</p>
                    ${badges(project.tags)}
                </div>
            </article>`).join("")}
        </div>
    </section>`;

const renderAside = (r: Resume): string => `
    <aside class="space-y-10 print:space-y-3">
        <section aria-label="${r.ui.skills}">
            ${sectionTitle(r.ui.skills)}
            <div class="mt-5 space-y-5 print:mt-2 print:grid print:grid-cols-2 print:gap-x-5 print:gap-y-1.5 print:space-y-0">
                ${each(r.skills, (group) => `
                <div class="print:break-inside-avoid">
                    <h3 class="mb-2 text-sm font-semibold print:mb-0">${group.label}</h3>
                    ${badges(group.items)}
                </div>`)}
            </div>
        </section>
        <div class="space-y-10 print:grid print:grid-cols-2 print:gap-5 print:space-y-0 print:break-inside-avoid">
            <section aria-label="${r.ui.education}">
                ${sectionTitle(r.ui.education)}
                ${each(r.education, (item) => `
                <h3 class="mt-4 font-semibold print:mt-1 print:text-sm">${item.title}</h3>
                <p class="text-sm opacity-80">${item.place}</p>`)}
                <h3 class="mt-4 text-sm font-semibold print:mt-1">${r.training.label}</h3>
                <ul class="mt-1 space-y-0.5 text-sm opacity-80 print:text-xs">
                    ${each(r.training.items, (item) => `<li>${escapeHtml(item)}</li>`)}
                </ul>
            </section>
            <section aria-label="${r.ui.languages}">
                ${sectionTitle(r.ui.languages)}
                <dl class="mt-4 space-y-2 print:mt-1 print:space-y-0">
                    ${each(r.languages, (item) => `
                    <div class="flex flex-wrap justify-between gap-x-3 text-sm"><dt class="font-semibold">${item.name}</dt><dd class="opacity-80">${item.level}</dd></div>`)}
                </dl>
            </section>
        </div>
    </aside>`;

const renderResume = (r: Resume): string => `
    ${renderHeader(r)}
    <main class="mx-auto grid max-w-6xl gap-x-14 gap-y-12 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(0,1fr)_18rem] print:block print:max-w-none print:space-y-4 print:p-0 print:pt-3">
        <div class="space-y-12 print:space-y-4">
            <section aria-label="${r.ui.profile}">
                ${sectionTitle(r.ui.profile)}
                <div class="mt-4 max-w-prose space-y-3 text-lg leading-relaxed print:mt-1 print:max-w-none print:space-y-1 print:text-sm print:leading-snug">
                    ${each(r.summary, (text) => `<p>${text}</p>`)}
                </div>
            </section>
            ${renderJobs(r)}
            ${renderProjects(r)}
        </div>
        ${renderAside(r)}
    </main>
    <footer class="footer footer-center border-t border-base-300 p-6 text-sm print:hidden">
        <p>© <span data-bind="text: year"></span> Clifford Laserre · ${r.ui.references}</p>
    </footer>`;

export const getFrenchResume = (): string => renderResume(fr);
export const getEnglishResume = (): string => renderResume(en);

// Titre et description de chaque page, utilisés aussi au moment de la construction.
export const META = {
    fr: {
        title: "Clifford Laserre — Développeur full stack",
        description: "CV de Clifford Laserre, développeur full stack à Montréal : PHP/Symfony, Python/Django et TypeScript.",
    },
    en: {
        title: "Clifford Laserre — Full Stack Developer",
        description: "Resume of Clifford Laserre, full stack developer in Montreal: PHP/Symfony, Python/Django and TypeScript.",
    },
};
