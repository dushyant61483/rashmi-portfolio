import {
  DiPython,
  DiMysql,
  DiMongodb,
  DiHtml5,
  DiCss3,
} from "react-icons/di";
import {
  SiCplusplus,
  SiStreamlit,
  SiGithub,
  SiGit,
  SiJupyter,
  SiPostman,
} from "react-icons/si";

export interface TechStackCategory {
  title: string;
  skills: React.ReactNode[];
}

const techStack: TechStackCategory[] = [
  {
    title: "Programming & Data Analysis",
    skills: [
      <DiPython key="python" />,
      <SiCplusplus key="cplusplus" />,
      <SiJupyter key="jupyter" />,
    ],
  },
  {
    title: "Database Management",
    skills: [
      <DiMysql key="mysql" />,
      <DiMongodb key="mongodb" />,
    ],
  },
  {
    title: "Web & Application Frameworks",
    skills: [
      <SiStreamlit key="streamlit" />,
      <DiHtml5 key="html5" />,
      <DiCss3 key="css3" />,
    ],
  },
  {
    title: "Cloud & Development Tools",
    skills: [
      <SiGithub key="github" />,
      <SiGit key="git" />,
      <SiPostman key="postman" />,
    ],
  },
];

export default techStack;