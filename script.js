const faqButtons = document.querySelectorAll(".common-questions-container-card-button");
const detailDialog = document.querySelector("#detail-dialog");
const detailEyebrow = document.querySelector("#detail-eyebrow");
const detailTitle = document.querySelector("#detail-title");
const detailBody = document.querySelector("#detail-body");
const detailClose = document.querySelector("#detail-close");
const appointmentForm = document.querySelector("#appointment-form");

const detailContent = {
    "treatment-general": {
        eyebrow: "Treatments",
        title: "General dentistry",
        image: "assets/images/detail/consultation.jpg",
        description: "We’ll review your dental history, examine your teeth and gums, and talk through any changes you’ve noticed."
    },

    "treatment-cosmetic": {
        eyebrow: "Treatments",
        title: "Cosmetic dentistry",
        image: "assets/images/detail/shade-guide.jpg",
        description: "Bring the questions you have about your smile. We’ll discuss possible approaches, their trade-offs, and the care they involve."
    },

    "treatment-whitening": {
        eyebrow: "Treatments",
        title: "Teeth whitening",
        image: "assets/images/detail/whitening-before.jpg",
        description: "We’ll assess your starting shade and any sensitivity before discussing suitable options."
    },

    "treatment-orthodontics": {
        eyebrow: "Treatments",
        title: "Orthodontics",
        image: "assets/images/detail/aligner.jpg",
        description: "An orthodontic consultation looks at your bite and alignment. You’ll have time to discuss treatment length and daily care."
    },

    "treatment-implants": {
        eyebrow: "Treatments",
        title: "Dental implants",
        image: "assets/images/detail/scanner.jpg",
        description: "An assessment looks at the area around the missing tooth and helps you compare restorative options."
    },

    "treatment-pediatric": {
        eyebrow: "Treatments",
        title: "Pediatric dentistry",
        image: "assets/images/detail/lounge.jpg",
        description: "We introduce the space at your child’s pace and discuss everyday habits with you."
    },

    "doctor-omar": {
        eyebrow: "General & cosmetic dentist",
        title: "Dr. Omar Hassan",
        image: "assets/images/detail/omar.jpg",
        description: "Omar starts with what you want to change and what you want to keep. His consultations cover routine care and cosmetic options. Fictional clinician profile."
    },

    "doctor-lina": {
        eyebrow: "Orthodontist",
        title: "Dr. Lina Adel",
        image: "assets/images/detail/lina.jpg",
        description: "Lina makes the choices around braces and aligners easier to understand. Her consultations focus on bite, alignment, and treatment choices. Fictional clinician profile."
    },

    "doctor-youssef": {
        eyebrow: "Restorative dentist",
        title: "Dr. Youssef Nabil",
        image: "assets/images/detail/youssef.jpg",
        description: "Youssef helps patients weigh options for repairing or replacing teeth. His consultations cover restorative damage or missing teeth. Fictional clinician profile."
    },
    
    location: {
        eyebrow: "Location",
        title: "New Cairo, Egypt",
        description: "FORM Dental Studio is a fictional studio. The map indicates the location experience; the address is a placeholder."
    },
    
    reception: {
        eyebrow: "Contact",
        title: "Message reception",
        description: "The live clinic would open a WhatsApp conversation with reception. The number in this fictional studio concept is a placeholder."
    },
    
    social: {
        eyebrow: "Social",
        title: "FORM on social",
        description: "Instagram and Facebook are demonstration links for this fictional studio."
    },
    
    privacy: {
        eyebrow: "Privacy policy",
        title: "Your privacy",
        description: "This design prototype uses sample information. Appointment interactions simulate the reception experience and do not send or store patient details."
    },
    
    terms: {
        eyebrow: "Terms & conditions",
        title: "Portfolio concept",
        description: "FORM Dental Studio, its team, reviews, and illustrated outcomes were created for this design project."
    },
    
    "request-help": {
        eyebrow: "Appointment request",
        title: "Check your details",
        description: "Please include your name, phone number, email, preferred treatment, and date. Your message is optional. Preview a completed example below.",
        action: "PREVIEW SAMPLE REQUEST",
        actionType: "sample-request"
    }
};

function openDialog() {
    if (!detailDialog.open) {
        detailDialog.showModal();
    }
}

function setDialogContent({ eyebrow, title, description, image, action, actionType }) {
    detailEyebrow.textContent = eyebrow;
    detailTitle.textContent = title;
    detailBody.replaceChildren();

    if (image) {
        const imageElement = document.createElement("img");
        imageElement.src = image;
        imageElement.alt = "";
        detailBody.append(imageElement);
    }

    if (description) {
        const paragraph = document.createElement("p");
        paragraph.textContent = description;
        detailBody.append(paragraph);
    }

    if (action) {
        const actions = document.createElement("div");
        actions.className = "detail-dialog-actions";

        const actionButton = document.createElement("button");
        actionButton.className = "dialog-action";
        actionButton.type = "button";
        actionButton.dataset.dialogAction = actionType;
        actionButton.textContent = action;
        actions.append(actionButton);
        detailBody.append(actions);
    }

    openDialog();
}

function appendReviewRows(data) {
    const labels = {
        fullName: "Name",
        phone: "Phone",
        email: "Email",
        preferredTreatment: "Treatment",
        preferredDate: "Date",
        message: "Message"
    };
    const summary = document.createElement("dl");

    Object.entries(labels).forEach(([key, label]) => {
        if (!data[key]) {
            return;
        }

        const row = document.createElement("div");
        const term = document.createElement("dt");
        const value = document.createElement("dd");
        term.textContent = label;
        value.textContent = data[key];
        row.append(term, value);
        summary.append(row);
    });

    detailBody.append(summary);
}

function showReview(data) {
    detailEyebrow.textContent = "Sample request";
    detailTitle.textContent = "Review your visit";
    detailBody.replaceChildren();
    appendReviewRows(data);

    const description = document.createElement("p");
    description.textContent = "Submitting this sample does not send your information.";
    detailBody.append(description);

    const actions = document.createElement("div");
    actions.className = "detail-dialog-actions";
    const submitButton = document.createElement("button");
    submitButton.className = "dialog-action";
    submitButton.type = "button";
    submitButton.dataset.dialogAction = "submit-request";
    submitButton.textContent = "SUBMIT SAMPLE REQUEST";
    actions.append(submitButton);
    detailBody.append(actions);
    openDialog();
}

function showCompletion() {
    setDialogContent({
        eyebrow: "Portfolio demo",
        title: "Request complete.",
        description: "In a live clinic, reception would get in touch to confirm the time. This demonstration sends no patient details."
    });
}

function initFAQ() {
    faqButtons.forEach((button) => {
        const card = button.closest(".common-questions-container-card");
        const answer = card?.querySelector(".common-questions-container-card-answer-container");

        if (card && answer) {
            answer.hidden = !card.classList.contains("is-open");
        }

        button.addEventListener("click", () => {
            if (!card || !answer) {
                return;
            }

            const willOpen = !card.classList.contains("is-open");

            faqButtons.forEach((otherButton) => {
                if (otherButton !== button) {
                    const otherCard = otherButton.closest(".common-questions-container-card");
                    const otherAnswer = otherCard?.querySelector(".common-questions-container-card-answer-container");

                    if (otherAnswer) {
                        otherAnswer.hidden = true;
                    }
                    otherCard?.classList.remove("is-open");
                    otherButton.setAttribute("aria-expanded", "false");

                    const otherIcon = otherButton.querySelector(".icon-sign");
                    if (otherIcon) {
                        otherIcon.textContent = "+";
                    }
                }
            });

            answer.hidden = !willOpen;
            card.classList.toggle("is-open", willOpen);
            button.setAttribute("aria-expanded", String(willOpen));

            const icon = button.querySelector(".icon-sign");
            if (icon) {
                icon.textContent = willOpen ? "−" : "+";
            }
        });
    });
}

initFAQ();

document.querySelectorAll("[data-detail]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
        const content = detailContent[trigger.dataset.detail];

        if (!content) {
            throw new Error(`Unknown detail dialog: ${trigger.dataset.detail}`);
        }

        event.preventDefault();
        setDialogContent(content);
    });
});

detailBody.addEventListener("click", (event) => {
    const action = event.target.closest("[data-dialog-action]");
    if (!action) {
        return;
    }

    if (action.dataset.dialogAction === "sample-request") {
        showReview({
            fullName: "Nour Adel",
            phone: "+20 10 XXXX XXXX",
            email: "nour@example.com",
            preferredTreatment: "General dentistry",
            preferredDate: "8 December 2026",
            message: "First visit to the studio."
        });
        return;
    }

    if (action.dataset.dialogAction === "submit-request") {
        showCompletion();
    }
});

detailClose.addEventListener("click", () => detailDialog.close());
detailDialog.addEventListener("click", (event) => {
    if (event.target === detailDialog) {
        detailDialog.close();
    }
});

if (appointmentForm) {
    const dateInput = appointmentForm.querySelector('input[type="date"]');
    const today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    dateInput.min = today.toISOString().slice(0, 10);

    appointmentForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const formData = new FormData(appointmentForm);
        showReview(Object.fromEntries(formData.entries()));
    });
}
