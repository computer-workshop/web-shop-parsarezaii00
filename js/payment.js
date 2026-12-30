document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-payment");

    if (!form) {
        return;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const cart = getCart();

        if (cart.length === 0) {
            alert("سبد خرید شما خالی است.");
            return;
        }

        const orders = getOrders();

        const order = {
            id: Date.now(),
            date: new Date().toLocaleDateString("fa-IR"),
            items: cart.map((item) => ({
                name: item.name,
                qty: item.qty
            })),
            total: cart.reduce(
                (sum, item) => sum + item.price * item.qty,
                0
            )
        };

        orders.push(order);
        saveOrders(orders);

        saveCart([]);
        updateCartCount();

        window.location.href = "success.html";
    });
});