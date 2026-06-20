/**
 * Single source of truth for all resume content.
 * Swap any field here — nothing in /components should hard-code copy.
 *
 * @typedef {Object} ProjectEngagement
 * @property {string} client
 * @property {string} tools
 * @property {string} duration
 * @property {boolean} [current]
 * @property {string[]} points
 *
 * @typedef {Object} ExperienceBlock
 * @property {string} company
 * @property {string} title
 * @property {ProjectEngagement[]} projects
 *
 * @typedef {Object} SkillGroup
 * @property {string} category
 * @property {string[]} items
 */

export const personal = {
  name: "Abinesha Kanagasabapathy",
  title: "Senior Automation Engineer",
  location: "Malaysia (Employment Pass)",
  phones: ["+91 9524353479", "+60 148607036"],
  email: "abivahini005@gmail.com",
  linkedin: "#", // TODO: paste your public LinkedIn URL here
  languages: ["English", "Tamil"],
  resumeFile: "/resume/Abinesha_Kanagasabapathy_Resume.pdf",
};

export const summary =
  "Results-driven Senior Automation Engineer with over 8 years of experience in software testing and automation across banking, payments, ERP, and enterprise applications. Expertise in automation framework development, regression automation, and end-to-end testing using Tosca and UFT. Proven track record of reducing manual testing effort by up to 80% through scalable automation solutions. Experienced in leading teams, managing stakeholders, and delivering high-quality releases in Agile environments.";

/** Headline stats rendered in the hero's pipeline strip */
export const heroStats = [
  { label: "Years Experience", value: "8+" },
  { label: "Scripts Automated", value: "5,138+" },
  { label: "Manual Effort Cut", value: "80%" },
  { label: "Client Engagements", value: "6" },
];

/** @type {SkillGroup[]} */
export const skillGroups = [
  {
    category: "Automation Tools",
    items: ["Tricentis Tosca", "UFT", "Selenium (Python)", "ALM", "Jenkins"],
  },
  {
    category: "Test Management & Defects",
    items: ["JIRA", "Bugzilla", "qTest", "RQM", "Confluence", "GitLab"],
  },
  {
    category: "Testing Types",
    items: ["Functional", "System", "Regression", "Integration", "SIT", "End-to-End", "Smoke"],
  },
  {
    category: "Technologies",
    items: ["SAP Fiori", "Oracle ERP", "Mainframe", "Desktop Applications"],
  },
  {
    category: "Framework & Process",
    items: ["Automation Framework Design", "CI/CD Integration", "Test Planning", "Defect Management"],
  },
  {
    category: "Payment Applications",
    items: ["Swift Alliance", "PEMS", "Velocity", "Net Reveal", "DDA", "ISCAP"],
  },
  {
    category: "Desktop Applications",
    items: ["SIBS (AS400)", "IBAS", "Tandem"],
  },
  {
    category: "Methodologies",
    items: ["Agile", "Waterfall"],
  },
];

export const strengths = [
  "Excellent communication & interpersonal skills",
  "Great adaptability and collaboration",
  "Highly motivated, proactive, hardworking and result-oriented",
];

/** @type {ExperienceBlock[]} */
export const experience = [
  {
    company: "Optimum Info Solutions (M) Sdn Bhd",
    title: "Senior Automation Engineer",
    projects: [
      {
        client: "OCBC Bank",
        tools: "Tosca, JIRA, Confluence, Jenkins",
        duration: "Oct 2023 – Mar 2025",
        points: [
          "Automated multiple desktop and mainframe applications including SIBS, Tandem and IBAS.",
          "Partnered with the functional team to source test data for regression projects.",
          "Maintained regression suites across SAA (SG, MY), PEMS and IBAS.",
          "Built a regression pack that cut manual effort from 70 hours to 16 hours.",
          "Worked on TDS, DEX setup, CI/CD pipeline and Vision AI initiatives.",
          "Built deep knowledge of payments functional flows to automate scripts without leakage.",
        ],
      },
      {
        client: "Bank Negara Malaysia",
        tools: "UFT, ALM, Bugzilla",
        duration: "Apr 2025 – Present",
        current: true,
        points: [
          "Ramped up quickly on UFT to support System Integration Testing (SIT) across multiple applications.",
          "Owns requirement analysis, test planning, project tracking and SIT plan preparation.",
          "Delivered 500+ automated test scripts within defined project timelines.",
          "Independently handles execution, defect logging and monthly regression cycles.",
          "Runs multiple parallel projects while improving framework efficiency via reusable components.",
          "Extended automation expertise into Selenium with Python on a cross-tool initiative.",
        ],
      },
    ],
  },
  {
    company: "Accenture Services Pvt Ltd, India",
    title: "Quality Engineering Specialist (Team Lead)",
    projects: [
      {
        client: "First Data",
        tools: "Tosca, JIRA, Oracle HCM, RQM",
        duration: "Aug 2017 – Mar 2020",
        points: [
          "Owned governance decks, myWizard data and daily stakeholder status reporting.",
          "Managed test case and defect uploads in the quality and defect-containment tools.",
          "Drove automation requirement gathering, converting manual cases to automated regression.",
          "Built a regression pack that reduced JobPose application effort from 45 hours to 3 hours.",
          "Scanned modules and built reusable Tosca libraries for the automation suite.",
        ],
      },
      {
        client: "Iron Mountain",
        tools: "Tosca, qTest, GitLab, Oracle ERP, WinSCP",
        duration: "Apr 2020 – Mar 2023",
        points: [
          "Shared the daily defect tracker directly with leadership and stakeholders.",
          "Owned defect management across GitLab and qTest Manager.",
          "Automated manual cases to optimize regression and cut execution time.",
          "Built a regression pack of 5,138 scripts running across multiple Oracle interfaces.",
          "Demoed effort savings directly to the client.",
          "Upgraded scripts to 16 new countries via TCD and validated Procure-to-Pay integration data.",
        ],
      },
      {
        client: "ITV",
        tools: "Tosca, JIRA, Oracle ERP",
        duration: "Apr 2023 – May 2023",
        points: [
          "Led the entire offshore team through quarterly patch testing across environments.",
          "Automated regression test cases in Tosca and ran patch verification on demand.",
          "Tracked defects via Tosca–JIRA integration and set up Tosca infrastructure with the network team.",
          "Delivered client demos and ran requirements/artifact discussions directly with the client.",
        ],
      },
      {
        client: "Underwriters Laboratories",
        tools: "Tosca, Oracle HCM",
        duration: "May 2023 – Sep 2023",
        points: [
          "Led an offshore team led India and the Philippines through SIT testing with daily stakeholder reporting.",
          "Picked up Oracle HCM modules: Absence, Payroll, Time and Labour.",
          "Automated 100+ scripts alongside test data preparation in a short timeframe.",
          "Mapped scripts for reuse from the existing inventory.",
          "Drove project planning, resourcing and onshore-lead coordination.",
        ],
      },
    ],
  },
];

export const education = {
  degree: "Bachelor of Technology, Chemical Engineering",
  institution: "Kongu Engineering College, India",
  duration: "2013 – 2017",
};

export const certifications = [
  "Tricentis Tosca Automation Specialist – Level 1 & 2",
  "Tricentis Tosca Test Design Specialist – Level 1 & 2",
  "Tricentis Tosca Automation Engineer – Level 1 & 2",
  "Tricentis Tosca Automation Specialist – API",
  "Tricentis Tosca Product Consultant",
  "SAP Automation Fundamentals",
];

export const achievements = [
  "Test Ninja Award — OCBC Bank",
  "Accelerator Award, 2 consecutive fiscal years — Accenture",
];

/**
 * Client engagements reframed as case studies for the Projects grid.
 * Each one leads with the outcome metric, the thing a hiring manager scans for.
 */
export const caseStudies = [
  {
    client: "OCBC Bank",
    role: "Senior Automation Engineer",
    tools: "Tosca · Jenkins · JIRA",
    outcome: "Regression effort cut from 70 hrs → 16 hrs",
    duration: "Oct 2023 – Mar 2025",
  },
  {
    client: "Bank Negara Malaysia",
    role: "Senior Automation Engineer",
    tools: "UFT · ALM · Bugzilla",
    outcome: "500+ automated scripts delivered for SIT",
    duration: "Apr 2025 – Present",
  },
  {
    client: "First Data",
    role: "Quality Engineering Specialist",
    tools: "Tosca · Oracle HCM · RQM",
    outcome: "JobPose regression cut from 45 hrs → 3 hrs",
    duration: "Aug 2017 – Mar 2020",
  },
  {
    client: "Iron Mountain",
    role: "Quality Engineering Specialist",
    tools: "Tosca · qTest · GitLab",
    outcome: "5,138-script regression pack, rolled out to 16 countries",
    duration: "Apr 2020 – Mar 2023",
  },
  {
    client: "ITV",
    role: "Offshore Test Lead",
    tools: "Tosca · JIRA · Oracle ERP",
    outcome: "Led quarterly patch certification across environments",
    duration: "Apr 2023 – May 2023",
  },
  {
    client: "Underwriters Laboratories",
    role: "Offshore Test Lead",
    tools: "Tosca · Oracle HCM",
    outcome: "100+ scripts automated lead India & Philippines teams",
    duration: "May 2023 – Sep 2023",
  },
];

/** Sections rendered as the pipeline nav, in scroll order */
export const navStages = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
