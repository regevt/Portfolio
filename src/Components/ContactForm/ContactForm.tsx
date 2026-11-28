import { FC, FormEvent, useState } from "react";
import "./ContactForm.css";
import { useLocale } from "../../hooks/useLocale";

// Web3Forms access keys are public by design: the key can only send mail to its owner.
const ACCESS_KEY = "e030fda0-89c4-4465-a27a-616a0ea275ed";
const ENDPOINT = "https://api.web3forms.com/submit";

type Status = "idle" | "sending" | "success" | "error";

export const ContactForm: FC = () => {
    const { t } = useLocale();
    const [status, setStatus] = useState<Status>("idle");

    const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        formData.append("access_key", ACCESS_KEY);
        formData.append("subject", `Portfolio message from ${formData.get("name")}`);
        formData.append("from_name", "Regev Makes");

        setStatus("sending");
        try {
            const response = await fetch(ENDPOINT, {
                method: "POST",
                headers: { Accept: "application/json" },
                body: formData,
            });
            const data = await response.json();
            if (!data.success) throw new Error(data.message);
            form.reset();
            setStatus("success");
        } catch {
            setStatus("error");
        }
    };

    const sending = status === "sending";

    return <form className="contact-form" onSubmit={onSubmit}>
        <div className="field-row">
            <label className="field">
                <span>{t("contact.name")}</span>
                <input type="text" name="name" autoComplete="name" required disabled={sending} />
            </label>
            <label className="field">
                <span>{t("contact.email")}</span>
                <input type="email" name="email" autoComplete="email" required disabled={sending} />
            </label>
        </div>
        <label className="field">
            <span>{t("contact.message")}</span>
            <textarea name="message" rows={6} required disabled={sending} />
        </label>

        {/* Spam trap: hidden from people, bots fill it in and Web3Forms drops the message. */}
        <input type="checkbox" name="botcheck" className="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />

        <div className="form-footer">
            <button type="submit" className="send" disabled={sending}>
                {sending ? t("contact.sending") : t("contact.send")}
            </button>
            <p className={`form-status ${status}`} role="status" aria-live="polite">
                {status === "success" && t("contact.success")}
                {status === "error" && t("contact.error")}
            </p>
        </div>
    </form>
}
