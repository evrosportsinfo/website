
import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

type FormValues = {
  name: string;
  email: string;
  organisation: string;
  message: string;
};

const initialValues: FormValues = {
  name: "",
  email: "",
  organisation: "",
  message: "",
};

export function EnquiryForm() {
  const [values, setValues] = useState<FormValues>(initialValues);

  function updateField(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = [
      "*EVRO | NEW PROJECT ENQUIRY*",
      "_Custom Apparel & Sportswear Manufacturing_",
      "",
      "━━━━━━━━━━━━━━━━━━",
      "*CLIENT INFORMATION*",
      "",
      `*Name:* ${values.name.trim()}`,
      `*Email:* ${values.email.trim()}`,
      `*Company / Team:* ${values.organisation.trim() || "_Not provided_"}`,
      "",
      "━━━━━━━━━━━━━━━━━━",
      "*PROJECT MESSAGE*",
      "",
      values.message.trim() || "_No additional message provided._",
      "",
      "━━━━━━━━━━━━━━━━━━",
      "_Enquiry submitted via the EVRO website._",
    ].join("\n");

    const whatsappURL = `https://wa.me/923338555361?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    // Clear all form fields after submission.
    setValues(initialValues);
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Name *</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Your full name"
          />
        </div>

        <div className="field">
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="name@example.com"
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="organisation">
          Company / Team / Organisation
        </label>
        <input
          id="organisation"
          name="organisation"
          type="text"
          autoComplete="organization"
          value={values.organisation}
          onChange={(event) => updateField("organisation", event.target.value)}
          placeholder="Who is this project for?"
        />
      </div>

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows={7}
          value={values.message}
          onChange={(event) => updateField("message", event.target.value)}
          placeholder="Tell us about your project, products, quantities and customisation requirements."
        />
        <p className="field-help">
          Share any details that will help us understand your project.
        </p>
      </div>

      <button
        className="btn-primary w-full justify-center sm:w-auto"
        type="submit"
      >
        Send via WhatsApp
        <ArrowRight size={18} aria-hidden="true" />
      </button>
    </form>
  );
}
