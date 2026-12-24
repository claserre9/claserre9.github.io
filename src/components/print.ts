// Version imprimée du CV (bouton PDF) : sobre, en noir sur blanc, sur deux pages.
// Elle ne dépend pas du thème choisi à l'écran.

import {Resume} from "./content";
import {each, escapeHtml} from "./html";

const title = (text: string): string => `<h2 class="mb-1.5 text-lg font-bold">${text}</h2>`;

const list = (items: string[]): string => escapeHtml(items.join(", "));

export const renderPrint = (r: Resume): string => `
<div class="space-y-4 font-[Arial,Helvetica,sans-serif] text-sm leading-snug text-black">
    <header>
        <h1 class="text-3xl font-bold">Clifford Laserre</h1>
        <p class="text-base font-medium">${r.role}</p>
        <p class="text-neutral-700">${r.focus}</p>
        <p class="mt-2 border-t border-neutral-300 pt-2 text-xs">claserre9@gmail.com · 514-967-5802 · claserre9.com · github.com/claserre9 · linkedin.com/in/cliffordlaserre</p>
    </header>
    <section>
        ${title(r.ui.profile)}
        ${each(r.summary, (text) => `<p class="mb-1">${escapeHtml(text)}</p>`)}
    </section>
    <section>
        ${title(r.ui.experience)}
        ${each(r.jobs, (job) => `
        <article class="mb-3">
            <div class="flex justify-between gap-4 break-after-avoid"><h3 class="text-base font-semibold">${escapeHtml(job.title)}</h3><p>${job.period}</p></div>
            <p class="text-neutral-700">${escapeHtml(job.company)}</p>
            ${job.note ? `<p class="text-neutral-700">${escapeHtml(job.note)}</p>` : ""}
            <ul class="mt-1 list-disc space-y-0.5 pl-4">${each(job.points, (point) => `<li class="break-inside-avoid">${escapeHtml(point)}</li>`)}</ul>
        </article>`)}
    </section>
    <section>
        ${title(r.ui.projects)}
        <div class="grid grid-cols-2 gap-x-5 gap-y-2">
            ${each(r.projects, (project, i) => `
            <article class="break-inside-avoid ${i === 0 ? "col-span-2" : ""}">
                <div class="flex justify-between gap-3"><h3 class="font-semibold">${escapeHtml(project.name)}</h3><p>${each(project.links, (link) => `<a class="ml-2 underline" href="${link.url}">${link.label}</a>`)}</p></div>
                <p>${escapeHtml(project.description)}</p>
                <p class="text-neutral-700">${list(project.tags)}</p>
            </article>`)}
        </div>
    </section>
    <section>
        ${title(r.ui.skills)}
        <div class="grid grid-cols-2 gap-x-5 gap-y-1.5">
            ${each(r.skills, (group) => `<p class="break-inside-avoid"><strong class="block">${escapeHtml(group.label)}</strong>${list(group.items)}</p>`)}
        </div>
    </section>
    <div class="grid break-inside-avoid grid-cols-2 gap-5">
        <section>
            ${title(r.ui.education)}
            ${each(r.education, (item) => `<p><strong class="block">${item.title}</strong>${item.place}</p>`)}
            <p class="mt-1"><strong class="block">${r.training.label}</strong>${list(r.training.items)}</p>
        </section>
        <section>
            ${title(r.ui.languages)}
            ${each(r.languages, (item) => `<p class="flex justify-between"><strong>${item.name}</strong><span>${item.level}</span></p>`)}
        </section>
    </div>
</div>`;
