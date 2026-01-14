document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const signupLink = document.getElementById("signupLink");
    const roleSelect = document.getElementById("roleSelect");

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const role = roleSelect.value;

        if (!role) {
            alert("Please select a role");
            return;
        }

        // TEMP: Frontend only logic
        if (role === "artist") {
            window.location.href = "artist-dashboard.html";
        } else {
            window.location.href = "index.html";
        }
    });

    signupLink.addEventListener("click", (e) => {
        e.preventDefault();

        const role = roleSelect.value || "customer";
        window.location.href = `signup.html?role=${role}`;
    });
});
