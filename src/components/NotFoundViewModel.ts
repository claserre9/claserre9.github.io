import {BaseViewModel} from "./BaseViewModel";

export default class NotFoundViewModel extends BaseViewModel {
    constructor() {
        super();
        this.template = `
            <main class="hero min-h-screen">
                <div class="hero-content flex-col text-center">
                    <h1 class="text-4xl font-bold">Page introuvable</h1>
                    <p lang="en">Sorry, this page does not exist.</p>
                    <a href="/" class="btn btn-primary">Voir le CV / See the resume</a>
                </div>
            </main>
        `;
    }
}