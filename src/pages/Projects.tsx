import { motion, type Variants } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

const pageVariants: Variants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.3,
    },
  },
};

export default function Projects() {
  return (
    <motion.section
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="w-full min-h-screen"
    >
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ translateY: -30, opacity: 0 }}
            animate={{ translateY: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-5xl font-bold py-3 text-center">
              Featured{" "}
              <strong className="text-primary-foreground">Projects & Innovations</strong>
            </h1>
            <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Systems built to turn technical coursework, database architecture, and applied research into functional tools.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 pb-10">
            {projects && projects.length > 0 ? (
              projects.map((project, index) => (
                <div key={project.title || index} className="flex flex-col h-full">
                  <ProjectCard
                    imgPath={project.imgPath || ""}
                    isBlog={Boolean(project.isBlog)}
                    title={project.title || "Project"}
                    description={project.description || ""}
                    demoLink={project.demoLink || ""}
                    ghLink={project.ghLink || ""}
                    order={project.order ?? index}
                    skills={project.skills || []}
                  />
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-muted-foreground">
                No projects found.
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
}