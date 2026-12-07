import type { TranslationKey } from "../i18n";
import monkeyOfficeDashboard from "../assets/img/portfolio/monkey-office-dashboard.png";
import monkeyOfficeProjects from "../assets/img/portfolio/monkey-office-projects.png";
import monkeyOfficeSales from "../assets/img/portfolio/monkey-office-sales.png";
import monkeyReisekosten from "../assets/img/portfolio/monkey-reisekosten.png";

type CaseStudy = {
  id: string;
  title: TranslationKey;
  headline: TranslationKey;
  description: TranslationKey;
  contributions: readonly { label: TranslationKey; detail: TranslationKey }[];
  screenshots: readonly { image: ImageMetadata; alt: TranslationKey }[];
  productUrl: string;
  productLinkLabel: TranslationKey;
};

export const productCaseStudies = [
  {
    id: "monkey-office",
    title: "PROSALDO_MONKEY_OFFICE_PROJECT_NAME",
    headline: "projectMonkeyOffice.headline",
    description: "projectMonkeyOffice.description",
    contributions: [
      { label: "projectMonkeyOffice.chartsLabel", detail: "projectMonkeyOffice.charts" },
      { label: "projectMonkeyOffice.quotesLabel", detail: "projectMonkeyOffice.quotes" },
      { label: "projectMonkeyOffice.addressesLabel", detail: "projectMonkeyOffice.addresses" },
    ],
    screenshots: [
      { image: monkeyOfficeDashboard, alt: "projectMonkeyOffice.dashboardAlt" },
      { image: monkeyOfficeSales, alt: "projectMonkeyOffice.salesAlt" },
      { image: monkeyOfficeProjects, alt: "projectMonkeyOffice.projectsAlt" },
    ],
    productUrl: "https://www.monkey-office.de/products/monkeyoffice/index.php",
    productLinkLabel: "projectMonkeyOffice.link",
  },
  {
    id: "monkey-reisekosten",
    title: "PROSALDO_MONKEY_REISEKOSTEN_PROJECT_NAME",
    headline: "projectMonkeyReisekosten.headline",
    description: "projectMonkeyReisekosten.description",
    contributions: [
      { label: "projectMonkeyReisekosten.datesLabel", detail: "projectMonkeyReisekosten.dates" },
      { label: "projectMonkeyReisekosten.signInLabel", detail: "projectMonkeyReisekosten.signIn" },
      { label: "projectMonkeyReisekosten.importLabel", detail: "projectMonkeyReisekosten.import" },
    ],
    screenshots: [
      { image: monkeyReisekosten, alt: "PROSALDO_MONKEY_REISEKOSTEN_IMAGE_ALT" },
    ],
    productUrl: "https://www.monkey-office.de/products/monkeyreisekosten/index.php",
    productLinkLabel: "projectMonkeyReisekosten.link",
  },
] as const satisfies readonly CaseStudy[];
