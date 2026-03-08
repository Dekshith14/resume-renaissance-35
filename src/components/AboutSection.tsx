import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Server, Brain } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="text-gradient font-mono text-lg md:text-xl">01.</span>{" "}
            About Me
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mb-10" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-5"
          >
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
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid gap-4"
          >
            {[
              { icon: Server, title: "Backend & Systems", desc: "REST APIs, Docker, scalable architecture" },
              { icon: Brain, title: "Data & ML", desc: "Predictive models, data pipelines, analytics" },
              { icon: Code2, title: "Core Engineering", desc: "DSA, OOP, API & UI/UX Design" },
            ].map((item, i) => (
              <div
                key={i}
                className="p-5 rounded-xl glass glow-border hover:glow transition-all duration-300 group"
              >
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
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
