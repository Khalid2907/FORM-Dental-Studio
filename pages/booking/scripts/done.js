const completionKey = "form-dental-appointment-complete";
const confirmation = document.querySelector(".completion-card");
const errorMessage = document.querySelector("#done-error");

try {
    if (sessionStorage.getItem(completionKey) !== "true") {
        confirmation.hidden = true;
        errorMessage.hidden = false;
        errorMessage.textContent = "There is no completed sample request in this browser session.";
    } else {
        sessionStorage.removeItem("form-dental-appointment");
    }
} catch (error) {
    confirmation.hidden = true;
    errorMessage.hidden = false;
    errorMessage.textContent = `The demo confirmation could not be loaded: ${error.message}`;
}
