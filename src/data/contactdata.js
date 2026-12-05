import { SOCIAL_LINKS } from "./siteData";

const findSocial = (key) => SOCIAL_LINKS.find((link) => link.key === key);
const stripProtocol = (url) => url.replace(/^https?:\/\/(www\.)?/, "");

export const CONTACT_EMAIL = "geraldmutua2005@gmail.com";

// Shown as typed; the international form is used for the wa.me link (Kenya = 254).
export const CONTACT_WHATSAPP = {
  display: "0748733068",
  international: "254748733068",
};

// FUTURE INTEGRATION: paste your form endpoint here (for example a Formspree URL
// like "https://formspree.io/f/xxxxxxx"). While this is empty, the form validates
// input but does NOT claim to send anything. It offers an email-app fallback instead.
export const CONTACT_FORM_ENDPOINT = "";

const github = findSocial("github");
const linkedin = findSocial("linkedin");

// "key" maps to an icon inside Contact.jsx.
export const CONTACT_ITEMS = [
  { key: "name", label: "Name", value: "Gerald Mutua" },
  { key: "location", label: "Location", value: "Kenya" },
  {
    key: "email",
    label: "Email",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    value: CONTACT_WHATSAPP.display,
    href: `https://wa.me/${CONTACT_WHATSAPP.international}`,
    external: true,
  },
  {
    key: "github",
    label: "GitHub",
    value: stripProtocol(github.href),
    href: github.href,
    external: true,
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    value: stripProtocol(linkedin.href),
    href: linkedin.href,
    external: true,
  },
];