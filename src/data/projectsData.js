// Editable project content.
//
// - "image": { src, alt } for a screenshot in public/images/. Use null if none yet.
//   Describe what the screenshot actually shows in "alt".
// - "github" and "demo": paste real URLs when they exist. While empty, the card shows
//   a disabled "soon" button instead of a link.
// - "topics": focus areas taken from each project's description.
// - "tech": add the real technologies you used. While empty, the card shows a
//   "Tech stack: to be added" placeholder. Nothing is assumed.

export const PROJECTS = [
  {
    id: "smartqueue",
    title: "SmartQueue",
    category: "Web Development",
    status: "Academic Project",
    description:
      "A healthcare appointment and queue management system designed to improve patient flow, reduce waiting times and make healthcare services more efficient.",
    topics: ["Healthcare", "Appointments", "Queue management"],
    tech: [],
    image: { src: "/images/smartqueue.png", alt: "Screenshot of the SmartQueue application" },
    github: "",
    demo: "",
  },
  {
    id: "ict-helpdesk",
    title: "ICT Helpdesk Management System",
    category: "IT Systems",
    status: "In Progress",
    description:
      "An ICT support management system designed to help organizations manage technical support requests, incidents and troubleshooting activities.",
    topics: ["Support requests", "Incident management", "Troubleshooting"],
    tech: [],
    image: {
      src: "/images/ict-helpdesk.png",
      alt: "Screenshot of the ICT Helpdesk Management System",
    },
    github: "",
    demo: "",
  },
  {
    id: "network-monitoring",
    title: "Smart Network Monitoring System",
    category: "Networking",
    status: "In Progress",
    description:
      "A web-based network monitoring concept designed to monitor network infrastructure, connectivity and device availability.",
    topics: ["Network monitoring", "Connectivity", "Device availability"],
    tech: [],
    image: null,
    github: "",
    demo: "",
  },
  {
    id: "web-security-lab",
    title: "Web Application Security Lab",
    category: "Cybersecurity",
    status: "Learning Project",
    description:
      "A practical cybersecurity learning project focused on web application security, vulnerability identification and authorized security testing.",
    topics: ["Web app security", "Vulnerability identification", "Authorized testing"],
    tech: [],
    image: null,
    github: "",
    demo: "",
  },
];