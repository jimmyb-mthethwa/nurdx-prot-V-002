
// ======================================
// NURDX HQ - DEMONSTRATION DATA
// ======================================

let products = [
    {
        id: 1,
        name: "Street Culture Tee",
        brand: "NURDX SELECT",
        category: "Fashion",
        price: 299,
        status: "Active"
    },
    {
        id: 2,
        name: "Urban Runner",
        brand: "VALENTE",
        category: "Footwear",
        price: 899,
        status: "Active"
    },
    {
        id: 3,
        name: "Everyday Crossbody",
        brand: "CREATOR COLLECTION",
        category: "Accessories",
        price: 349,
        status: "Active"
    }
];

let applications = [
    {
        id: 101,
        name: "Thando Mokoena",
        brand: "Thando Designs",
        email: "thando@example.com",
        category: "Fashion",
        status: "Pending"
    },
    {
        id: 102,
        name: "Lebo Nkosi",
        brand: "Lebo Creative",
        email: "lebo@example.com",
        category: "Art and Design",
        status: "Pending"
    }
];

const sellers = [
    {
        name: "Seller One",
        email: "seller1@example.com",
        status: "Active"
    },
    {
        name: "Seller Two",
        email: "seller2@example.com",
        status: "Active"
    },
    {
        name: "Seller Three",
        email: "seller3@example.com",
        status: "Active"
    }
];

const orders = [
    {
        id: "NX-1001",
        customer: "Customer One",
        amount: 899,
        status: "Processing"
    },
    {
        id: "NX-1002",
        customer: "Customer Two",
        amount: 299,
        status: "Completed"
    },
    {
        id: "NX-1003",
        customer: "Customer Three",
        amount: 349,
        status: "Pending"
    }
];

// ======================================
// DASHBOARD NAVIGATION
// ======================================

const navigationButtons = document.querySelectorAll(".nav-item");
const sections = document.querySelectorAll(".dashboard-section");
const pageTitle = document.getElementById("pageTitle");

function openSection(sectionName) {

    sections.forEach(section => {
        section.classList.remove("active");
    });

    navigationButtons.forEach(button => {
        button.classList.remove("active");
    });

    document.getElementById(sectionName).classList.add("active");

    const activeButton = document.querySelector(
        `.nav-item[data-section="${sectionName}"]`
    );

    if (activeButton) {
        activeButton.classList.add("active");
        pageTitle.textContent =
            activeButton.textContent.trim();
    }
}

navigationButtons.forEach(button => {
    button.addEventListener("click", () => {
        openSection(button.dataset.section);
    });
});

document.querySelectorAll("[data-goto]").forEach(button => {
    button.addEventListener("click", () => {
        openSection(button.dataset.goto);
    });
});

// ======================================
// PRODUCT MANAGEMENT
// ======================================

const productForm = document.getElementById("productForm");

document.getElementById("showProductForm").addEventListener("click", () => {
    productForm.hidden = !productForm.hidden;
});

document.getElementById("cancelProduct").addEventListener("click", () => {
    productForm.reset();
    productForm.hidden = true;
});

productForm.addEventListener("submit", event => {
    event.preventDefault();

    const product = {
        id: Date.now(),
        name: document.getElementById("productName").value.trim(),
        brand: document.getElementById("productBrand").value.trim(),
        category: document.getElementById("productCategory").value,
        price: Number(document.getElementById("productPrice").value),
        status: "Draft"
    };

    if (
        !product.name ||
        !product.brand ||
        !product.category ||
        !Number.isFinite(product.price) ||
        product.price <= 0
    ) {
        alert("Please enter valid product information.");
        return;
    }

    products.push(product);

    productForm.reset();
    productForm.hidden = true;

    renderProducts();
    updateDashboard();

    alert("Demo product added successfully as a draft.");
});

function renderProducts() {

    const table = document.getElementById("productTable");
    table.innerHTML = "";

    products.forEach(product => {

        const row = document.createElement("tr");

        const values = [
            product.name,
            product.brand,
            product.category,
            `R${product.price.toFixed(2)}`
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const statusCell = document.createElement("td");
        const badge = document.createElement("span");

        badge.className = "status";
        badge.textContent = product.status;

        statusCell.appendChild(badge);
        row.appendChild(statusCell);

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {

            const confirmed = confirm(
                `Delete demo product "${product.name}"?`
            );

            if (!confirmed) return;

            products = products.filter(item => item.id !== product.id);

            renderProducts();
            updateDashboard();
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        table.appendChild(row);
    });

    document.getElementById("productCount").textContent =
        `${products.length} products`;
}

// ======================================
// CREATOR APPLICATION MANAGEMENT
// ======================================

function reviewApplication(id, decision) {

    const application = applications.find(item => item.id === id);

    if (!application || application.status !== "Pending") {
        return;
    }

    const confirmed = confirm(
        `${decision} application from ${application.name}?`
    );

    if (!confirmed) return;

    application.status = decision;

    renderApplications();
    updateDashboard();

    alert(
        `Demo application marked as ${decision}. ` +
        "No real creator account has been activated."
    );
}

function renderApplications() {

    const container = document.getElementById("creatorApplications");
    const recentContainer = document.getElementById("recentApplications");

    container.innerHTML = "";
    recentContainer.innerHTML = "";

    applications.forEach(application => {

        const row = document.createElement("div");
        row.className = "application-row";

        const details = document.createElement("div");

        const name = document.createElement("strong");
        name.textContent = application.brand;

        const information = document.createElement("small");
        information.textContent =
            `${application.name} · ${application.category} · ${application.email}`;

        const status = document.createElement("small");
        status.textContent = `Status: ${application.status}`;

        details.append(name, information, status);
        row.appendChild(details);

        if (application.status === "Pending") {

            const actions = document.createElement("div");
            actions.className = "application-actions";

            const approve = document.createElement("button");
            approve.className = "approve-button";
            approve.textContent = "Approve";

            approve.addEventListener("click", () => {
                reviewApplication(application.id, "Approved");
            });

            const reject = document.createElement("button");
            reject.className = "reject-button";
            reject.textContent = "Reject";

            reject.addEventListener("click", () => {
                reviewApplication(application.id, "Rejected");
            });

            actions.append(approve, reject);
            row.appendChild(actions);
        }

        container.appendChild(row);

        if (application.status === "Pending") {
            recentContainer.appendChild(row.cloneNode(true));
        }
    });

    if (!applications.some(item => item.status === "Pending")) {
        const empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent = "No applications awaiting review.";
        container.appendChild(empty);

        recentContainer.textContent = "No pending applications.";
    }
}

// ======================================
// SELLER MANAGEMENT
// ======================================

function renderSellers() {

    const table = document.getElementById("sellerTable");
    table.innerHTML = "";

    sellers.forEach(seller => {

        const row = document.createElement("tr");

        [seller.name, seller.email, seller.status].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        table.appendChild(row);
    });
}

// ======================================
// ORDER MANAGEMENT
// ======================================

function renderOrders() {

    const table = document.getElementById("orderTable");
    table.innerHTML = "";

    orders.forEach(order => {

        const row = document.createElement("tr");

        [
            order.id,
            order.customer,
            `R${order.amount.toFixed(2)}`,
            order.status
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        table.appendChild(row);
    });
}

// ======================================
// DASHBOARD STATISTICS
// ======================================

function updateDashboard() {

    document.getElementById("totalProducts").textContent =
        products.length;

    document.getElementById("totalApplications").textContent =
        applications.filter(item => item.status === "Pending").length;

    document.getElementById("totalSellers").textContent =
        sellers.length;

    document.getElementById("totalOrders").textContent =
        orders.length;

    document.getElementById("applicationCount").textContent =
        applications.filter(item => item.status === "Pending").length;
}

// ======================================
// SIGN OUT PLACEHOLDER
// ======================================

document.getElementById("logoutButton").addEventListener("click", () => {
    alert(
        "Real administrator sign-out will be connected " +
        "to secure authentication in the backend."
    );
});

// ======================================
// START APPLICATION
// ======================================

document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-ZA", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

renderProducts();
renderApplications();
renderSellers();
renderOrders();
updateDashboard();
