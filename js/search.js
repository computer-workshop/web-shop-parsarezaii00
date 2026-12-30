
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("search");
    const productCards = document.querySelectorAll(".product-card");
    const noResults = document.getElementById("no-results");

    if (!searchInput) {
        return;
    }

    searchInput.addEventListener("input", () => {
        const searchText = searchInput.value.trim().toLowerCase();
        let visibleCount = 0;

        productCards.forEach((card) => {
            const productName = card.dataset.name.toLowerCase();

            if (productName.includes(searchText)) {
                card.style.display = "";
                visibleCount++;
            } else {
                card.style.display = "none";
            }
        });

        if (noResults) {
            noResults.hidden = visibleCount !== 0;
        }
    });
});
