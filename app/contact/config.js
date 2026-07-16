// ─────────────────────────────────────────────────────────────
//  Contact page configuration — fill in your real values here.
// ─────────────────────────────────────────────────────────────

export const CONTACT = {
  email: "jerome.lin@epita.fr",

  linkedin: "https://www.linkedin.com/in/jerome-lin-epita/",

  github: "https://github.com/Starlight-25",

  // Set to null to hide the Instagram card
  instagram: "https://www.instagram.com/jerome.ln25/",

  // Where you're based, shown in the footer
  location: "Paris, France",

  // Resume PDF served from public/CV.pdf
  cvHref: "/CV.pdf",
};

// EmailJS credentials — create a free account at https://www.emailjs.com/
// then add an email service + a template and copy the three IDs below.
// The template must use these variables: {{from_name}}, {{reply_to}}, {{message}}
export const EMAILJS = {
  serviceId: "YOUR_SERVICE_ID", // TODO
  templateId: "YOUR_TEMPLATE_ID", // TODO
  publicKey: "YOUR_PUBLIC_KEY", // TODO
};
