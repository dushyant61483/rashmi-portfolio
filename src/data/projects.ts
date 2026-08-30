import virtualHospital from "@/assets/Projects/download.jpg";
import thermalLid from "@/assets/Projects/thermal_lid_optimized.png";
import malariaDiagnostic from "@/assets/Projects/malaria_diagnostic_optimized.png";
import azureAi from "@/assets/Projects/azure_ai_optimized.png";
import dataAnalytics from "@/assets/Projects/data_analytics_optimized.png";

export interface ProjectProps {
  imgPath: string;
  isBlog: boolean;
  title: string;
  description: string;
  demoLink?: string;
  ghLink?: string;
  order: number;
  skills: string[];
}

export const projects: ProjectProps[] = [
  {
    imgPath: virtualHospital,
    isBlog: false,
    title: "Healthcare Virtual Hospital Management System",
    description:
      "A comprehensive digital hospital management platform designed to organize and streamline patient records, appointments, and clinical workflows. Features secure, role-based access for patients and medical practitioners, dynamic database querying, and an intuitive UI to digitize healthcare administration.",
    demoLink: "",
    ghLink: "",
    order: 1,
    skills: ["Python", "MySQL", "MongoDB", "Streamlit", "UI Design", "Healthcare Workflow"],
  },
  {
    imgPath: thermalLid,
    isBlog: false,
    title: "Heat-Saving Smart Cooking Lid (Patent Drafting)",
    description:
      "An intellectual property concept structured into a patent framework focused on maximizing thermal efficiency during cooking. Covers functional mechanics, heat retention principles, novelty claims, and technical schematics aimed at reducing household energy loss.",
    demoLink: "",
    ghLink: "",
    order: 2,
    skills: ["Thermodynamics", "Patent Drafting", "Product Design", "Technical Research"],
  },
  {
    imgPath: malariaDiagnostic,
    isBlog: false,
    title: "Saliva-Based Plasmodium Detection Kit (Patent Drafting)",
    description:
      "A biomedical diagnostic patent concept utilizing non-invasive saliva biomarkers for early detection of Plasmodium infections. Formulates the complete diagnostic workflow, technical methodology, and testing components tailored for low-cost, decentralized point-of-care healthcare.",
    demoLink: "",
    ghLink: "",
    order: 3,
    skills: ["Biomedical Diagnostics", "Patent Drafting", "Healthcare Technology", "Problem Identification"],
  },
  {
    imgPath: azureAi,
    isBlog: false,
    title: "Azure AI Solutions & Cloud Workflows",
    description:
      "Applied machine learning and cloud service integration using Microsoft Azure. Implements automated data pipelines, predictive models, and agentic workflows to structure and process complex datasets efficiently.",
    demoLink: "",
    ghLink: "",
    order: 4,
    skills: ["Microsoft Azure", "Python", "AI Solutions", "Cloud Architecture"],
  },
  {
    imgPath: dataAnalytics,
    isBlog: false,
    title: "Medical & Engineering Data Analytics Suite",
    description:
      "Data pipeline and analytics projects utilizing Python, SQL, and Excel for exploratory data analysis, statistical modeling, and interactive dashboards to translate raw data into actionable decision-making metrics.",
    demoLink: "",
    ghLink: "",
    order: 5,
    skills: ["Data Analysis", "SQL", "Excel", "Data Visualization", "Python"],
  },
];

export default projects;