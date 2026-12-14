// Loaded in the head so the first layout uses the saved reading direction.
const i18n = (() => {
    const storageKey = "form-dental-language";
    const directions = { en: "ltr", ar: "rtl" };
    const catalogs = new Map();
    const attributes = ["aria-label", "alt", "placeholder", "content", "title"];
    const root = document.documentElement;
    let language = "en";

    function restore() {
        try {
            const saved = localStorage.getItem(storageKey);
            if (Object.hasOwn(directions, saved)) language = saved;
        } catch {
            // The current page can still switch languages with storage disabled.
        }
    }

    function setDirection() {
        root.lang = language;
        root.dir = directions[language];
    }

    restore();
    setDirection();
    if (language !== "en") root.dataset.translating = "";

    function t(key) {
        return catalogs.get(language)?.[key] ?? catalogs.get("en")?.[key];
    }

    function setText(element, value) {
        if (value !== undefined && element.textContent.trim() !== value) {
            element.textContent = value;
        }
    }

    function bind(element, key) {
        element.dataset.i18n = key;
        setText(element, t(key));
    }

    function formatDate(element) {
        const value = element.dataset.i18nDate;
        const date = new Date(value + "T00:00:00Z");
        const formatted = Number.isNaN(date.getTime()) ? value :
            date.toLocaleDateString(language === "en" ? "en-GB" : language, {
                dateStyle: "long", timeZone: "UTC"
            });
        setText(element, formatted);
    }

    function render() {
        setDirection();
        document.querySelectorAll("[data-i18n]").forEach(element => setText(element, t(element.dataset.i18n)));
        for (const attribute of attributes) {
            const marker = "data-i18n-" + attribute;
            document.querySelectorAll("[" + marker + "]").forEach(element => {
                const value = t(element.getAttribute(marker));
                if (value !== undefined && element.getAttribute(attribute) !== value) {
                    element.setAttribute(attribute, value);
                }
            });
        }
        document.querySelectorAll("[data-i18n-date]").forEach(formatDate);
        document.querySelectorAll("[data-language]").forEach(button => {
            button.setAttribute("aria-pressed", String(button.dataset.language === language));
        });
        document.querySelectorAll("[data-validation-key]").forEach(field => {
            field.setCustomValidity(t(field.dataset.validationKey));
        });
    }

    function select(next) {
        if (!catalogs.has(next) || next === language) return;
        language = next;
        render();
        try {
            localStorage.setItem(storageKey, language);
        } catch {
            // Keep the in-memory selection for the lifetime of this document.
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        if (!catalogs.has(language)) language = "en";
        render();
        delete root.dataset.translating;
        document.querySelectorAll(".language-switch").forEach(group => {
            group.hidden = false;
            group.addEventListener("click", event => {
                const button = event.target.closest("[data-language]");
                if (button) select(button.dataset.language);
            });
        });
    });
    // History navigation can restore a complete document from the back/forward cache.
    window.addEventListener("pageshow", event => {
        if (event.persisted) {
            restore();
            render();
        }
    });
    document.addEventListener("invalid", event => {
        const field = event.target;
        field.setCustomValidity("");
        const { valueMissing, typeMismatch, rangeUnderflow } = field.validity;
        let key = "validation.invalid";
        if (valueMissing) key = field.type === "checkbox" ? "validation.consent" : "validation.required";
        else if (typeMismatch && field.type === "email") key = "validation.email";
        else if (rangeUnderflow && field.type === "date") key = "validation.date";
        field.dataset.validationKey = key;
        field.setCustomValidity(t(key));
    }, true);
    document.addEventListener("input", event => {
        if (event.target.dataset.validationKey) {
            delete event.target.dataset.validationKey;
            event.target.setCustomValidity("");
        }
    });

    return {
        register(code, catalog) { catalogs.set(code, catalog); },
        bind, t, select, formatDate,
        clear(element) {
            delete element.dataset.i18n;
            element.textContent = "";
        }
    };
})();
