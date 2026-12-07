import {
  faGithub,
  faLinkedinIn,
  faTelegram,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import {
  faCode,
  faFileLines,
  type IconDefinition,
} from "@fortawesome/free-solid-svg-icons";
import type { ContentLabel, TranslationKey } from "../i18n";
import monkeyOfficeDashboard from "../assets/img/portfolio/monkey-office-dashboard.png";
import monkeyOfficeProjects from "../assets/img/portfolio/monkey-office-projects.png";
import monkeyOfficeSales from "../assets/img/portfolio/monkey-office-sales.png";
import monkeyReisekosten from "../assets/img/portfolio/monkey-reisekosten.png";

export const socialIcons = [
  {
    href: "https://drive.google.com/file/d/1Y8QL9BeriG5UOwhpvviAQ7f9-48KTod-/view?usp=sharing",
    icon: faFileLines,
    label: { label: "Resume" },
  },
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
] satisfies { href: string; icon: IconDefinition; label: ContentLabel }[];

type ExperienceProject = {
  NAME: TranslationKey;
  DESCRIPTION: TranslationKey;
  URL?: string;
} & (
  | { IMAGES: ImageMetadata[]; ALT: TranslationKey }
  | { IMAGES?: never; ALT?: never }
);

export interface ExperienceEntry {
  COMPANY_NAME: string;
  POSITION: TranslationKey;
  DESCRIPTION: TranslationKey;
  PERIOD: TranslationKey;
  LOCATION?: TranslationKey;
  CERTIFICATE_NAME?: TranslationKey | null;
  CERTIFICATE_URL?: string | null;
  PROJECTS?: string | ExperienceProject[];
}

export const WORK_EXPERIENCE: Record<string, ExperienceEntry> = {
  PROSALDO_GMBH: {
    COMPANY_NAME: "ProSaldo GmbH",
    LOCATION: "PROSALDO_GMBH_LOCATION",
    POSITION: "PROSALDO_GMBH_POSITION",
    DESCRIPTION: "PROSALDO_GMBH_DESCRIPTION",
    PERIOD: "PROSALDO_GMBH_PERIOD",
    PROJECTS: [
      {
        NAME: "PROSALDO_MONKEY_OFFICE_PROJECT_NAME",
        DESCRIPTION: "PROSALDO_MONKEY_OFFICE_PROJECT_DESCRIPTION",
        URL: "https://www.monkey-office.de/products/monkeyoffice/index.php",
        IMAGES: [
          monkeyOfficeSales,
          monkeyOfficeDashboard,
          monkeyOfficeProjects,
        ],
        ALT: "PROSALDO_MONKEY_OFFICE_IMAGE_ALT",
      },
      {
        NAME: "PROSALDO_MONKEY_REISEKOSTEN_PROJECT_NAME",
        DESCRIPTION: "PROSALDO_MONKEY_REISEKOSTEN_PROJECT_DESCRIPTION",
        URL: "https://www.monkey-office.de/products/monkeyreisekosten/index.php",
        IMAGES: [monkeyReisekosten],
        ALT: "PROSALDO_MONKEY_REISEKOSTEN_IMAGE_ALT",
      },
      {
        NAME: "PROSALDO_INTERNAL_PROJECTS_NAME",
        DESCRIPTION: "PROSALDO_INTERNAL_PROJECTS_DESCRIPTION",
      },
    ],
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

export const SKILLS = {
  MajorSkills: [
    { label: "SkillAgile" },
    { label: "SkillProblemSolving" },
    { label: "SkillAlgorithms" },
    "HTML",
    "CSS",
    "JavaScript",
    "JQuery",
    "TypeScript",
    "Bootstrap",
    "Tailwind CSS",
    "SASS",
    "React JS",
    "Next JS",
    "Redux",
    "Zustand",
    "Material UI",
    "Shadcn UI",
    "Python",
  ],
  MinorSkills: [
    { label: "SkillDesignPatterns" },
    "WordPress",
    "PHP",
    "MySQL",
    "Java",
    "C++",
  ],
} satisfies Partial<Record<TranslationKey, ContentLabel[]>>;

export const WORKFLOW = [
  "Mobile-First",
  "CrossBrowser",
  "CrossFunctional",
  "AgileScrum",
] as const satisfies readonly TranslationKey[];
