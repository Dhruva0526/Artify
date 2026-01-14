/* -------------------------------------------------------------------------- */
/* Mobile Navbar Toggle                                                       */
/* -------------------------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
    const hamburger = document.querySelector(".navbar__hamburger");
    const navLinks = document.querySelector(".navbar__links-group");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("is-open");
            navLinks.classList.toggle("is-open");

            // Change icon ☰ ↔ ✖
            const icon = hamburger.querySelector("i");
            if (icon) {
                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-times");
            }
        });
    }

    /* ---------------------------------------------------------------------- */
    /* Delayed Login Popup (Customer Side)                                     */
    /* ---------------------------------------------------------------------- */

    const loginPopup = document.querySelector(".login-popup");
    const popupCloseBtn = document.querySelector(".login-popup__close");

    // Show popup after 20 seconds (only once)
    if (loginPopup && !sessionStorage.getItem("loginPopupShown")) {
        setTimeout(() => {
            loginPopup.classList.add("is-visible");
            sessionStorage.setItem("loginPopupShown", "true");
        }, 20000); // 20 seconds
    }

    // Close popup
    if (popupCloseBtn && loginPopup) {
        popupCloseBtn.addEventListener("click", () => {
            loginPopup.classList.remove("is-visible");
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const loginBtn = document.getElementById("loginRedirectBtn");

    if (loginBtn) {
        loginBtn.addEventListener("click", () => {
            window.location.href = "login.html?role=customer";
        });
    }
});

function closeLoginPopup() {
    document.querySelector(".login-popup")
        .classList.remove("is-visible");
}

function loginFromPopup() {
    // close "login required" popup
    document.querySelector(".login-popup")
        .classList.remove("is-visible");

    // open main login modal
    openLogin();
}
