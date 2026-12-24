// Petites fonctions communes pour produire du HTML.

export const escapeHtml = (text: string): string =>
    text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const each = <T>(items: T[], render: (item: T, index: number) => string): string => items.map(render).join("");
