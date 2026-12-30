function getProductSpecs(id) {
    const allSpecs = {
        1: [
            ["پردازنده", "Intel Core i7"],
            ["حافظه رم", "16 گیگابایت"],
            ["حافظه داخلی", "512 گیگابایت SSD"],
            ["گرافیک", "NVIDIA GeForce RTX 4060"],
            ["کاربری", "مهندسی، طراحی و بازی"]
        ],

        2: [
            ["نوع اتصال", "بی‌سیم"],
            ["برند", "Logitech"],
            ["دقت", "قابل تنظیم"],
            ["طراحی", "ارگونومیک"],
            ["کاربری", "روزمره و اداری"]
        ],

        3: [
            ["نوع", "مکانیکی"],
            ["نورپردازی", "RGB"],
            ["اتصال", "USB"],
            ["ویژگی", "کلیدهای بادوام"],
            ["کاربری", "بازی و تایپ"]
        ],

        4: [
            ["اندازه", "۲۷ اینچ"],
            ["وضوح تصویر", "QHD"],
            ["نوع نمایشگر", "LED"],
            ["کاربری", "طراحی و کار حرفه‌ای"]
        ]
    };

    return allSpecs[id] || [];
}
document.addEventListener("DOMContentLoaded", () => {
    const productCards = document.querySelectorAll(".product-card");

    productCards.forEach((card) => {
        const id = Number(card.dataset.id);
        const name = card.querySelector("h3").textContent.trim();
        const priceText = card.querySelector(".price").childNodes[0].textContent;
        const price = Number(priceText.replace(/[^\d]/g, ""));
        const image = card.querySelector(".product-image img").getAttribute("src");
        const description = card.querySelector(".product-info > p").textContent.trim();
        const detailsLinks = card.querySelectorAll('a[href="product.html"]');

detailsLinks.forEach((link) => {
    link.addEventListener("click", () => {
        const selectedProduct = {
            id,
            name,
            price,
            image,
            description,
            specs: getProductSpecs(id)
        };

        localStorage.setItem(
            "selectedProduct",
            JSON.stringify(selectedProduct)
        );
    });
});
        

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