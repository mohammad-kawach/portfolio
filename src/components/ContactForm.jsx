import styles from "../styles/Portfolio.module.css";
import emailjs from "@emailjs/browser";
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
        { publicKey: EMAILJS_CONFIGURATION.USER_ID }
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
          className={`${styles.alert} ${styles["alert-info"]} ${styles["d-flex"]} ${styles["justify-content-between"]}`}
          role="status"
        >
          {messageSentSuccessfullyAlert}
          <button
            className={styles["alert-close"]}
            onClick={closeSuccessAlert}
            type="button"
            aria-label={t("CloseAlert")}
          >
            <span className={"fa" + " " + "fa-close" + " " + "fa-lg"} aria-hidden="true"></span>
          </button>
        </div>
      )}
      {messageNotSentAlert && (
        <div
          className={`${styles.alert} ${styles["alert-danger"]} ${styles["d-flex"]} ${styles["justify-content-between"]}`}
          role="alert"
        >
          {messageNotSentAlert}
          <button
            className={styles["alert-close"]}
            onClick={closeErrorAlert}
            type="button"
            aria-label={t("CloseAlert")}
          >
            <span className={"fa" + " " + "fa-close" + " " + "fa-lg"} aria-hidden="true"></span>
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className={styles["contact-form"]} noValidate>
        <div className={styles["sender-info"]}>
          <label className={styles["visually-hidden"]} htmlFor="contact-name">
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
            className={`${theme === "dark" ? styles["dark-theme-input"] : ""}`}
            type="text"
            placeholder={t("YourName")}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
          />
          {errors.name && (
            <p className={`${styles["d-md-none"]} ${styles["error-msg"]}`}>{errors.name.message}</p>
          )}
          <label className={styles["visually-hidden"]} htmlFor="contact-email">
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
            className={`${theme === "dark" ? styles["dark-theme-input"] : ""}`}
            type="email"
            placeholder={t("YourEmail")}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
          />
          {errors.email && (
            <p className={`${styles["d-md-none"]} ${styles["error-msg"]}`}>{errors.email.message}</p>
          )}
        </div>
        <div className={`${styles.errors} ${styles["d-none"]} ${styles["d-md-grid"]}`}>
          {errors.name && (
            <span className={styles["error-msg"]} id="contact-name-error">
              {errors.name.message}
            </span>
          )}
          {errors.email && (
            <span className={styles["error-msg"]} id="contact-email-error">
              {errors.email.message}
            </span>
          )}
        </div>
        <label className={styles["visually-hidden"]} htmlFor="contact-message">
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
          className={`${theme === "dark" ? styles["dark-theme-input"] : ""} ${styles.message}`}
          placeholder={t("YourMessage")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
        />

        {errors.message && (
          <p className={`${styles["error-msg"]} ${styles["mb-4"]} ${styles["mt-2"]}`} id="contact-message-error">
            {errors.message.message}
          </p>
        )}
        <div className={styles.sending}>
          <button
            className={`${styles.btn} ${styles["btn-primary"]}`}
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
