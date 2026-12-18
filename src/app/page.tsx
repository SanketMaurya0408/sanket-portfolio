import { SectionDivider } from "@/components/MotionPrimitives";
import { EDUCATION, PROFILE } from "@/data/portfolio";
import { fetchGitHubDashboardData } from "@/lib/github";
import { getSiteUrl } from "@/lib/site";
import { AboutSection } from "@/sections/AboutSection";
import { ContactSection } from "@/sections/ContactSection";
import { EducationSection } from "@/sections/EducationSection";
import { GitHubSection } from "@/sections/GitHubSection";
import { HeroSection } from "@/sections/HeroSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { SkillsSection } from "@/sections/SkillsSection";

export const revalidate = 3600;

export default async function HomePage() {
  const githubData = await fetchGitHubDashboardData();
  const siteUrl = getSiteUrl();

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: PROFILE.title,
    url: siteUrl,
    email: `mailto:${PROFILE.email}`,
    telephone: PROFILE.phone,
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: EDUCATION.institution,
    },
    sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <HeroSection />
      <SectionDivider />
      <AboutSection />
      <SectionDivider />
      <SkillsSection />
      <SectionDivider />
      <ProjectsSection />
      <SectionDivider />
      <EducationSection />
      <SectionDivider />
      <GitHubSection data={githubData} />
      <SectionDivider />
      <ContactSection />
    </>
  );
}
