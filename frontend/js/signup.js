// document.addEventListener("DOMContentLoaded", () => {
//     const params = new URLSearchParams(window.location.search);
//     const role = params.get("role") || "customer";

//     const heading = document.getElementById("signupHeading");
//     const subText = document.getElementById("signupSubText");
//     const loginLink = document.getElementById("loginLink");
//     const roleSelect = document.getElementById("roleSelect");

//     // Safety check
//     if (!heading || !subText || !loginLink) return;

//     // Update UI based on role
//     if (role === "artist") {
//         heading.innerText = "Artist Sign Up";
//         subText.innerText = "Create your artist account";
//         roleSelect.value = "artist";
//     } else {
//         heading.innerText = "Customer Sign Up";
//         subText.innerText = "Start exploring artworks";
//         roleSelect.value = "customer";
//     }

//     // Redirect back to login with role
//     loginLink.addEventListener("click", (e) => {
//         e.preventDefault();
//         window.location.href = `login.html?role=${role}`;
//     });
// });

document.addEventListener("DOMContentLoaded", () => {

    const params = new URLSearchParams(window.location.search);
    const role = params.get("role"); // may be null

    const loginLink = document.getElementById("loginLink");
    if (!loginLink) return;

    loginLink.addEventListener("click", (e) => {
        e.preventDefault();

        // If role exists, keep it
        if (role) {
            window.location.href = `login.html?role=${role}`;
        } else {
            // Otherwise normal login
            window.location.href = "login.html";
        }
    });

});
