import {BaseViewModel} from "./BaseViewModel";
import {en, fr, META} from "./content";
import {renderPrint} from "./print";
import {renderScreen} from "./screen";
import {observable} from "knockout";

const prefersDark = (): boolean => matchMedia("(prefers-color-scheme: dark)").matches;

export default class HomeViewModel extends BaseViewModel {
    public year = observable(new Date().getFullYear());
    // Le thème enregistré est appliqué dans index.html, avant l'affichage de la page.
    public theme = observable(document.documentElement.dataset.theme ?? (prefersDark() ? "dark" : "light"));

    constructor(context: PageJS.Context | undefined) {
        super(context);
        const resume = context?.pathname.startsWith("/en") ? en : fr;
        this.template = `${renderScreen(resume)}<div class="hidden print:block">${renderPrint(resume)}</div>`;
        document.documentElement.lang = resume.lang;
        document.title = META[resume.lang].title;

        this.theme.subscribe((theme) => {
            document.documentElement.dataset.theme = theme;
            try {
                localStorage.setItem("theme", theme);
            } catch {
                // Stockage bloqué par le navigateur : le thème change quand même.
            }
        });
    }
}
