import { CONTACT_FORM_ENDPOINT } from "../data/contactData";

export const isContactFormConfigured = Boolean(CONTACT_FORM_ENDPOINT);

/**
 * Sends the contact message to the configured endpoint.
 * Works with form services that accept a JSON POST (such as Formspree).
 * For a different provider (EmailJS, your own API, etc.), change only this function.
 * Throws an Error with a user-friendly message when sending fails.
 */
export async function sendMessage({ name, email, subject, message }) {
  if (!isContactFormConfigured) {
    throw new Error("The contact form is not connected to an email service yet.");
  }

  let response;
  try {
    response = await fetch(CONTACT_FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name, email, subject, message }),
    });
  } catch {
    throw new Error("Network error. Please check your connection and try again.");
  }

  if (!response.ok) {
    throw new Error("The message could not be delivered. Please try again.");
  }
}