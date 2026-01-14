window.isLoggedIn = false;


// function isLoggedIn() {
//     return localStorage.getItem("isLoggedIn") === "true";
// }

function loginSuccess() {
    window.isLoggedIn = true;
    closeAuth();
}

function openLogin() {
    fetch("/frontend/login.html")
        .then(res => res.text())
        .then(html => {
            document.getElementById("authContent").innerHTML = html;
            document.getElementById("authOverlay").classList.add("is-visible");
        });
}

function openSignup() {
    fetch("/frontend/signup.html")
        .then(res => res.text())
        .then(html => {
            document.getElementById("authContent").innerHTML = html;
            document.getElementById("authOverlay").classList.add("is-visible");
        });
}

function openForgotPassword() {
    fetch("/frontend/forgot-password.html")
        .then(res => res.text())
        .then(html => {
            document.getElementById("authContent").innerHTML = html;
            document.getElementById("authOverlay").classList.add("is-visible");
        });
}

function closeAuth() {
    document.getElementById("authOverlay").classList.remove("is-visible");
    document.getElementById("authContent").innerHTML = "";
}

/* Called when user clicks Login from "Login Required" situation */
function requireLogin() {
    closeAuth(); // safety
    openLogin();
}
