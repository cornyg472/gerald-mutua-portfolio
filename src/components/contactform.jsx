import { useRef, useState } from "react";
import { Check, Mail, Send, X } from "lucide-react";
import { CONTACT_EMAIL } from "../data/contactdata";
import { isContactFormConfigured, sendMessage } from "../services/sendmessage";
import FormField from "./formfield";

const INITIAL_VALUES = { name: "", email: "", subject: "", message: "" };
const IDLE = { state: "idle", message: "" };
const MESSAGE_MAX = 1000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Keys are added in visual order, so the first key is the first invalid field.
function validate(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) errors.name = "Please enter your full name.";
  else if (name.length < 2) errors.name = "Your name must be at least 2 characters.";

  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "Enter a valid email, like name@example.com.";

  if (!subject) errors.subject = "Please enter a subject.";
  else if (subject.length < 3) errors.subject = "The subject must be at least 3 characters.";

  if (!message) errors.message = "Please write a message.";
  else if (message.length < 10) errors.message = "Your message must be at least 10 characters.";
  else if (message.length > MESSAGE_MAX)
    errors.message = `Your message must be ${MESSAGE_MAX} characters or fewer.`;

  return errors;
}

function buildMailto(values) {
  const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    values.subject.trim()
  )}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm() {
  const formRef = useRef(null);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState(IDLE);

  const errors = validate(values);
  const isLoading = status.state === "loading";
  // Show an error once a field was visited, or after the first submit attempt.
  const errorFor = (field) => (touched[field] || submitted ? errors[field] : undefined);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (status.state !== "idle" && status.state !== "loading") setStatus(IDLE);
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isLoading) return;

    setSubmitted(true);

    const firstInvalid = Object.keys(errors)[0];
    if (firstInvalid) {
      formRef.current?.elements.namedItem(firstInvalid)?.focus();
      return;
    }

    // Honeypot: real people never see or fill this field; simple bots often do.
    if (formRef.current?.elements.namedItem("website")?.value) return;

    // No email service configured: be honest instead of pretending to send.
    if (!isContactFormConfigured) {
      setStatus({ state: "unconfigured", message: "" });
      return;
    }

    setStatus({ state: "loading", message: "" });
    try {
      await sendMessage({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      });
      setStatus({ state: "success", message: "" });
      setValues(INITIAL_VALUES);
      setTouched({});
      setSubmitted(false);
    } catch (error) {
      setStatus({
        state: "error",
        message: error instanceof Error ? error.message : "Something went wrong.",
      });
    }
  };

  return (
    <div className="rounded-2xl bg-linear-to-br from-neon/40 via-white/5 to-aqua/40 p-px shadow-[0_0_60px_-20px_rgba(0,255,156,0.3)]">
      <div className="overflow-hidden rounded-[15px] bg-panel/90 backdrop-blur-xl">
        {/* Title bar (matches the terminal and profile cards) */}
        <div
          aria-hidden="true"
          className="flex items-center gap-2 border-b border-white/10 bg-white/3 px-4 py-3"
        >
          <span className="size-3 rounded-full bg-red-500/70" />
          <span className="size-3 rounded-full bg-yellow-400/70" />
          <span className="size-3 rounded-full bg-neon/70" />
          <span className="ml-3 font-mono text-xs text-slate-500">new_message.sh</span>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          aria-label="Contact form"
          className="p-6 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              name="name"
              label="Full Name"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errorFor("name")}
            />
            <FormField
              name="email"
              label="Email Address"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errorFor("email")}
            />
          </div>

          <FormField
            className="mt-5"
            name="subject"
            label="Subject"
            type="text"
            autoComplete="off"
            placeholder="What is this about?"
            value={values.subject}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errorFor("subject")}
          />

          <FormField
            className="mt-5"
            name="message"
            label="Message"
            multiline
            rows={6}
            maxLength={MESSAGE_MAX}
            placeholder="Tell me about your project or opportunity…"
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errorFor("message")}
            hint={`${values.message.length}/${MESSAGE_MAX}`}
          />

          {/* Honeypot field (hidden from people and assistive tech) */}
          <div aria-hidden="true" className="absolute -left-2499.75 h-0 w-0 overflow-hidden">
            <label htmlFor="contact-website">Leave this field empty</label>
            <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            aria-busy={isLoading}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-neon px-6 py-3 font-mono text-sm font-semibold tracking-wide text-ink shadow-[0_0_24px_-4px_rgba(0,255,156,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_36px_-2px_rgba(0,255,156,0.8)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 sm:w-auto"
          >
            {isLoading ? (
              <>
                <span
                  aria-hidden="true"
                  className="size-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink"
                />
                Sending…
              </>
            ) : (
              <>
                <Send className="size-4" aria-hidden="true" />
                Send Message
              </>
            )}
          </button>

          {/* Status messages */}
          <div aria-live="polite" className="mt-5 empty:hidden">
            {status.state === "success" && (
              <div
                role="status"
                className="animate-fade-up flex items-start gap-3 rounded-lg border border-neon/40 bg-neon/10 p-4 text-sm text-neon"
              >
                <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <p>Message sent. Thank you for reaching out. I’ll reply as soon as I can.</p>
              </div>
            )}

            {status.state === "error" && (
              <div
                role="alert"
                className="animate-fade-up flex items-start gap-3 rounded-lg border border-red-400/40 bg-red-400/10 p-4 text-sm text-red-300"
              >
                <X className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <p>
                  {status.message} You can also email me directly at{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-semibold underline underline-offset-2"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              </div>
            )}

            {status.state === "unconfigured" && (
              <div
                role="status"
                className="animate-fade-up rounded-lg border border-yellow-400/40 bg-yellow-400/10 p-4 text-sm text-yellow-200"
              >
                <p>
                  <strong className="font-semibold">Your message has not been sent.</strong> This
                  form isn’t connected to an email service yet. Your details look valid, so you can
                  send the same message from your email app instead:
                </p>
                <a
                  href={buildMailto(values)}
                  className="mt-3 inline-flex items-center gap-2 rounded-lg border border-yellow-400/50 px-4 py-2 font-mono text-xs font-semibold text-yellow-100 transition-colors hover:bg-yellow-400/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  Open in email app
                </a>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}