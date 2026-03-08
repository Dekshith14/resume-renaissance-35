import { ScrollReveal, StaggerContainer, StaggerItem } from "./ScrollAnimations";

const skillCategories = [
  {
    title: "Programming",
    skills: ["Python", "C", "Rust"],
  },
  {
    title: "Backend & Systems",
    skills: ["REST APIs", "SQL", "Docker", "FastAPI"],
  },
  {
    title: "Frameworks & Tools",
    skills: ["Git", "Jira", "Jupyter Notebook", "Figma"],
  },
  {
    title: "Data & ML",
    skills: ["Pandas", "NumPy", "Scikit-learn", "TensorFlow", "PyTorch", "XGBoost"],
  },
  {
    title: "Core Concepts",
    skills: ["Data Structures & Algorithms", "Object-Oriented Design", "API Design", "UI/UX Design"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding bg-card/30">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="text-gradient font-mono text-lg md:text-xl">02.</span>{" "}
            Skills & Tech Stack
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mb-10" />
        </ScrollReveal>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
          {skillCategories.map((category) => (
            <StaggerItem key={category.title}>
              <div className="p-6 rounded-xl glass glow-border hover:glow transition-all duration-300 h-full">
                <h3 className="font-mono text-primary text-sm font-semibold mb-4 uppercase tracking-wider">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm rounded-lg bg-secondary text-secondary-foreground font-medium hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default SkillsSection;
