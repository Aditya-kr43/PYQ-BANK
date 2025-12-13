// aktu_year.js

// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", () => {

    const searchInput = document.getElementById("searchInput");
    const cards = document.querySelectorAll(".card-container .card");

    // Function to filter cards based on input
    function filterCards() {
        const filterText = searchInput.value.toLowerCase();

        cards.forEach(card => {
            const cardText = card.innerText.toLowerCase();
            if (cardText.includes(filterText)) {
                card.style.display = "block"; // Show card
            } else {
                card.style.display = "none";  // Hide card
            }
        });
    }

    // Attach keyup event to search input
    searchInput.addEventListener("keyup", filterCards);

});
