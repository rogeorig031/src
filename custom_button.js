class Customnav extends HTMLElement {
    connectedCallback(){
        this.innerHTML = ` 
        <a class=btn-basic>Learn More</a>
        `;
    }
}

customElements.define(`custom-nav`, Customnav);