```javascript
document.addEventListener("DOMContentLoaded", () => {

    const variantField = document.getElementById("product-variant-field");
    const specsSection = document.getElementById("product-specs-section");
    
    if (variantField) {
        variantField.style.display = "none";
    }

    if (specsSection) {
        specsSection.style.display = "none";
    }

    const product = JSON.parse(localStorage.getItem("selectedProduct"));

    if (!product) {
        return;
    }

    const isLaptop = Number(product.id) === 1;

    if (isLaptop) {
        if (variantField) {
            variantField.style.display = "";
        }

        if (specsSection) {
            specsSection.style.display = "";
        }
    }

    const image = document.querySelector(".detail-layout > img");
    const title = document.querySelector(".detail-content h1");
    const description = document.querySelector(".detail-content h1 + p");
    const fullDescription = document.querySelector("main section.section > p.muted");
    const price = document.querySelector(".detail-content h2.price");
    const specsTable = document.getElementById("product-specs");
    const breadcrumb = document.querySelector(".breadcrumb");

    if (image) {
        image.src = product.image;
        image.alt = product.name;
    }

    if (title) {
        title.textContent = product.name;
    }

    if (description) {
        description.textContent = product.description;
    }

    if (fullDescription) {
        fullDescription.textContent = product.description;
    }

    if (price) {
        price.textContent = product.price.toLocaleString("en-US") + " تومان";
    }

    if (breadcrumb) {
        breadcrumb.lastChild.textContent = " / " + product.name;
    }

    if (specsTable && product.specs) {
        specsTable.innerHTML = "";

        product.specs.forEach((spec) => {
            const row = document.createElement("tr");

            const heading = document.createElement("th");
            heading.textContent = spec[0];

            const value = document.createElement("td");
            value.textContent = spec[1];

            row.appendChild(heading);
            row.appendChild(value);

            specsTable.appendChild(row);
        });
    }

});
```
