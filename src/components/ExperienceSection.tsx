import { Briefcase, GraduationCap, Award } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem, ParallaxSection } from "./ScrollAnimations";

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
  return (
    <section id="experience" className="section-padding bg-card/30">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="text-gradient font-mono text-lg md:text-xl">04.</span>{" "}
            Experience & Education
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mb-10" />
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border" />

          <StaggerContainer className="space-y-8" staggerDelay={0.12}>
            {timeline.map((item, i) => {
              const Icon = iconMap[item.type];
              return (
                <StaggerItem key={i} direction="left" distance={25}>
                  <div className="relative pl-12 md:pl-16">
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
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        {/* Certifications */}
        <ParallaxSection speed={0.06} className="mt-14">
          <ScrollReveal delay={0.1}>
            <div className="flex items-center gap-3 mb-6">
              <Award size={22} className="text-primary" />
              <h3 className="text-xl font-bold">Certifications</h3>
            </div>
          </ScrollReveal>
          <StaggerContainer className="grid sm:grid-cols-2 gap-3" staggerDelay={0.08}>
            {certifications.map((cert, i) => (
              <StaggerItem key={i}>
                <div className="p-4 rounded-lg glass glow-border text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {cert}
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </ParallaxSection>
      </div>
    </section>
  );
};

export default ExperienceSection;
