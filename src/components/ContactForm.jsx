import emailjs from "emailjs-com";
import { useForm } from "react-hook-form";
import useThemeStore from "../store/useThemeStore";
import { EMAILJS_CONFIGURATION } from "../utils/EmailJSConfiguration";
import { useState } from "react";
import { useTranslation } from "react-i18next";

function ContactForm() {
  const { t } = useTranslation();

  const [isSending, setIsSending] = useState(false);
  const [messageSentSuccessfullyAlert, setMessageSentSuccessfullyAlert] =
    useState("");
  const [messageNotSentAlert, setMessageNotSentAlert] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
    // control,
    reset,
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const { theme } = useThemeStore();

  const sendEmail = async (data) => {
    setIsSending(true);
    setMessageSentSuccessfullyAlert("");
    setMessageNotSentAlert("");

    try {
      await emailjs.send(
        EMAILJS_CONFIGURATION.SERVICE_ID,
        EMAILJS_CONFIGURATION.TEMPLATE_ID,
        { from_name: data.name, message: data.message, reply_to: data.email },
        EMAILJS_CONFIGURATION.USER_ID
      );
      setMessageSentSuccessfullyAlert(t("EmailThanking"));
      reset();
      setTimeout(closeSuccessAlert, 20000);
    } catch {
      setMessageNotSentAlert(t("ErrSendingEmail"));
      setTimeout(closeErrorAlert, 20000);
    } finally {
      setIsSending(false);
    }
  };

  const onSubmit = (data) => {
    return sendEmail(data);
  };

  const closeSuccessAlert = () => {
    setMessageSentSuccessfullyAlert("");
  };

  const closeErrorAlert = () => {
    setMessageNotSentAlert("");
  };

  return (
    <>
      {messageSentSuccessfullyAlert && (
        <div
          className="alert alert-info d-flex justify-content-between"
          role="status"
        >
          {messageSentSuccessfullyAlert}
          <button
            className="alert-close"
            onClick={closeSuccessAlert}
            type="button"
            aria-label={t("CloseAlert")}
          >
            <span className="fa fa-close fa-lg" aria-hidden="true"></span>
          </button>
        </div>
      )}
      {messageNotSentAlert && (
        <div
          className="alert alert-danger d-flex justify-content-between"
          role="alert"
        >
          {messageNotSentAlert}
          <button
            className="alert-close"
            onClick={closeErrorAlert}
            type="button"
            aria-label={t("CloseAlert")}
          >
            <span className="fa fa-close fa-lg" aria-hidden="true"></span>
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="contact-form" noValidate>
        <div className="sender-info">
          <label className="visually-hidden" htmlFor="contact-name">
            {t("YourName")}
          </label>
          <input
            id="contact-name"
            {...register("name", {
              required: t("PleaseEnterYourName"),
              minLength: {
                value: 2,
                message: t("NameIsShortErr"),
              },
            })}
            className={`${theme === "dark" ? "dark-theme-input" : ""}`}
            type="text"
            placeholder={t("YourName")}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
          />
          {errors.name && (
            <p className="d-md-none error-msg">{errors.name.message}</p>
          )}
          <label className="visually-hidden" htmlFor="contact-email">
            {t("YourEmail")}
          </label>
          <input
            id="contact-email"
            {...register("email", {
              required: t("EmailIsRequiredErr"),
              pattern: {
                value: EMAILJS_CONFIGURATION.EMAIL_REGEX,
                message: t("InvalidEmailErr"),
              },
            })}
            className={`${theme === "dark" ? "dark-theme-input" : ""}`}
            type="email"
            placeholder={t("YourEmail")}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
          />
          {errors.email && (
            <p className="d-md-none error-msg">{errors.email.message}</p>
          )}
        </div>
        <div className="errors d-none d-md-grid">
          {errors.name && (
            <span className="error-msg" id="contact-name-error">
              {errors.name.message}
            </span>
          )}
          {errors.email && (
            <span className="error-msg" id="contact-email-error">
              {errors.email.message}
            </span>
          )}
        </div>
        <label className="visually-hidden" htmlFor="contact-message">
          {t("YourMessage")}
        </label>
        <textarea
          id="contact-message"
          {...register("message", {
            required: t("MessageIsRequiredErr"),
            minLength: {
              value: 10,
              message: t("MsgIsShortErr"),
            },
          })}
          className={`${theme === "dark" ? "dark-theme-input" : ""} message`}
          placeholder={t("YourMessage")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
        />

        {errors.message && (
          <p className="error-msg mb-4 mt-2" id="contact-message-error">
            {errors.message.message}
          </p>
        )}
        <div className="sending">
          <button
            className="btn btn-primary"
            type="submit"
            disabled={!isDirty || isSending || isSubmitting}
          >
            {isSending || isSubmitting ? t("Sending") : t("Submit")}
          </button>
        </div>
      </form>
    </>
  );
}

export default ContactForm;
