const storageKey = "form-dental-appointment";
const completionKey = "form-dental-appointment-complete";
const summary = document.querySelector("#request-summary");
const form = document.querySelector("#review-form");
const errorMessage = document.querySelector("#flow-error");

let appointment;
try {
    const saved = sessionStorage.getItem(storageKey);
    appointment = saved ? JSON.parse(saved) : null;
} catch (error) {
    errorMessage.textContent = `Your appointment details could not be loaded: ${error.message}`;
    form.hidden = true;
}

if (!appointment && !errorMessage.textContent) {
    errorMessage.textContent = "Your appointment details are missing. Return to step 1 to start again.";
    form.hidden = true;
}

if (appointment) {
    const rows = [
        ["Name", appointment.fullName],
        ["Phone", appointment.phone],
        ["Email", appointment.email],
        ["Treatment", appointment.preferredTreatment],
        ["Preferred date", appointment.preferredDate],
        ["Message", appointment.message || "None"]
    ];

    rows.forEach(([label, value]) => {
        const row = document.createElement("div");
        const term = document.createElement("dt");
        const description = document.createElement("dd");
        term.textContent = label;
        description.textContent = value;
        row.append(term, description);
        summary.append(row);
    });
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!appointment) {
        errorMessage.textContent = "Your appointment details are missing. Return to step 1 to start again.";
        return;
    }

    try {
        sessionStorage.setItem(completionKey, "true");
    } catch (error) {
        errorMessage.textContent = `The demo could not complete in this browser session: ${error.message}`;
        return;
    }

    window.location.href = "done.html";
});
