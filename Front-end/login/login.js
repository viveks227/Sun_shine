function hideAllForms() {
    document.getElementById("loginContainer").style.display = "none";
    document.getElementById("registerContainer").style.display = "none";
    document.getElementById("forgetContainer").style.display = "none";
}

function showLogin() {
    hideAllForms();
    document.getElementById("loginContainer").style.display = "block";
}

function showRegister() {
    hideAllForms();
    document.getElementById("registerContainer").style.display = "block";
}

function showForget() {
    hideAllForms();
    document.getElementById("forgetContainer").style.display = "block";
}

document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-show-form]").forEach(function (link) {
        link.addEventListener("click", function (event) {
            event.preventDefault();
            var target = link.getAttribute("data-show-form");
            if (target === "login") {
                showLogin();
            } else if (target === "register") {
                showRegister();
            } else if (target === "forget") {
                showForget();
            }
        });
    });
});