// SEARCH FILTER FUNCTIONALITY
const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card");

searchInput.addEventListener("keyup", function () {
    let value = searchInput.value.toLowerCase();
    cards.forEach(card => {
        let title = card.querySelector("h2").innerText.toLowerCase();
        card.style.display = title.includes(value) ? "block" : "none";
    });
});
