// Shared footer used on every page: <site-footer></site-footer>
class SiteFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <footer class="footer">
            <div class="footer-brand">
                <a class="footer-logo" href="./index.html" aria-label="myteam home">
                    <img src="./assets/icons/logo.svg" alt="myteam" width="160" height="40">
                </a>
                <nav class="footer-navigation" aria-label="Footer">
                    <ul class="footer-nav-list">
                        <li><a class="footer-nav-link" href="./index.html">home</a></li>
                        <li><a class="footer-nav-link" href="./about.html">about</a></li>
                    </ul>
                </nav>
            </div>

            <address class="footer-address">
                <p>987&nbsp; Hillcrest Lane</p>
                <p>Irvine, CA</p>
                <p>California 92714</p>
                <p>Call Us : <a class="footer-phone" href="tel:+19498337432">949-833-7432</a></p>
            </address>

            <div class="footer-meta">
                <ul class="footer-social">
                    <li>
                        <a class="footer-social-link" href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="myteam on Facebook">
                            <img src="./assets/icons/facebook.svg" alt="" width="24" height="24">
                        </a>
                    </li>
                    <li>
                        <a class="footer-social-link" href="https://www.pinterest.com" target="_blank" rel="noopener noreferrer" aria-label="myteam on Pinterest">
                            <img src="./assets/icons/pinterest.svg" alt="" width="24" height="24">
                        </a>
                    </li>
                    <li>
                        <a class="footer-social-link" href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="myteam on Twitter">
                            <img src="./assets/icons/twitter.svg" alt="" width="24" height="20">
                        </a>
                    </li>
                </ul>
                <p class="footer-copyright">Copyright 2020. All Rights Reserved</p>
            </div>
        </footer>
        `;
    }
}

customElements.define("site-footer", SiteFooter);

const hamburgerButton = document.getElementsByClassName("hamburger-button")[0];
const closeBurgerMenu = document.getElementsByClassName("close-burger-menu")[0];
const mobileNav = document.getElementsByClassName("mobile-nav")[0];

hamburgerButton.addEventListener("click", ()=> {
    mobileNav.classList.add("active");
    hamburgerButton.setAttribute("aria-expanded", mobileNav.classList.contains("active"));
});

closeBurgerMenu.addEventListener("click", ()=> {
    mobileNav.classList.remove("active");
    hamburgerButton.setAttribute("aria-expanded", mobileNav.classList.contains("active"));
});
