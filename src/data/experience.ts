interface Experience {
  company: string;
  position: string;
  date: string;
  responsibilities: string[];
}

const experiences: Experience[] = [
  {
    company: "Healthcare Virtual Hospital Management System",
    position: "Lead Developer & System Architect",
    date: "Jun 2026",
    responsibilities: [
      "Architected and developed a full-stack digital management system with role-based access for patients and medical practitioners.",
      "Designed and optimized database schemas to securely manage patient profiles, medical histories, and real-time appointment scheduling.",
      "Built responsive, accessible user interfaces to streamline and digitize complex clinical workflows.",
      "Integrated end-to-end data pipelines for structured record retrieval and hospital administrative management.",
    ],
  },
  {
    company: "Intellectual Property & Innovation",
    position: "Independent Inventor (Patent Drafting)",
    date: "Apr 2026",
    responsibilities: [
      "Authored the complete technical framework for a Heat-Saving Smart Cooking Lid aimed at maximizing thermal efficiency and reducing energy waste.",
      "Defined core mechanical specifications, functional design schematics, and novelty claims for patent documentation.",
      "Conducted prior-art analysis and thermodynamic feasibility evaluations across consumer technology domains.",
    ],
  },
  {
    company: "Biomedical Innovation Project",
    position: "Research & Concept Developer",
    date: "Nov 2025",
    responsibilities: [
      "Drafted a comprehensive patent concept for a non-invasive diagnostic kit utilizing saliva-based biomarkers for early Plasmodium detection.",
      "Engineered the end-to-end diagnostic workflow and technical implementation criteria targeting accessible, low-cost healthcare delivery.",
      "Structured scientific literature reviews and biomarker research into an actionable intellectual property disclosure.",
    ],
  },
  {
    company: "Microsoft Azure AI Engineering",
    position: "AI Solutions Developer (Certified)",
    date: "2025 - 2026",
    responsibilities: [
      "Completed certified technical training for planning, preparing, and deploying AI solutions on the Microsoft Azure platform.",
      "Implemented predictive models, database integrations, and automated workflows using Python, MySQL, and MongoDB.",
      "Researched and integrated applied machine learning pipelines into healthcare data management architectures.",
    ],
  },
];

export default experiences;