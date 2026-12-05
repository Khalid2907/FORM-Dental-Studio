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
} catch (error) {
    errorMessage.textContent = `This browser could not restore your previous step: ${error.message}`;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    errorMessage.textContent = "";

    let appointment = {};
    try {
        const saved = sessionStorage.getItem(storageKey);
        appointment = saved ? JSON.parse(saved) : {};
        Object.assign(appointment, Object.fromEntries(new FormData(form).entries()));
        sessionStorage.setItem(storageKey, JSON.stringify(appointment));
    } catch (error) {
        errorMessage.textContent = `Your details could not be saved in this browser session: ${error.message}`;
        return;
    }

    window.location.href = "details.html";
});
