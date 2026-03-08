import { Code2, Server, Brain } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem, ParallaxSection } from "./ScrollAnimations";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="text-gradient font-mono text-lg md:text-xl">01.</span>{" "}
            About Me
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mb-10" />
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <ScrollReveal direction="left" delay={0.15}>
            <div className="space-y-5">
              <p className="text-muted-foreground leading-relaxed text-lg">
                I'm a Computer Science undergraduate at <span className="text-foreground font-medium">PES University</span> with a strong
                foundation in backend development, system design, and data-driven applications.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                I have experience building scalable APIs, serverless platforms, and real-time systems.
                My internship at <span className="text-foreground font-medium">Hindustan Aeronautics Limited (HAL)</span> gave me hands-on
                experience applying machine learning and analytics to real-world, safety-critical problems.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                I'm passionate about writing clean, reliable code and designing systems that scale.
                When I'm not coding, you'll find me exploring new technologies and contributing to open-source projects.
              </p>
            </div>
          </ScrollReveal>

          <ParallaxSection speed={0.08}>
            <StaggerContainer className="grid gap-4" staggerDelay={0.12}>
              {[
                { icon: Server, title: "Backend & Systems", desc: "REST APIs, Docker, scalable architecture" },
                { icon: Brain, title: "Data & ML", desc: "Predictive models, data pipelines, analytics" },
                { icon: Code2, title: "Core Engineering", desc: "DSA, OOP, API & UI/UX Design" },
              ].map((item, i) => (
                <StaggerItem key={i} direction="right">
                  <div className="p-5 rounded-xl glass glow-border hover:glow transition-all duration-300 group">
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <item.icon size={22} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </ParallaxSection>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
