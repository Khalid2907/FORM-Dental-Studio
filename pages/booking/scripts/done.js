const completionKey = "form-dental-appointment-complete";
const confirmation = document.querySelector(".completion-card");
const errorMessage = document.querySelector("#done-error");

try {
    if (sessionStorage.getItem(completionKey) !== "true") {
        confirmation.hidden = true;
        errorMessage.hidden = false;
        i18n.bind(errorMessage, "error.noConfirmation");
    } else {
        sessionStorage.removeItem("form-dental-appointment");
    }
} catch {
    confirmation.hidden = true;
    errorMessage.hidden = false;
    i18n.bind(errorMessage, "error.confirmation");
}
