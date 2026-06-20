import { useState } from "react";

const initialState = { name: "", email: "", message: "" };

export default function ContactForm() {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | success

  function validate(v) {
    const next = {};
    if (!v.name.trim()) next.name = "Enter your name.";
    if (!v.email.trim()) next.email = "Enter your email.";
    else if (!/^\S+@\S+\.\S+$/.test(v.email)) next.email = "Enter a valid email address.";
    if (!v.message.trim()) next.message = "Add a short message.";
    return next;
  }

  function handleChange(e) {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // NOTE: this is front-end only. Wire this up to a real endpoint
    // (Formspree, EmailJS, Resend, or your own serverless function)
    // before relying on it for real messages. See README "Phase 2".
    console.log("Contact form submission:", values);
    setStatus("success");
    setValues(initialState);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-8 max-w-lg space-y-4">
      <Field
        label="Name"
        name="name"
        value={values.name}
        onChange={handleChange}
        error={errors.name}
      />
      <Field
        label="Email"
        name="email"
        type="email"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
      />
      <Field
        label="Message"
        name="message"
        as="textarea"
        rows={4}
        value={values.message}
        onChange={handleChange}
        error={errors.message}
      />

      <button
        type="submit"
        className="rounded-full bg-brand-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600"
      >
        Send message
      </button>

      <p role="status" aria-live="polite" className="text-sm text-pass">
        {status === "success" ? "Message captured locally — thanks for reaching out." : ""}
      </p>
    </form>
  );
}

function Field({ label, name, error, as = "input", ...rest }) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;
  const Component = as;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <Component
        id={id}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className="mt-1.5 w-full rounded-lg border border-line dark:border-line-dark bg-transparent px-3 py-2 text-sm outline-none focus:border-brand-500"
        {...rest}
      />
      {error && (
        <p id={errorId} className="mt-1 text-xs text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
