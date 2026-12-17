// Central place for editable site content.

export const PROFILE = {
  name: "Gerald Mutua",
  title: "Cybersecurity Enthusiast & ICT Professional",
  tagline: "Cybersecurity Enthusiast | ICT Professional | Web Developer",
  introduction:
    "I explore technology, build digital solutions, and develop secure systems that solve real-world problems.",
  description:
    "I explore cybersecurity, build modern web applications, and develop technical solutions that make digital systems more secure and efficient.",
  location: "Kenya",
};

// Put your CV PDF in the /public folder with exactly this file name,
// or change the path below to match your file.
export const CV_URL = "/Gerald_Mutua.pdf";

export const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" },
];

// EDIT ME: replace the LinkedIn placeholder with your real profile URL.
export const SOCIAL_LINKS = [
  { key: "github", label: "GitHub", href: "https://github.com/cornyg472" },
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/your-username" },
];

/* ------------------------------------------------------------------ */
/* About section                                                       */
/* ------------------------------------------------------------------ */

// Each string becomes one paragraph in the biography.
export const ABOUT = {
  heading: "About Me",
  bio: [
    "I'm Gerald Mutua, an ICT professional who recently completed a Diploma in ICT at Kabete National Polytechnic in Kenya.. I’m drawn to the way technology can solve real problems, and especially to the security side of it: understanding how systems work so I can help make them harder to break.",
    "My main focus is cybersecurity and web application security. I enjoy learning how web applications are built, how they can be tested, and how common weaknesses can be prevented. That curiosity pairs naturally with web development, where I build modern, responsive interfaces with React and Tailwind CSS.",
    "Beyond that, I’m interested in networking and IT support, the practical, hands-on work of keeping systems connected, running and usable. I’m looking for opportunities to apply what I’ve learned, keep growing, and contribute to real projects.",
  ],
};

export const EDUCATION = {
  institution: "Kabete National Polytechnic",
  status: "Open to internships and entry-level opportunities",
  country: "Kenya",
  summary:
    "Studying Information and Communication Technology with a growing focus on cybersecurity, web development, networking and IT support.",
};

// "icon" keys are mapped to Lucide icons inside About.jsx.
export const INTERESTS = [
  {
    icon: "security",
    title: "Cybersecurity & Web App Security",
    description: "Understanding how systems are attacked so they can be better defended.",
  },
  {
    icon: "web",
    title: "Web Development",
    description: "Building responsive, modern interfaces with React and Tailwind CSS.",
  },
  {
    icon: "network",
    title: "Networking",
    description: "Learning how networks are built, connected and troubleshot.",
  },
  {
    icon: "support",
    title: "IT Support",
    description: "Solving everyday hardware, software and system problems.",
  },
];

// Rows shown in the terminal-style profile card.
export const PROFILE_DETAILS = [
  { label: "name", value: "Gerald Mutua" },
  { label: "status", value: "Final-year ICT student" },
  { label: "institution", value: "Kabete National Polytechnic" },
  { label: "location", value: "Kenya" },
  { label: "focus", value: "Cybersecurity & web application security" },
  { label: "interests", value: "Web development, networking, IT support" },
  { label: "availability", value: "Available for opportunities", highlight: true },
];

// Profile photo shown in the About section. Put the file in public/images/.
export const PROFILE_IMAGE = {
  src: "/images/my-photo.jpeg",
  alt: "Portrait of Gerald Mutua",
};

/* ------------------------------------------------------------------ */
/* Skills section                                                      */
/* ------------------------------------------------------------------ */

// "icon" keys are mapped to Lucide icons inside Skills.jsx.
// "accent" is either "neon" or "aqua".
export const SKILL_CATEGORIES = [
  {
    id: "web",
    icon: "web",
    accent: "aqua",
    title: "Web Development",
    description: "Building responsive, modern interfaces for the web.",
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    id: "security",
    icon: "security",
    accent: "neon",
    title: "Cybersecurity",
    description: "Learning how systems are tested and secured, with a focus on web applications.",
    items: ["Kali Linux", "Web application security fundamentals", "Security testing concepts"],
  },
  {
    id: "networking",
    icon: "network",
    accent: "neon",
    title: "Networking",
    description: "Understanding how devices communicate and how to diagnose connection issues.",
    items: ["TCP/IP", "DNS", "LAN/WAN", "Network troubleshooting"],
  },
  {
    id: "support",
    icon: "support",
    accent: "aqua",
    title: "IT Support",
    description: "Keeping systems running and solving everyday technical problems.",
    items: ["Windows administration", "Linux", "Hardware and software troubleshooting"],
  },
];
