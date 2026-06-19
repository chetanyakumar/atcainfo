import { portfolioProjects } from "./portfolio";

export const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/career", label: "Career" },
];

export const footerMenuLinks = [
  { href: "/", label: "Home" },
  { href: "/coming-soon", label: "Cookies" },
  { href: "/coming-soon", label: "Help" },
  { href: "/faqs", label: "FAQs" },
];

/** Footer gallery thumbnails linked to portfolio case studies */
export const galleryItems = portfolioProjects.map((project) => ({
  image: project.image,
  href: `/portfolio/${project.slug}`,
  title: project.title,
}));
