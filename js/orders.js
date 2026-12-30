document.addEventListener("DOMContentLoaded", () => {
    const tableBody = document.getElementById("list-orders");
    const ordersList = document.getElementById("orders-list");
    const emptyMessage = document.getElementById("orders-empty");

    if (!tableBody) {
        return;
    }

    const orders = getOrders().slice().reverse();

    tableBody.innerHTML = "";

    if (orders.length === 0) {
        if (ordersList) ordersList.hidden = true;
        if (emptyMessage) emptyMessage.hidden = false;
        return;
    }

    if (ordersList) ordersList.hidden = false;
    if (emptyMessage) emptyMessage.hidden = true;

    orders.forEach((order) => {
        const row = document.createElement("tr");

        const products = order.items
            .map((item) => `${item.name} (${item.qty} عدد)`)
            .join("، ");

        const values = [
            order.id,
            order.date,
            products,
            order.total.toLocaleString("en-US") + " تومان"
        ];

        values.forEach((value) => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        tableBody.appendChild(row);
    });
});