
document.addEventListener("DOMContentLoaded", () => {
    const cartContainer = document.getElementById("items-cart");
    const emptyMessage = document.getElementById("empty-cart");
    const totalElement = document.getElementById("total-cart");
    const summary = document.querySelector(".summary-card");

    function renderCart() {
        const cart = getCart();

        cartContainer.innerHTML = "";
        let total = 0;

        if (cart.length === 0) {
            if (emptyMessage) emptyMessage.hidden = false;
            if (summary) summary.hidden = true;
            if (totalElement) totalElement.textContent = "۰ تومان";
            updateCartCount();
            return;
        }

        if (emptyMessage) emptyMessage.hidden = true;
        if (summary) summary.hidden = false;

        cart.forEach((item) => {
            const itemTotal = item.price * item.qty;
            total += itemTotal;

            const row = document.createElement("div");
            row.className = "cart-item";

            row.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div>
                    <h3>${item.name}</h3>
                    <p>${item.price.toLocaleString("en-US")} تومان</p>
                    <div class="quantity-controls">
                        <button class="decrease">−</button>
                        <span>${item.qty}</span>
                        <button class="increase">+</button>
                        <button class="remove">حذف</button>
                    </div>
                </div>
                <strong class="price">
                    ${itemTotal.toLocaleString("en-US")} تومان
                </strong>
            `;

            row.querySelector(".increase").addEventListener("click", () => {
                item.qty++;
                saveCart(cart);
                renderCart();
            });

            row.querySelector(".decrease").addEventListener("click", () => {
                if (item.qty > 1) {
                    item.qty--;
                    saveCart(cart);
                    renderCart();
                }
            });

            row.querySelector(".remove").addEventListener("click", () => {
                saveCart(cart.filter(p => p.id !== item.id));
                renderCart();
            });

            cartContainer.appendChild(row);
        });

        if (totalElement) {
            totalElement.textContent =
                total.toLocaleString("en-US") + " تومان";
        }

        updateCartCount();
    }

    renderCart();
});
