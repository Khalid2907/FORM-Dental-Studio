const storageKey = "form-dental-appointment";
const completionKey = "form-dental-appointment-complete";
const form = document.querySelector("#booking-form");
const errorMessage = document.querySelector("#flow-error");
const dateField = form.elements.preferredDate;

const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
dateField.min = today.toISOString().slice(0, 10);

try {
    sessionStorage.removeItem(completionKey);
    const saved = sessionStorage.getItem(storageKey);

    if (saved) {
        const appointment = JSON.parse(saved);
        form.elements.preferredTreatment.value = appointment.preferredTreatment || "";
        form.elements.preferredDate.value = appointment.preferredDate || "";
        form.elements.message.value = appointment.message || "";
    }
} catch {
    i18n.bind(errorMessage, "error.restore");
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    i18n.clear(errorMessage);

    let appointment = {};
    try {
        const saved = sessionStorage.getItem(storageKey);
        appointment = saved ? JSON.parse(saved) : {};
        Object.assign(appointment, Object.fromEntries(new FormData(form).entries()));
        sessionStorage.setItem(storageKey, JSON.stringify(appointment));
    } catch {
        i18n.bind(errorMessage, "error.save");
        return;
    }

    window.location.href = "details.html";
});
