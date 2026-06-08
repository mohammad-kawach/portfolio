import monkeyOfficeDashboard from "../assets/img/portfolio/monkey-office-dashboard.png";
import monkeyOfficeProjects from "../assets/img/portfolio/monkey-office-projects.png";
import monkeyOfficeSales from "../assets/img/portfolio/monkey-office-sales.png";
import monkeyReisekosten from "../assets/img/portfolio/monkey-reisekosten.png";

export const socialIcons = [
  {
    href: "https://drive.google.com/file/d/1Y8QL9BeriG5UOwhpvviAQ7f9-48KTod-/view?usp=sharing",
    iconClass: "fas fa-file-alt",
    label: "CV",
  },
  {
    href: "https://www.linkedin.com/in/mohammad-kawach/",
    iconClass: "fab fa-linkedin-in",
    label: "LinkedIn",
  },
  {
    href: "https://github.com/mohammad-kawach/",
    iconClass: "fab fa-github",
    label: "GitHub",
  },
  {
    href: "https://telegram.me/Mohammad_Kawash",
    iconClass: "fab fa-telegram",
    label: "Telegram",
  },
  {
    href: "https://wa.me/+963954250979",
    iconClass: "fab fa-whatsapp",
    label: "WhatsApp",
  },
  {
    href: "https://www.codewars.com/users/mohammad-kawash",
    iconClass: "fas fa-code",
    label: "Codewars",
  },
];

export const WORK_EXPERIENCE = {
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
        IMAGES: [monkeyOfficeSales, monkeyOfficeDashboard, monkeyOfficeProjects],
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

export const EDUCATION_DATA = {
  BACHELORS_DEGREE: {
    FIELD_OF_STUDY: "IT - Software Engineering",
    UNIVERSITY: "Al-Baath University",
    DEGREE_LEVEL: "Bachelor Degree",
    DESCRIPTION: `At Al-Baath University, I pursued a Bachelor's degree in IT - Software Engineering. Throughout my academic journey, I had the opportunity to delve into a wide range of courses that equipped me with a strong foundation in various aspects of software engineering.

      One of the key areas of study was Data Structures and Algorithms (DSA), where I gained a deep understanding of fundamental data structures like arrays, linked lists, stacks, queues, trees, and graphs. I also learned different algorithms and techniques for efficient problem-solving, such as sorting, searching, and graph traversal algorithms.

      In addition to DSA, I delved into the world of Object-Oriented Programming (OOP), which provided me with a solid understanding of the principles and concepts behind building modular and reusable software components. Through hands-on projects and assignments, I honed my skills in designing classes, encapsulation, inheritance, and polymorphism, enabling me to develop robust and maintainable software solutions.

      Another significant aspect of my coursework was the exploration of software design patterns. I learned about various design patterns such as Singleton, Factory, Observer, and MVC (Model-View-Controller), which offered me valuable insights into architecting scalable and maintainable software applications. Understanding these design patterns allowed me to tackle complex software design challenges effectively.

      Moreover, my education at Al-Baath University encompassed other crucial subjects, including database management systems, web development, software testing methodologies, operating systems, and computer networks. These courses broadened my knowledge and skills in areas essential for modern software engineering.

      Throughout my studies, I had the opportunity to work on collaborative projects, participate in coding competitions, and engage in practical assignments that further reinforced my understanding of the theoretical concepts. The combination of theoretical knowledge and practical experience gained from these courses has prepared me to tackle real-world software engineering challenges with confidence.

      Overall, my education at Al-Baath University provided me with a comprehensive understanding of software engineering principles and equipped me with the necessary skills to design, develop, and maintain high-quality software systems. The knowledge and experiences gained from my coursework have been instrumental in shaping my career as a software engineer.`,
    PERCENTAGE: "74%",
    PERIOD: "October 2017 - November 2022",
  },
  // MASTERS_UNDERGRADUATE_DEGREE: {}
};

export const SKILLS = {
  MAJOR: [
    "Agile",
    "Problem Solving",
    "Data Structure & Algorithms",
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
  MINOR: ["Design Patterns", "WordPress", "PHP", "MySQL", "Java", "C++"],
};

export const MAJOR_SKILLS = [
  "Agile",
  "Problem Solving",
  "Data Structure & Algorithms",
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
];

export const MINOR_SKILLS = [
  "Design Patterns",
  "WordPress",
  "PHP",
  "MySQL",
  "Java",
  "C++",
];

export const WORKFLOW = [
  "Mobile-First",
  "CrossBrowser",
  "CrossFunctional",
  "AgileScrum",
];
