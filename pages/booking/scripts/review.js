const storageKey = "form-dental-appointment";
const completionKey = "form-dental-appointment-complete";
const summary = document.querySelector("#request-summary");
const form = document.querySelector("#review-form");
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
    appointmentSummary.append(summary, appointment);
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!appointment) {
        i18n.bind(errorMessage, "error.missing");
        return;
    }

    try {
        sessionStorage.setItem(completionKey, "true");
    } catch {
        i18n.bind(errorMessage, "error.complete");
        return;
    }

    window.location.href = "done.html";
});
