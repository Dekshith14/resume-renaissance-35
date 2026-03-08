import { ScrollReveal } from "./ScrollAnimations";

const Footer = () => (
  <footer className="py-8 px-4 border-t border-border text-center">
    <ScrollReveal>
      <p className="text-sm text-muted-foreground font-mono">
        Built by <span className="text-primary">Dekshith M</span> · {new Date().getFullYear()}
      </p>
    </ScrollReveal>
  </footer>
);

export default Footer;
