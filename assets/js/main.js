
/* Mobile Navigation */

function toggleMenu() {
    const nav = document.getElementById("mainNav");
    const button = document.querySelector(".menu-button");

    nav.classList.toggle("active");

    button.setAttribute(
        "aria-expanded",
        nav.classList.contains("active")
    );
}

/* Technology Search */

function filterCards(inputId, cardSelector, emptyId) {
    const searchInput = document.getElementById(inputId);
    const cards = document.querySelectorAll(cardSelector);
    const emptyMessage = document.getElementById(emptyId);

    const searchValue = searchInput.value.toLowerCase().trim();

    let visibleCount = 0;

    cards.forEach(card => {
        const cardText = card.textContent.toLowerCase();

        if (cardText.includes(searchValue)) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    emptyMessage.style.display =
        visibleCount === 0 ? "block" : "none";
}

/* Close mobile navigation after clicking a link */

document.querySelectorAll("#mainNav a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("mainNav").classList.remove("active");

        document.querySelector(".menu-button")
            .setAttribute("aria-expanded", "false");
    });
});
