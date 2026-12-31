// Mise en page du site, avec les composants daisyUI (https://daisyui.com/components/).

import {Group, Job, Project, Resume, URLS} from "./content";
import {each, escapeHtml} from "./html";

const external = `target="_blank" rel="noopener noreferrer"`;

// Thèmes officiels de daisyUI proposés dans le menu. La même liste est activée dans app.css.
export const THEMES = ["light", "dark", "cupcake", "emerald", "nord", "synthwave", "dracula"];

const PATHS = {
    work: `<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>`,
    projects: `<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>`,
    skills: `<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>`,
    contact: `<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>`,
    phone: `<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z"/>`,
    globe: `<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>`,
    palette: `<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2.2-.6-1.6.4-2.8 2-2.8H18a3 3 0 0 0 3-3c0-5.5-4-10-9-10Z"/><path d="M7.5 12h.01M10 8h.01M15 8h.01"/>`,
    download: `<path d="M12 4v11m0 0 4-4m-4 4-4-4M4 19h16"/>`,
    education: `<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11.5V16c3 2.5 9 2.5 12 0v-4.5"/>`,
    check: `<path d="m5 12 5 5 9-10"/>`,
};

const icon = (name: keyof typeof PATHS, size = "size-5"): string =>
    `<svg class="${size} shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[name]}</svg>`;

const sectionTitle = (name: keyof typeof PATHS, text: string): string => `
    <div class="divider divider-start divider-primary mb-8">
        <h2 class="flex items-center gap-3 text-2xl font-bold sm:text-3xl"><span class="text-primary">${icon(name, "size-7")}</span>${text}</h2>
    </div>`;

const sections = (r: Resume): [string, keyof typeof PATHS, string][] => [
    ["experience", "work", r.ui.experience],
    ["projects", "projects", r.ui.projects],
    ["skills", "skills", r.ui.skills],
    ["contact", "contact", r.ui.contact],
];

const renderNavbar = (r: Resume): string => {
    const lang = (code: string, href: string): string =>
        `<a href="${href}" hreflang="${code}" class="btn btn-sm join-item ${r.lang === code ? "btn-primary" : ""}"${r.lang === code ? ' aria-current="page"' : ""}>${code.toUpperCase()}</a>`;
    return `
    <nav class="navbar sticky top-0 z-30 bg-base-100/90 px-4 shadow-sm backdrop-blur sm:px-6" aria-label="${r.ui.menu}">
        <div class="navbar-start"><a href="#top" class="btn btn-ghost px-2 text-lg">Clifford Laserre</a></div>
        <div class="navbar-center hidden lg:flex">
            <ul class="menu menu-horizontal gap-1">
                ${each(sections(r), ([id, name, label]) => `<li><a href="#${id}">${icon(name, "size-4")}${label}</a></li>`)}
            </ul>
        </div>
        <div class="navbar-end gap-2">
            <div class="join" role="group" aria-label="${r.ui.switchLang}">${lang("fr", "/")}${lang("en", "/en/")}</div>
            <div class="dropdown dropdown-end">
                <div tabindex="0" role="button" class="btn btn-ghost btn-sm btn-square" aria-label="${r.ui.theme}" title="${r.ui.theme}">${icon("palette")}</div>
                <ul tabindex="-1" class="menu dropdown-content z-40 mt-3 w-56 rounded-box bg-base-100 p-2 shadow-xl">
                    ${each(THEMES, (theme) => `
                    <li><label>
                        <input type="radio" name="theme" value="${theme}" class="theme-controller radio radio-primary radio-xs" data-bind="checked: theme">
                        <span class="flex-1 capitalize">${theme}</span>
                        <span data-theme="${theme}" class="flex gap-1 rounded-field bg-base-100 p-1.5" aria-hidden="true"><i class="size-2 rounded-full bg-primary"></i><i class="size-2 rounded-full bg-secondary"></i><i class="size-2 rounded-full bg-accent"></i></span>
                    </label></li>`)}
                </ul>
            </div>
        </div>
    </nav>`;
};

const renderHero = (r: Resume): string => `
    <header class="hero bg-base-200">
        <div class="hero-content w-full max-w-6xl flex-col items-center gap-10 px-5 py-14 sm:px-8 lg:flex-row-reverse lg:justify-between lg:py-20">
            <div class="avatar avatar-online">
                <div class="w-40 rounded-full ring-4 ring-primary ring-offset-4 ring-offset-base-200 sm:w-56">
                    <img src="/img/avatar.webp" alt="Clifford Laserre" width="384" height="384">
                </div>
            </div>
            <div class="max-w-2xl text-center lg:text-left">
                <p class="badge badge-success h-auto min-h-6 py-1 font-medium">${r.availability}</p>
                <h1 class="mt-4 text-4xl font-bold sm:text-6xl">Clifford Laserre</h1>
                <p class="mt-3 text-2xl font-semibold text-primary">${r.role}</p>
                <p class="mt-1 opacity-80">${r.focus}</p>
                ${each(r.summary, (text) => `<p class="mt-4 text-left leading-relaxed">${escapeHtml(text)}</p>`)}
                <div class="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
                    <button type="button" class="btn btn-primary" onclick="window.print()">${icon("download")}${r.ui.pdf}</button>
                    <a class="btn btn-outline" href="#contact">${icon("contact")}${r.ui.contact}</a>
                </div>
            </div>
        </div>
    </header>`;

const renderStats = (r: Resume): string => `
    <div class="stats stats-vertical w-full bg-base-100 shadow-lg sm:stats-horizontal">
        ${each(r.stats, (stat, i) => `
        <div class="stat">
            <div class="stat-figure text-primary">${icon((["work", "globe", "projects"] as const)[i], "size-8")}</div>
            <div class="stat-title">${stat.label}</div>
            <div class="stat-value text-primary">${stat.value}</div>
            <div class="stat-desc">${stat.detail}</div>
        </div>`)}
    </div>`;

const renderJob = (job: Job, i: number, last: boolean): string => `
    <li>
        ${i > 0 ? `<hr class="bg-primary">` : ""}
        <div class="timeline-middle"><span class="grid size-9 place-items-center rounded-full bg-primary text-primary-content">${icon("work", "size-4")}</span></div>
        <article class="timeline-end mb-8 ml-3 w-auto justify-self-stretch sm:ml-5">
            <div class="collapse collapse-arrow border border-base-300 bg-base-100 shadow-md">
                <input type="checkbox" aria-label="${escapeHtml(job.title)}" checked>
                <div class="collapse-title pr-12">
                    <span class="badge badge-primary badge-soft">${job.period}</span>
                    <h3 class="mt-2 text-xl font-bold">${escapeHtml(job.title)}</h3>
                    <p class="opacity-80">${escapeHtml(job.company)}</p>
                    ${job.note ? `<p class="text-sm opacity-80">${escapeHtml(job.note)}</p>` : ""}
                    <p class="mt-3 flex flex-wrap gap-1.5">${each(job.tech, (tech) => `<span class="badge badge-outline badge-sm">${tech}</span>`)}</p>
                </div>
                <ul class="collapse-content space-y-2.5">
                    ${each(job.points, (point) => `<li class="flex gap-3"><span class="mt-1 text-success">${icon("check", "size-4")}</span><span>${escapeHtml(point)}</span></li>`)}
                </ul>
            </div>
        </article>
        ${last ? "" : `<hr class="bg-primary">`}
    </li>`;

const host = (url: string): string => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

const renderProject = (project: Project): string => `
    <article class="card min-w-0 bg-base-100 shadow-lg">
        <figure class="px-4 pt-4">
            <div class="mockup-browser min-w-0 w-full border border-base-300 bg-base-200" aria-hidden="true">
                <div class="mockup-browser-toolbar"><div class="input min-w-0 max-w-[calc(100%-4rem)] truncate">${host(project.links[0].url)}</div></div>
                <img src="${project.image}" alt="" width="960" height="654" loading="lazy" class="w-full rounded-none">
            </div>
        </figure>
        <div class="card-body">
            <h3 class="card-title">${escapeHtml(project.name)}</h3>
            <p>${escapeHtml(project.description)}</p>
            <div class="mt-1 flex flex-wrap gap-1.5">${each(project.tags, (tag) => `<span class="badge badge-outline">${tag}</span>`)}</div>
            <div class="card-actions mt-3 justify-end">
                ${each([...project.links].reverse(), (link) => `<a class="btn btn-sm ${link === project.links[0] ? "btn-primary" : "btn-ghost"}" href="${link.url}" ${external} aria-label="${escapeHtml(`${project.name} — ${link.label}`)}">${link.label}</a>`)}
            </div>
        </div>
    </article>`;

const renderTools = (r: Resume): string => `
    <ul class="list mt-8 rounded-box bg-base-100 shadow-lg">
        <li class="p-4 pb-2 text-sm font-semibold opacity-80">${r.ui.tools}</li>
        ${each(r.projects.filter((project) => !project.image), (project) => `
        <li class="list-row items-center">
            <div class="grid size-10 place-items-center rounded-box bg-secondary text-secondary-content">${icon("skills")}</div>
            <div>
                <h3 class="font-bold">${escapeHtml(project.name)}</h3>
                <p class="text-sm opacity-80">${escapeHtml(project.description)}</p>
            </div>
            <div class="flex flex-wrap justify-end gap-2 max-sm:list-col-wrap max-sm:justify-start">${each(project.links, (link) => `<a class="btn btn-soft btn-sm" href="${link.url}" ${external} aria-label="${escapeHtml(`${project.name} — ${link.label}`)}">${link.label}</a>`)}</div>
        </li>`)}
    </ul>`;

const BADGES = ["badge-primary", "badge-secondary", "badge-accent", "badge-info", "badge-success", "badge-warning", "badge-error"];

const renderSkill = (group: Group, i: number, wide: boolean): string => `
    <div class="card card-sm bg-base-100 shadow-md ${wide ? "sm:col-span-2 lg:col-span-3" : ""}">
        <div class="card-body">
            <h3 class="card-title">${escapeHtml(group.label)}</h3>
            <div class="flex flex-wrap gap-2">${each(group.items, (item) => `<span class="badge ${BADGES[i % BADGES.length]} h-auto min-h-6 py-0.5">${escapeHtml(item)}</span>`)}</div>
        </div>
    </div>`;

const renderEducation = (r: Resume): string => `
    <div class="grid gap-6 lg:grid-cols-3">
        ${each(r.education, (item) => `
        <div class="card bg-primary text-primary-content shadow-lg">
            <div class="card-body">
                ${icon("education", "size-8")}
                <h3 class="card-title">${item.title}</h3>
                <p>${item.place}</p>
            </div>
        </div>`)}
        <div class="card bg-base-100 shadow-lg">
            <div class="card-body">
                <h3 class="card-title">${r.training.label}</h3>
                <ul class="space-y-2">${each(r.training.items, (item) => `<li class="flex gap-2"><span class="text-success">${icon("check")}</span>${escapeHtml(item)}</li>`)}</ul>
            </div>
        </div>
        <div class="card bg-base-100 shadow-lg">
            <div class="card-body">
                <h3 class="card-title">${r.ui.languages}</h3>
                <ul class="space-y-3">${each(r.languages, (item, i) => `<li class="flex flex-wrap items-center justify-between gap-2"><span class="font-semibold">${item.name}</span><span class="badge ${i === 0 ? "badge-success" : "badge-info"} h-auto min-h-6">${item.level}</span></li>`)}</ul>
            </div>
        </div>
    </div>`;

const renderContact = (r: Resume): string => {
    const portfolio = r.lang === "fr" ? URLS.portfolio : `${URLS.portfolio}/en`;
    const links: [string, keyof typeof PATHS, string][] = [
        ["mailto:claserre9@gmail.com", "contact", "claserre9@gmail.com"],
        ["tel:+15149675802", "phone", "514-967-5802"],
        [portfolio, "globe", "claserre9.com"],
        [URLS.linkedin, "work", "LinkedIn"],
        [URLS.github, "skills", "GitHub"],
    ];
    return `
    <footer id="contact" class="footer footer-center grid-flow-row grid-cols-1 scroll-mt-20 gap-6 bg-neutral p-10 pb-28 text-neutral-content lg:pb-10">
        <h2 class="text-2xl font-bold">${r.ui.contact}</h2>
        <address class="flex flex-wrap justify-center gap-3 not-italic">
            ${each(links, ([href, name, label], i) => `<a class="btn ${i === 0 ? "btn-primary" : ""}" href="${href}"${href.startsWith("http") ? ` ${external}` : ""}>${icon(name)}${label}</a>`)}
        </address>
        <p class="block max-w-full">© <span data-bind="text: year"></span> Clifford Laserre · ${r.ui.references}</p>
    </footer>`;
};

// Barre de navigation en bas de l'écran, sur téléphone et tablette.
const renderDock = (r: Resume): string => `
    <nav class="dock z-30 lg:hidden" aria-label="${r.ui.menu}">
        ${each(sections(r), ([id, name, label]) => `<a href="#${id}">${icon(name)}<span class="dock-label">${label}</span></a>`)}
    </nav>`;

export const renderScreen = (r: Resume): string => `
<div id="top" class="min-h-screen bg-base-200 print:hidden">
    ${renderNavbar(r)}
    ${renderHero(r)}
    <main class="mx-auto max-w-6xl space-y-16 px-5 pb-20 sm:px-8">
        ${renderStats(r)}
        <section id="experience" class="scroll-mt-20">
            ${sectionTitle("work", r.ui.experience)}
            <ul class="timeline timeline-vertical timeline-compact timeline-snap-icon">
                ${each(r.jobs, (job, i) => renderJob(job, i, i === r.jobs.length - 1))}
            </ul>
        </section>
        <section id="projects" class="scroll-mt-20">
            ${sectionTitle("projects", r.ui.projects)}
            <div class="grid grid-cols-1 gap-8 md:grid-cols-2">${each(r.projects.filter((project) => project.image), renderProject)}</div>
            ${renderTools(r)}
        </section>
        <section id="skills" class="scroll-mt-20">
            ${sectionTitle("skills", r.ui.skills)}
            <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">${each(r.skills, (group, i) => renderSkill(group, i, i === r.skills.length - 1))}</div>
        </section>
        <section id="education" class="scroll-mt-20">
            ${sectionTitle("education", r.ui.education)}
            ${renderEducation(r)}
        </section>
    </main>
    ${renderContact(r)}
    ${renderDock(r)}
</div>`;
