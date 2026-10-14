import ProjectsSection from "@/components/projects/ProjectsSection";
import { PROJECTS_DATA } from "@/data/projectsData";

export const metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore full-stack web applications and software engineering case studies built by Amirul Islam using MERN Stack, Next.js, TypeScript, Tailwind CSS, Stripe, and MongoDB.",
  alternates: {
    canonical: "https://amirulislam.vercel.app/projects",
  },
  keywords: [
    "Amirul Islam projects",
    "MERN stack projects",
    "Next.js portfolio projects",
    "full stack web projects Bangladesh",
    "React developer portfolio",
    "ZendaFund",
    "ZenithMind AI",
    "GymVortex",
    "Veluxora",
  ],
  openGraph: {
    title: "Projects & Portfolio | Amirul Islam — Full Stack Developer",
    description:
      "Explore full-stack web applications and case studies built by Amirul Islam using MERN Stack and Next.js.",
    url: "https://amirulislam.vercel.app/projects",
    siteName: "Amirul Islam — Full Stack Developer",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Amirul Islam Projects & Case Studies",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects & Portfolio | Amirul Islam — Full Stack Developer",
    description:
      "Explore full-stack web applications and case studies built by Amirul Islam using MERN Stack and Next.js.",
    creator: "@amirulislambd",
    images: ["/og-image.jpg"],
  },
};

// Server component — renders ProjectsSection with pre-fetched data
export default function ProjectsPage() {
  return <ProjectsSection projects={PROJECTS_DATA} />;
}

