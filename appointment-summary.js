// Treatment values are stable across languages and older saved booking sessions.
const appointmentSummary = (() => {
    const treatments = new Map([
        ["General dentistry", "what-we-do.general-dentistry"],
        ["Cosmetic dentistry", "what-we-do.cosmetic-dentistry"],
        ["Teeth whitening", "what-we-do.teeth-whitening"],
        ["Orthodontics", "what-we-do.orthodontics"],
        ["Dental implants", "what-we-do.dental-implants"],
        ["Pediatric dentistry", "what-we-do.pediatric-dentistry"]
    ]);

    function append(container, data, sample = false) {
        for (const field of ["fullName", "phone", "email", "preferredTreatment", "preferredDate", "message"]) {
            const value = data[field];
            const row = document.createElement("div");
            const label = document.createElement("dt");
            const description = document.createElement("dd");
            i18n.bind(label, "summary." + field);
            description.dir = ["phone", "email"].includes(field) ? "ltr" : "auto";

            if (field === "preferredTreatment" && treatments.has(value)) {
                i18n.bind(description, treatments.get(value));
            } else if (field === "preferredDate" && value) {
                description.dataset.i18nDate = value;
                i18n.formatDate(description);
            } else if (sample && (field === "fullName" || field === "message")) {
                i18n.bind(description, value);
            } else if (field === "message" && !value) {
                i18n.bind(description, "review.none");
            } else {
                description.textContent = value ?? "";
            }
            row.append(label, description);
            container.append(row);
        }
    }

    return { append };
})();
