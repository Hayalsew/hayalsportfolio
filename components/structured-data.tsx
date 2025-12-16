import { siteConfig } from "@/lib/config";

export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: "Elite Full-Stack Developer",
    description: "Next.js Performance Pioneer. Architecting High-End Digital Products for Scale.",
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    sameAs: [
      siteConfig.social.github,
      siteConfig.social.linkedin,
      siteConfig.social.instagram,
    ],
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "Full-Stack Development",
      "Performance Optimization",
      "Web Development",
    ],
    alumniOf: {
      "@type": "Organization",
      name: "Hayal's Tech",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

