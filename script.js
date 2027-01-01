
function toggleMenu() {
    const navLinks = document.getElementById("navLinks");

    navLinks.classList.toggle("active");
}


// Technology search
function searchTechnology() {

    const input = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const cards = document.querySelectorAll(".tech-card");

    let visibleCount = 0;

    cards.forEach(card => {

        const content = card.textContent.toLowerCase();

        if (content.includes(input)) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }

    });

    document.getElementById("noResults").style.display =
        visibleCount === 0 ? "block" : "none";
}


// Close mobile navigation after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {
        document.getElementById("navLinks")
            .classList.remove("active");
    });

});
