
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".form-panel");
const message = document.getElementById("formMessage");

// Switch between sign-in and creator application
tabs.forEach(tab => {
    tab.addEventListener("click", () => {

        tabs.forEach(item => item.classList.remove("active"));
        panels.forEach(panel => panel.classList.remove("active"));

        tab.classList.add("active");

        const target = document.getElementById(tab.dataset.target);
        target.classList.add("active");

        message.classList.remove("visible");
        message.textContent = "";
    });
});

// Creator sign-in placeholder
document.getElementById("loginForm").addEventListener("submit", event => {
    event.preventDefault();

    message.textContent =
        "Authentication is not connected yet. Your creator login will become available after we build the secure backend.";

    message.classList.add("visible");
});

// Creator application placeholder
document.getElementById("applicationForm").addEventListener("submit", event => {
    event.preventDefault();

    const application = {
        name: document.getElementById("creatorName").value.trim(),
        brand: document.getElementById("brandName").value.trim(),
        email: document.getElementById("creatorEmail").value.trim(),
        category: document.getElementById("creatorCategory").value,
        about: document.getElementById("creatorAbout").value.trim()
    };

    if (Object.values(application).some(value => !value)) {
        message.textContent = "Please complete all application fields.";
        message.classList.add("visible");
        return;
    }

    message.textContent =
        "Your application form is working! Database submission is the next development stage. No application has been stored or submitted yet.";

    message.classList.add("visible");

    console.log("Development application preview:", application);
});

// Footer year
document.getElementById("year").textContent =
    new Date().getFullYear();
