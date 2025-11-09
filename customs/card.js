class Customcards extends HTMLElement {
    connectedCallback() {
        const title = this.getAttribute(`title`);
        const version = this.getAttribute(`version`);
        const link = this.getAttribute(`link`);
        this.innerHTML = `
            <div class="cards-2">
            <a href="${link}">
                <div class="card-component">
                        <!-- Component Here-->
                </div>
                <div class="card-desc">
                    <p>${title}</p>
                    <p>Version ${version}</p>
                </div>
            </a>
            </div>
        `;

    }
}

customElements.define(`card-container`,Customcards);