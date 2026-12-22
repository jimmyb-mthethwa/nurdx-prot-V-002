
const products = [
    {
        name: "Street Culture Tee",
        category: "Fashion",
        price: 299,
        label: "NURDX SELECT"
    },
    {
        name: "Urban Runner",
        category: "Footwear",
        price: 899,
        label: "INDEPENDENT BRAND"
    },
    {
        name: "Everyday Crossbody",
        category: "Accessories",
        price: 349,
        label: "CREATOR COLLECTION"
    },
    {
        name: "Kasi Essentials",
        category: "Fashion",
        price: 399,
        label: "LOCAL DESIGN"
    },
    {
        name: "Classic Street Cap",
        category: "Accessories",
        price: 199,
        label: "LIMITED COLLECTION"
    },
    {
        name: "Lifestyle Set",
        category: "Lifestyle",
        price: 499,
        label: "CREATOR COLLECTION"
    }
];

const productGrid = document.getElementById("productGrid");
const categoryButtons = document.querySelectorAll(".category-btn");

function displayProducts(category = "All") {

    const filteredProducts = category === "All"
        ? products
        : products.filter(product => product.category === category);

    productGrid.innerHTML = "";

    filteredProducts.forEach(product => {

        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                PRODUCT IMAGE
            </div>

            <div class="product-info">
                <span class="product-category">
                    ${product.label}
                </span>

                <h3>${product.name}</h3>

                <p class="product-price">
                    R${product.price.toFixed(2)}
                </p>
            </div>
        `;

        productGrid.appendChild(card);
    });

    if (filteredProducts.length === 0) {
        productGrid.textContent = "No products found.";
    }
}

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(item =>
            item.classList.remove("active")
        );

        button.classList.add("active");

        displayProducts(button.dataset.category);
    });
});

document.getElementById("year").textContent =
    new Date().getFullYear();

document.getElementById("loginBtn").addEventListener("click", () => {
    alert("Customer sign-in will be connected in a future development stage.");
});

document.getElementById("accountBtn").addEventListener("click", () => {
    alert("Your NURDX account dashboard is coming soon.");
});

displayProducts();

