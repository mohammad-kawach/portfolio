import {
  faGithub,
  faLinkedinIn,
  faTelegram,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { faCode, type IconDefinition } from "@fortawesome/free-solid-svg-icons";
import type { ContentLabel, TranslationKey } from "../i18n";
import { productCaseStudies } from "./projects";

export const resumeUrl =
  "https://drive.google.com/file/d/1Y8QL9BeriG5UOwhpvviAQ7f9-48KTod-/view?usp=sharing";

export const socialIcons = [
  {
    href: "https://www.linkedin.com/in/mohammad-kawach/",
    icon: faLinkedinIn,
    label: "LinkedIn",
  },
  {
    href: "https://github.com/mohammad-kawach/",
    icon: faGithub,
    label: "GitHub",
  },
  {
    href: "https://telegram.me/Mohammad_Kawash",
    icon: faTelegram,
    label: "Telegram",
  },
  {
    href: "https://wa.me/+963954250979",
    icon: faWhatsapp,
    label: "WhatsApp",
  },
  {
    href: "https://www.codewars.com/users/mohammad-kawash",
    icon: faCode,
    label: "Codewars",
  },
] satisfies { href: string; icon: IconDefinition; label: string }[];

export interface ExperienceEntry {
  COMPANY_NAME: string;
  POSITION: TranslationKey;
  DESCRIPTION: TranslationKey;
  PERIOD: TranslationKey;
  LOCATION?: TranslationKey;
  CERTIFICATE_NAME?: TranslationKey | null;
  CERTIFICATE_URL?: string | null;
  PROJECTS?: string;
  CASE_STUDIES?: readonly { id: string; title: TranslationKey }[];
}

export const WORK_EXPERIENCE: Record<string, ExperienceEntry> = {
  PROSALDO_GMBH: {
    COMPANY_NAME: "ProSaldo GmbH",
    LOCATION: "PROSALDO_GMBH_LOCATION",
    POSITION: "PROSALDO_GMBH_POSITION",
    DESCRIPTION: "PROSALDO_GMBH_DESCRIPTION",
    PERIOD: "PROSALDO_GMBH_PERIOD",
    CASE_STUDIES: productCaseStudies,
  },
  AUDIOTAKES_GMBH: {
    COMPANY_NAME: "Audiotakes GmbH",
    LOCATION: "AUDIOTAKES_GMBH_LOCATION",
    POSITION: "AUDIOTAKES_GMBH_POSITION",
    DESCRIPTION: "AUDIOTAKES_GMBH_DESCRIPTION",
    CERTIFICATE_NAME: null,
    CERTIFICATE_URL: null,
    PERIOD: "AUDIOTAKES_PERIOD",
  },
  DIGITAL_EDGE: {
    COMPANY_NAME: `Digital Edge`,
    POSITION: "digitalEdgePosition",
    DESCRIPTION: "digitalEdgeDescription",
    CERTIFICATE_NAME: "digitalEdgeCertificate",
    CERTIFICATE_URL: `https://drive.google.com/file/d/1HBNGiAGYUKv4QgeOGbi0JM0oRO3I8Cof/view?usp=sharing`,
    PERIOD: "DIGITAL_EDGE_Period",
  },
  INNOVURA: {
    COMPANY_NAME: "INNOVURA",
    POSITION: "frontEndDeveloper",
    DESCRIPTION: "innovuraDescription",
    CERTIFICATE_NAME: "innovuraCertificate",
    CERTIFICATE_URL:
      "https://drive.google.com/file/d/1hluV3RDj4d5SDm59z0daTXcFby5MvF8f/view?usp=sharing",
    PROJECTS: "https://www.innovura.io/solutions/",
    PERIOD: "Innovura_Period",
  },
  UCT: {
    COMPANY_NAME: "Unlimited Creative Solutions - UCT",
    POSITION: "wordPressDeveloper",
    DESCRIPTION: "UCTDescription",
    PERIOD: "UCT_Period",
  },
};

export const skillGroups = [
  {
    heading: "SkillLanguages",
    skills: ["C#", "TypeScript", "Python", "JavaScript", "PHP", "Java", "C++"],
  },
  {
    heading: "SkillDatabases",
    skills: ["PostgreSQL", "MongoDB", "MySQL"],
  },
  {
    heading: "SkillApplicationDevelopment",
    skills: [
      "React", "Next.js", "Laravel", "Livewire", "Astro", "Node.js",
      "WordPress", "Redux", "Zustand", "jQuery",
    ],
  },
  {
    heading: "SkillDataAndML",
    skills: ["NumPy", "Pandas", "Matplotlib", { label: "SkillModelEvaluation" }],
  },
  {
    heading: "SkillInterfaceDevelopment",
    skills: ["HTML", "CSS", "Sass", "Less", "Bootstrap", "Tailwind CSS", "Material UI", "shadcn/ui"],
  },
  {
    heading: "SkillEngineeringPractices",
    skills: [
      "Git",
      { label: "SkillAlgorithms" },
      { label: "SkillDesignPatterns" },
      { label: "Mobile-First" },
      { label: "CrossBrowser" },
      { label: "CrossFunctional" },
      { label: "AgileScrum" },
    ],
  },
] satisfies { heading: TranslationKey; skills: ContentLabel[] }[];
