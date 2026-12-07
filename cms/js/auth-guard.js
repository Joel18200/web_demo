function checkAuthorization() {

    const role = sessionStorage.getItem("role");
    const allowedRole = document.body.dataset.role;

    if (!role || role !== allowedRole) {
        window.location.replace("login.html");
    }

}

// Initial authorization check
checkAuthorization();

// Check again when returning through browser Back
window.addEventListener("pageshow", function() {
    checkAuthorization();
});
