const terms = [
  {
    title: "1. Introduction",
    content: `Welcome to CodexaForge. These Terms & Conditions govern your access and use of our website, services, and digital products. By using our site, you agree to comply with them fully.`,
  },
  {
    title: "2. Services",
    content: `We offer web design and development services through predefined packages: Basic, Standard, and Premium. Each package varies in scope, timeline, and features, and is described in detail on our Packages page.`,
  },
  {
    title: "3. Project Workflow",
    content: `Once you purchase a package, we will contact you to gather requirements, agree on timelines, and start the design or development process. You are expected to provide timely feedback and necessary content to avoid delays.`,
  },
  {
    title: "4. Payments",
    content: `All payments must be made in advance through our secure third-party payment platform (e.g., PayFast). We do not begin any project until full payment is received and verified.`,
  },
  {
    title: "5. Intellectual Property",
    content: `Upon final payment, all source code, design files, and content created for your project will belong to you. We reserve the right to showcase the work in our portfolio unless you request otherwise.`,
  },
  {
    title: "6. User Responsibilities",
    content: `You agree not to misuse our services or request any illegal or unethical work. You must also ensure that the content and materials you provide do not infringe on third-party rights.`,
  },
  {
    title: "7. Limitation of Liability",
    content: `CodexaForge is not responsible for indirect, incidental, or consequential damages related to your use of our services. Our total liability is limited to the amount you paid us for the project.`,
  },
  {
    title: "8. Modifications",
    content: `We may update these Terms & Conditions at any time. Continued use of our site or services after changes indicates your acceptance of the updated terms.`,
  },
  {
    title: "9. Contact",
    content: `For any concerns, inquiries, or support needs, please contact us through the form on our website or via email at support@codexaforge.com.`,
  },
  {
    title: "10. Privacy Policy",
    content: `We respect your privacy. Any personal information you provide is used solely to fulfill your project or contact you. We do not sell, rent, or share your data with third parties.`,
  },
  {
    title: "11. Return / Refund Policy",
    content: `Because we offer custom digital services, returns are not applicable. Refunds are only issued if we are unable to begin or deliver a project for reasons on our end. No refunds are available once the project has started.`,
  },
  {
    title: "12. Service / Delivery Policy",
    content: `Our services are delivered digitally. After ordering, we will initiate your project within 1–2 business days. All updates and final files will be delivered via email, drive links, or your chosen method.`,
  },
];

// Render content to HTML
const contentSection = document.getElementById("terms-content");
terms.forEach((term) => {
  const id = term.title
    .toLowerCase()
    .split(".")[1]
    .trim()
    .replace(/\s+/g, "-")
    .replace(/\//g, "-");
  const section = document.createElement("div");
  section.innerHTML = `
    <h2 id="${id}-policy" class="text-xl font-semibold text-yellow-300 mb-2">${term.title}</h2>
    <p>${term.content}</p>
  `;
  contentSection.appendChild(section);
});

// Update last modified date
document.getElementById("last-updated").textContent =
  new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
