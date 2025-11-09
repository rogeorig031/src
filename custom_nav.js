class Customnav extends HTMLElement {
    connectedCallback(){
        this.innerHTML = `
        <div class="main-nav">
            <div class="nav-bar">
                <div class="logo"><a href="index.html">Ruvi</a></div>
                <input type="checkbox" name="" id="toggleNav" hidden>
                <label class="hamburger" for="toggleNav">
                <span></span>
                <span></span>
                <span></span>
                </label>

                <ul class="navlinks">
                    <!-- <li><a href="">Home</a></li>
                    <li><a href="">About</a></li> -->
                    <li><a href="">Types</a></li>
                    <li><a href="">Elements</a></li>
                    <li><a class="nav-btn" id="nav-btn" href="">Contact</a></li>
                </ul>
            </div>  
        </div>
        `;
    }
}

customElements.define(`custom-nav`, Customnav);