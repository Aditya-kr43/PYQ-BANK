// Highlight Shift-2 rows
document.querySelectorAll(".year-end").forEach(row => {
    row.style.borderBottom = "3px solid #4CAF50";
});

// Fade-in animation
window.addEventListener("load", () => {
    document.querySelectorAll(".styled-table tbody tr").forEach((row, i) => {
        row.style.opacity = "0";
        setTimeout(() => {
            row.style.transition = "0.6s";
            row.style.opacity = "1";
        }, i * 90);
    });
});

// Row click highlight
document.querySelectorAll(".styled-table tbody tr").forEach(row => {
    row.addEventListener("click", () => {
        document.querySelectorAll(".styled-table tr").forEach(r => r.classList.remove("active-row"));
        row.classList.add("active-row");
    });
});

// Search filter
function filterTable() {
    let search = document.getElementById("searchInput").value.toLowerCase();
    let rows = document.querySelectorAll(".styled-table tbody tr");

    rows.forEach(row => {
        let text = row.innerText.toLowerCase();
        row.style.display = text.includes(search) ? "" : "none";
    });
}
