import {BaseViewModel} from "./BaseViewModel";
import {getFrenchResume, getEnglishResume, META} from "./resumes";
import {observable} from "knockout";

export default class HomeViewModel extends BaseViewModel {
    public year = observable(new Date().getFullYear());
    // Le thème de départ est choisi dans index.html, avant l'affichage de la page.
    public isDark = observable(document.documentElement.dataset.theme === "clifford-dark");

    constructor(context: PageJS.Context | undefined) {
        super(context);
        const lang = context?.pathname.startsWith("/en") ? "en" : "fr";
        this.template = lang === "en" ? getEnglishResume() : getFrenchResume();
        document.documentElement.lang = lang;
        document.title = META[lang].title;

        this.isDark.subscribe((dark) => {
            document.documentElement.dataset.theme = dark ? "clifford-dark" : "clifford";
            try {
                localStorage.setItem("theme", dark ? "dark" : "light");
            } catch {
                // Stockage bloqué par le navigateur : le thème change quand même.
            }
        });
    }
}
