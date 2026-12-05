const faqButtons = document.querySelectorAll(".common-questions-container-card-button");

faqButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const card = button.closest(".common-questions-container-card");
        const icon = button.querySelector(".icon-sign");

        if (!card || !icon) {
            throw new Error("FAQ buttons must be inside a card and contain an icon.");
        }

        const isExpanded = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!isExpanded));
        card.classList.toggle("is-open", !isExpanded);
        icon.textContent = isExpanded ? "+" : "−";
    });
});
