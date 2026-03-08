import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Layers } from "lucide-react";

const projects = [
  {
    title: "Serverless Function Execution Platform",
    description:
      "A production-style backend platform for deploying and executing user-defined functions with container-based isolation and real-time monitoring.",
    tech: ["Python", "FastAPI", "Docker", "Firecracker", "REST API"],
    highlights: [
      "Scalable REST APIs with execution timeout enforcement",
      "Container-based isolation using Docker & lightweight VMs",
      "Real-time execution metrics and monitoring dashboards",
    ],
  },
  {
    title: "Person Re-Identification System",
    description:
      "A video-based person re-identification system using appearance and semantic features for identifying individuals across camera views.",
    tech: ["Python", "PyTorch", "Computer Vision", "Deep Learning"],
    highlights: [
      "Feature extraction and matching pipelines",
      "Cross-camera view identification",
      "Evaluated on real-world video data",
    ],
  },
  {
    title: "Aircraft Engine Failure Prediction",
    description:
      "A predictive analysis system built during HAL internship for forecasting aircraft engine failures using ML models.",
    tech: ["Python", "Scikit-learn", "XGBoost", "Pandas"],
    highlights: [
      "Random Forest & Logistic Regression models",
      "Automated large-scale pricing data collection",
      "Safety-critical software contributions",
    ],
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="text-gradient font-mono text-lg md:text-xl">03.</span>{" "}
            Projects
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mb-10" />
        </motion.div>

        <div className="grid gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group p-6 md:p-8 rounded-xl glass glow-border hover:glow transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Layers size={24} />
                </div>
                <div className="flex gap-3">
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <Github size={20} />
                  </a>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {project.description}
              </p>

              <ul className="space-y-1.5 mb-5">
                {project.highlights.map((h, j) => (
                  <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary mt-1.5 w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 text-xs font-mono rounded-md bg-primary/10 text-primary"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
