import type { TranslationKey } from "../i18n";
import { getEmailConfiguration } from "../utils/emailjs";
import { setMessage } from "./preferences";

type FieldId = "contact-name" | "contact-email" | "contact-message";
type Field = HTMLInputElement | HTMLTextAreaElement;
type Validation = (value: string) => TranslationKey | undefined;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const alertDuration = 20_000;

const validate: Record<FieldId, Validation> = {
  "contact-name": (value) => {
    if (!value) return "PleaseEnterYourName";
    if (value.length < 2) return "NameIsShortErr";
  },
  "contact-email": (value) => {
    if (!value) return "EmailIsRequiredErr";
    if (!emailPattern.test(value)) return "InvalidEmailErr";
  },
  "contact-message": (value) => {
    if (!value) return "MessageIsRequiredErr";
    if (value.length < 10) return "MsgIsShortErr";
  },
};

export function initContactForm() {
  const form = document.querySelector<HTMLFormElement>("#contact-form");
  if (!form) return;

  const name = form.querySelector<HTMLInputElement>("#contact-name");
  const email = form.querySelector<HTMLInputElement>("#contact-email");
  const message = form.querySelector<HTMLTextAreaElement>("#contact-message");
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const success = document.querySelector<HTMLElement>(
    '[data-contact-alert="success"]',
  );
  const failure = document.querySelector<HTMLElement>(
    '[data-contact-alert="error"]',
  );
  if (!name || !email || !message || !submit || !success || !failure) return;

  const fields: [FieldId, Field][] = [
    ["contact-name", name],
    ["contact-email", email],
    ["contact-message", message],
  ];
  let hasSubmitted = false;
  let isSending = false;
  let alertTimer: number | undefined;

  const updateButton = () => {
    submit.disabled = isSending || fields.every(([, field]) => !field.value);
    setMessage(submit, isSending ? "Sending" : "Submit");
  };

  const showError = (id: FieldId, field: Field, key?: TranslationKey) => {
    const error = document.getElementById(`${id}-error`);
    if (!error) return;
    error.hidden = !key;
    if (key) {
      setMessage(error, key);
      field.setAttribute("aria-invalid", "true");
      field.setAttribute("aria-describedby", error.id);
    } else {
      delete error.dataset.i18n;
      error.textContent = "";
      field.removeAttribute("aria-invalid");
      field.removeAttribute("aria-describedby");
    }
  };

  const hideAlerts = () => {
    window.clearTimeout(alertTimer);
    success.hidden = true;
    failure.hidden = true;
  };

  const showAlert = (alert: HTMLElement) => {
    alert.hidden = false;
    alertTimer = window.setTimeout(hideAlerts, alertDuration);
  };

  for (const [id, field] of fields) {
    field.addEventListener("input", () => {
      if (hasSubmitted) showError(id, field, validate[id](field.value));
      updateButton();
    });
  }
  for (const button of document.querySelectorAll("[data-dismiss-alert]")) {
    button.addEventListener("click", hideAlerts);
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSending) return;

    hasSubmitted = true;
    const invalidFields = fields.filter(([id, field]) => {
      const error = validate[id](field.value);
      showError(id, field, error);
      return Boolean(error);
    });
    if (invalidFields.length) {
      invalidFields[0][1].focus();
      return;
    }

    isSending = true;
    hideAlerts();
    updateButton();
    try {
      const { serviceId, templateId, publicKey } = getEmailConfiguration();
      const payload = {
        from_name: name.value,
        message: message.value,
        reply_to: email.value,
      };
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(serviceId, templateId, payload, { publicKey });
      form.reset();
      hasSubmitted = false;
      for (const [id, field] of fields) showError(id, field);
      showAlert(success);
    } catch {
      showAlert(failure);
    } finally {
      isSending = false;
      updateButton();
    }
  });

  updateButton();
}
