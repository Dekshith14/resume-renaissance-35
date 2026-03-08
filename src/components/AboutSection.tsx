import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Cloud, Server, Brain, Code2 } from "lucide-react";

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
              I'm a Computer Science graduate from <span className="text-foreground font-medium">PES University, Bangalore (Class of 2026)</span> with a strong
              interest in Distributed Systems, Cloud Computing, ML, and Real-time Applications.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Currently working on <span className="text-foreground font-medium">Person Re-Identification using Videos</span> as my major project,
              while exploring System Design principles, Deep Learning for video-based identification, and Cloud Deployments (Docker → AWS ECS).
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Preparing for <span className="text-foreground font-medium">SDE Intern, Business Analytics, and Data Analytics roles (2026–2027)</span>.
              I love building real-time collaborative tools and scalable cloud platforms.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid gap-4"
          >
            {[
              { icon: Cloud, title: "Cloud & DevOps", desc: "AWS, Azure, GCP, Docker, Serverless" },
              { icon: Server, title: "Backend & Systems", desc: "Node.js, Express, Flask, REST APIs" },
              { icon: Brain, title: "Data & ML", desc: "Deep Learning, Computer Vision, Analytics" },
              { icon: Code2, title: "Full Stack", desc: "React, JavaScript, Python, Go, Java" },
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
