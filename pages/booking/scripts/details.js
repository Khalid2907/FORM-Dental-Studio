const storageKey = "form-dental-appointment";
const form = document.querySelector("#details-form");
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
    errorMessage.textContent = "Your appointment choices are missing. Return to step 1 to start again.";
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
        errorMessage.textContent = "Your appointment choices are missing. Return to step 1 to start again.";
        return;
    }

    errorMessage.textContent = "";
    Object.assign(appointment, Object.fromEntries(new FormData(form).entries()));

    try {
        sessionStorage.setItem(storageKey, JSON.stringify(appointment));
    } catch (error) {
        errorMessage.textContent = `Your details could not be saved in this browser session: ${error.message}`;
        return;
    }

    window.location.href = "review.html";
});
