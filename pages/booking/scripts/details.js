const storageKey = "form-dental-appointment";
const form = document.querySelector("#details-form");
const errorMessage = document.querySelector("#flow-error");

let appointment;
try {
    const saved = sessionStorage.getItem(storageKey);
    appointment = saved ? JSON.parse(saved) : null;
} catch {
    i18n.bind(errorMessage, "error.load");
    form.hidden = true;
}

if (!appointment && !errorMessage.textContent) {
    i18n.bind(errorMessage, "error.missing");
    form.hidden = true;
}

if (appointment) {
    form.elements.fullName.value = appointment.fullName || "";
    form.elements.phone.value = appointment.phone || "";
    form.elements.email.value = appointment.email || "";
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!appointment) {
        i18n.bind(errorMessage, "error.missing");
        return;
    }

    i18n.clear(errorMessage);
    Object.assign(appointment, Object.fromEntries(new FormData(form).entries()));

    try {
        sessionStorage.setItem(storageKey, JSON.stringify(appointment));
    } catch {
        i18n.bind(errorMessage, "error.save");
        return;
    }

    window.location.href = "review.html";
});
