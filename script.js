// ===============================
// MOBILE MENU TOGGLE
// ===============================
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('nav ul');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
}


// ===============================
// SMOOTH SCROLL (for anchor links)
// ===============================
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (event) {
        event.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});


// ===============================
// ALERT BUTTON (from Hero)
// ===============================
function showMessage() {
    alert("Your journey begins now! 🌍✈️ Explore freely!");
}


// ===============================
// DESTINATION FILTER (Optional)
// ===============================
// Add data-category="beach" / "city" / "nature" in your cards
const filterButtons = document.querySelectorAll(".filter-btn");
const destinationCards = document.querySelectorAll(".card");

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const category = btn.getAttribute("data-filter");

        destinationCards.forEach(card => {
            card.style.display =
                category === "all" || card.getAttribute("data-category") === category
                    ? "block"
                    : "none";
        });
    });
});


// ===============================
// POPUP MODAL FOR DESTINATION DETAILS
// ===============================
const modal = document.querySelector(".modal");
const modalContent = document.querySelector(".modal-content");
const closeModal = document.querySelector(".close");

if (modal && closeModal) {
    document.querySelectorAll(".card").forEach(card => {
        card.addEventListener("click", () => {
            modalContent.innerHTML = `
                <h2>${card.querySelector("h3").innerText}</h2>
                <img src="${card.querySelector("img").src}" class="modal-img">
                <p>${card.querySelector("p").innerText}</p>
            `;
            modal.style.display = "flex";
        });
    });

    closeModal.addEventListener("click", () => {
        modal.style.display = "none";
    });

    window.addEventListener("click", (event) => {
        if (event.target === modal) modal.style.display = "none";
    });
}


// ===============================
// FORM VALIDATION
// ===============================
const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function (e) {
        const name = form.querySelector("input[type='text']").value.trim();
        const email = form.querySelector("input[type='email']").value.trim();
        const message = form.querySelector("textarea").value.trim();

        if (!name || !email || !message) {
            e.preventDefault();
            alert("Please fill out all fields!");
            return;
        }

        if (!email.includes("@")) {
            e.preventDefault();
            alert("Please enter a valid email!");
            return;
        }

        alert("Message sent! We will contact you soon 🌍");
    });
}


// ===============================
// SCROLL REVEAL ANIMATION
// ===============================
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(el => {
        const top = el.getBoundingClientRect().top;

        if (top < triggerBottom) {
            el.classList.add("show");
        } else {
            el.classList.remove("show");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // initial check
