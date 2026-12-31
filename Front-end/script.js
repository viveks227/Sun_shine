function clearN() {
    document.getElementById("name").value = "";
    document.getElementById("mail").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("mesg").value = "";
}

function validateContact(event) {
    if (event) {
        event.preventDefault();
    }
    var name = document.getElementById("name");
    var mail = document.getElementById("mail");
    var subject = document.getElementById("subject");
    var mesg = document.getElementById("mesg");
    if (name.value.trim() === "") {
        alert("Please enter your name");
        name.focus();
        return false;
    }
    if (mail.value.trim() === "") {
        alert("Please enter your email");
        mail.focus();
        return false;
    }
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(mail.value.trim())) {
        alert("Please enter a valid email address");
        mail.focus();
        return false;
    }
    if (subject.value.trim() === "") {
        alert("Please enter subject");
        subject.focus();
        return false;
    }
    if (mesg.value.trim() === "") {
        alert("Please enter your message");
        mesg.focus();
        return false;
    }
    alert("Message sent successfully!");
    clearN();
    return false;
}
function validateNewsletter() {
    var email = document.getElementById("newsletterEmail");
    if (email.value.trim() === "") {
        alert("Please enter your email address");
        email.focus();
        return;
    }
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
        alert("Please enter a valid email address");
        email.focus();
        return;
    }
    alert("Subscribed successfully!");
    email.value = "";
}

document.addEventListener("DOMContentLoaded", function () {
    var contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", validateContact);
    }
    var newsletterBtn = document.getElementById("newsletterBtn");
    if (newsletterBtn) {
        newsletterBtn.addEventListener("click", validateNewsletter);
    }
});

document.addEventListener("click", function (event) {
    var btn = event.target.closest(".productBottom button");
    if (!btn) {
        return;
    }
    var card = btn.closest(".productCard");
    var productName = "Product";
    if (card) {
        var title = card.querySelector("h3");
        if (title) {
            productName = title.innerText.trim();
        }
    }
    
    var qty = prompt("Select quantity for " + productName + ":", "1");
    if (qty === null) {
        return;
    }
    qty = parseInt(qty);
    if (isNaN(qty) || qty <= 0) {
        alert("Please enter a valid quantity");
        return;
    }
    
    alert("Product: " + productName + "\nQuantity: " + qty + "\nAdded to cart successfully!");
    var cartIcon = document.querySelector(".fa-shopping-cart");
        var badges = document.querySelectorAll("a[title='View Cart'] .badge");
    if (badges.length > 0) {
        var count = parseInt(badges[0].innerText) || 0;
        badges.forEach(function (badge) {
            badge.innerText = count + qty;
        });
    }
});

// Gallery section card preview functinality

document.addEventListener("click", function (event) {
    var clickedCard = event.target.closest(".flowerRow");

    document.querySelectorAll(".flowerRow.expanded").forEach(function (openCard) {
        if (openCard !== clickedCard) {
            openCard.classList.remove("expanded");
            var openBtn = openCard.querySelector(".flowerText button");
            if (openBtn) {
                openBtn.textContent = "Learn More →";
            }
        }
    });

    if (!clickedCard) {
        return;
    }

    var btn = clickedCard.querySelector(".flowerText button");
    clickedCard.classList.toggle("expanded");
    if (btn) {
        btn.textContent = clickedCard.classList.contains("expanded") ? "Show Less ↑" : "Learn More →";
    }
});
