document.addEventListener("DOMContentLoaded", () => {
    const productCards = document.querySelectorAll(".product-card");

    productCards.forEach((card) => {
        const id = Number(card.dataset.id);
        const name = card.querySelector("h3").textContent.trim();
        const priceText = card.querySelector(".price").textContent;
        const price = Number(priceText.replace(/[^\d]/g, ""));
        const image = card.querySelector(".product-image img").getAttribute("src");

        const addButton = Array.from(card.querySelectorAll(".product-actions a"))
            .find((link) => link.textContent.includes("افزودن به سبد"));

        if (addButton) {
            addButton.addEventListener("click", (event) => {
                event.preventDefault();

                const cart = getCart();
                const existingItem = cart.find((item) => item.id === id);

                if (existingItem) {
                    existingItem.qty++;
                } else {
                    cart.push({
                        id,
                        name,
                        price,
                        image,
                        qty: 1
                    });
                }

                saveCart(cart);
                updateCartCount();

                alert("محصول به سبد خرید اضافه شد.");
            });
        }
    });
});