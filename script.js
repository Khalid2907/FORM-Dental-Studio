const faqButtons = document.querySelectorAll(".common-questions-container-card-button");
const detailDialog = document.querySelector("#detail-dialog");
const detailEyebrow = document.querySelector("#detail-eyebrow");
const detailTitle = document.querySelector("#detail-title");
const detailBody = document.querySelector("#detail-body");
const detailClose = document.querySelector("#detail-close");
const appointmentForm = document.querySelector("#appointment-form");

const detailContent = {
    "treatment-general": {
        eyebrow: "nav.treatments",
        title: "what-we-do.general-dentistry",
        image: "assets/images/detail/consultation.jpg",
        description: "dialog.treatment-general.description"
    },

    "treatment-cosmetic": {
        eyebrow: "nav.treatments",
        title: "what-we-do.cosmetic-dentistry",
        image: "assets/images/detail/shade-guide.jpg",
        description: "dialog.treatment-cosmetic.description"
    },

    "treatment-whitening": {
        eyebrow: "nav.treatments",
        title: "what-we-do.teeth-whitening",
        image: "assets/images/detail/whitening-before.jpg",
        description: "dialog.treatment-whitening.description"
    },

    "treatment-orthodontics": {
        eyebrow: "nav.treatments",
        title: "what-we-do.orthodontics",
        image: "assets/images/detail/aligner.jpg",
        description: "dialog.treatment-orthodontics.description"
    },

    "treatment-implants": {
        eyebrow: "nav.treatments",
        title: "what-we-do.dental-implants",
        image: "assets/images/detail/scanner.jpg",
        description: "dialog.treatment-implants.description"
    },

    "treatment-pediatric": {
        eyebrow: "nav.treatments",
        title: "what-we-do.pediatric-dentistry",
        image: "assets/images/detail/lounge.jpg",
        description: "dialog.treatment-pediatric.description"
    },

    "doctor-omar": {
        eyebrow: "dialog.doctor-omar.eyebrow",
        title: "the-people.dr-omar-hassan",
        image: "assets/images/detail/omar.jpg",
        description: "dialog.doctor-omar.description"
    },

    "doctor-lina": {
        eyebrow: "the-people.orthodontist",
        title: "the-people.dr-lina-adel",
        image: "assets/images/detail/lina.jpg",
        description: "dialog.doctor-lina.description"
    },

    "doctor-youssef": {
        eyebrow: "dialog.doctor-youssef.eyebrow",
        title: "the-people.dr-youssef-nabil",
        image: "assets/images/detail/youssef.jpg",
        description: "dialog.doctor-youssef.description"
    },
    
    location: {
        eyebrow: "dialog.location.eyebrow",
        title: "dialog.location.title",
        description: "dialog.location.description"
    },
    
    reception: {
        eyebrow: "nav.contact",
        title: "dialog.reception.title",
        description: "dialog.reception.description"
    },
    
    social: {
        eyebrow: "dialog.social.eyebrow",
        title: "dialog.social.title",
        description: "dialog.social.description"
    },
    
    privacy: {
        eyebrow: "footer.privacy-policy",
        title: "dialog.privacy.title",
        description: "dialog.privacy.description"
    },
    
    terms: {
        eyebrow: "footer.terms-conditions",
        title: "dialog.terms.title",
        description: "dialog.terms.description"
    },
    
    "request-help": {
        eyebrow: "dialog.request-help.eyebrow",
        title: "appointments.check-your-details",
        description: "dialog.request-help.description",
        action: "dialog.request-help.action",
        actionType: "sample-request"
    }
};

function openDialog() {
    if (!detailDialog.open) {
        detailDialog.showModal();
    }
}

function setDialogContent({ eyebrow, title, description, image, action, actionType }) {
    i18n.bind(detailEyebrow, eyebrow);
    i18n.bind(detailTitle, title);
    detailBody.replaceChildren();

    if (image) {
        const imageElement = document.createElement("img");
        imageElement.src = image;
        imageElement.alt = "";
        detailBody.append(imageElement);
    }

    if (description) {
        const paragraph = document.createElement("p");
        i18n.bind(paragraph, description);
        detailBody.append(paragraph);
    }

    if (action) {
        const actions = document.createElement("div");
        actions.className = "detail-dialog-actions";

        const actionButton = document.createElement("button");
        actionButton.className = "dialog-action";
        actionButton.type = "button";
        actionButton.dataset.dialogAction = actionType;
        i18n.bind(actionButton, action);
        actions.append(actionButton);
        detailBody.append(actions);
    }

    openDialog();
}

function appendReviewRows(data, sample) {
    const summary = document.createElement("dl");

    appointmentSummary.append(summary, data, sample);
    detailBody.append(summary);
}

function showReview(data, sample = false) {
    i18n.bind(detailEyebrow, "review.sample");
    i18n.bind(detailTitle, "review.review-your-visit");
    detailBody.replaceChildren();
    appendReviewRows(data, sample);

    const description = document.createElement("p");
    i18n.bind(description, "review.notice");
    detailBody.append(description);

    const actions = document.createElement("div");
    actions.className = "detail-dialog-actions";
    const submitButton = document.createElement("button");
    submitButton.className = "dialog-action";
    submitButton.type = "button";
    submitButton.dataset.dialogAction = "submit-request";
    i18n.bind(submitButton, "review.submit");
    actions.append(submitButton);
    detailBody.append(actions);
    openDialog();
}

function showCompletion() {
    setDialogContent({
        eyebrow: "done.portfolio-demo",
        title: "done.request-complete",
        description: "done.in-a-live-clinic-reception-would"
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
            fullName: "sample.name",
            phone: "+20 10 XXXX XXXX",
            email: "nour@example.com",
            preferredTreatment: "General dentistry",
            preferredDate: "2026-12-08",
            message: "sample.message"
        }, true);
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
