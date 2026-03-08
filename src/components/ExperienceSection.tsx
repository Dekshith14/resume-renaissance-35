import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, Award } from "lucide-react";

const timeline = [
  {
    type: "education" as const,
    title: "B.Tech, Computer Science",
    org: "PES University",
    date: "2022 – 2026",
    description: "Pursuing Computer Science with focus on backend systems, ML, and system design.",
  },
  {
    type: "experience" as const,
    title: "Software Engineering Intern",
    org: "Hindustan Aeronautics Limited (HAL) – MRO Division",
    date: "Internship",
    description:
      "Developed Python-based backend scripts, data pipelines, and a predictive aircraft engine failure analysis system. Contributed to safety-critical software.",
  },
  {
    type: "education" as const,
    title: "Pre-University",
    org: "Deeksha PU College, Yelahanka",
    date: "2020 – 2022",
    description: "Completed pre-university education.",
  },
  {
    type: "education" as const,
    title: "Secondary Education",
    org: "Rashtrotthana Vidya Kendra",
    date: "– 2020",
    description: "Completed secondary school education.",
  },
];

const certifications = [
  "Machine Learning Specialization — Andrew Ng (DeepLearning.AI, Coursera)",
  "Problem Solving (Intermediate) — HackerRank",
  "Get Started with Jira Work Management — Atlassian",
  "Introduction to Supply Chain Management — Alison (CPD Certified)",
];

const iconMap = {
  experience: Briefcase,
  education: GraduationCap,
};

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding bg-card/30" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="text-gradient font-mono text-lg md:text-xl">04.</span>{" "}
            Experience & Education
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mb-10" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-8">
            {timeline.map((item, i) => {
              const Icon = iconMap[item.type];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative pl-12 md:pl-16"
                >
                  <div className="absolute left-1.5 md:left-3.5 top-1 w-5 h-5 rounded-full bg-background border-2 border-primary flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>

                  <div className="p-5 rounded-xl glass glow-border hover:glow transition-all duration-300">
                    <div className="flex items-center gap-2 mb-1">
                      <Icon size={16} className="text-primary" />
                      <span className="font-mono text-xs text-primary uppercase tracking-wider">
                        {item.type}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="text-sm text-primary font-medium">{item.org}</p>
                    <p className="text-xs text-muted-foreground font-mono mt-1 mb-2">{item.date}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-14"
        >
          <div className="flex items-center gap-3 mb-6">
            <Award size={22} className="text-primary" />
            <h3 className="text-xl font-bold">Certifications</h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {certifications.map((cert, i) => (
              <div
                key={i}
                className="p-4 rounded-lg glass glow-border text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {cert}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
