import { useState, useEffect } from "react";
import Lenis from "lenis";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Services from "./assets/Services";
import Process from "./assets/Process";
import WhyUs from "./assets/WhyUs";
import Integrations from "./assets/Integrations";
import companyImage from "./assets/company.png";
import heroImage from "./assets/hero.png";
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Zap,
  Bot,
  ChartNoAxesCombined,
  ShieldCheck,
  Workflow,
  Clock,
  Check,
  Plus,
  Minus,
} from "lucide-react";
import "./App.css";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    return () => {
      lenis.destroy();
    };
  }, []);

  const navLinks = ["Home", "Services", "Benefits", "Contact"];

  const logos = ["Logoipsum", "Cloudly", "Futura", "Boltbase", "NovaGrid", "Orbit"];

  const services = [
    {
      icon: <Bot />,
      title: "AI Product Strategy",
      kicker: "01 / Strategy",
      desc: "We help you define product direction, user journeys, automation flows, and digital experience strategy before design begins.",
    },
    {
      icon: <Workflow />,
      title: "UI/UX Design Systems",
      kicker: "02 / Interface",
      desc: "Build scalable interfaces with clean layouts, reusable components, and consistent visual rules for your product team.",
    },
    {
      icon: <ChartNoAxesCombined />,
      title: "Conversion-Focused Landing Pages",
      kicker: "03 / Growth",
      desc: "We design high-performing landing pages that explain your product clearly and convert visitors into qualified leads.",
    },
    {
      icon: <Zap />,
      title: "Prototype & Interaction Design",
      kicker: "04 / Motion",
      desc: "Create clickable prototypes with smooth interactions, motion concepts, and product-ready user flows.",
    },
  ];

  const benefits = [
    { metric: "Fast", label: "MVP Validation", copy: "Validate your core concept quickly with clickable prototypes before writing any code." },
    { metric: "Ready", label: "Investor Pitch", copy: "Create high-end visuals that build immediate trust with investors and early adopters." },
    { metric: "Lean", label: "Startup Focus", copy: "No agency bloat. We work as a lean extension of your founding team to ship faster." },
    { metric: "Smart", label: "AI Integration", copy: "Deep expertise in designing interfaces for AI, SaaS, and automation-first products." },
  ];

  const faqs = [
    {
      q: "Do you only design websites?",
      a: "No. We design landing pages, SaaS dashboards, mobile app screens, product flows, design systems, and complete brand experiences.",
    },
    {
      q: "Can you convert my idea into a full product design?",
      a: "Yes. We can start from your rough concept and create wireframes, user flows, UI screens, clickable prototypes, and final handoff files.",
    },
    {
      q: "Do you create complete UX flows?",
      a: "Yes. We can shape user flows, wireframes, UI screens, prototypes, design systems, and handoff-ready product documentation.",
    },
    {
      q: "How fast can we start?",
      a: "After a discovery call, we can usually start with strategy, content structure, and first design direction quickly.",
    },
    {
      q: "What is your typical project timeline?",
      a: "MVPs usually take 2-4 weeks, while complex SaaS platforms or design systems can take 6-12 weeks depending on the scope.",
    },
    {
      q: "Do you work with existing design systems?",
      a: "Absolutely. We can either build upon your existing styles or help you refactor and scale them into a more robust library.",
    },
    {
      q: "How do you handle developer handoff?",
      a: "We use Figma for handoff, providing clean files with clear layers, reusable components, and documentation for states, spacing, and interactions.",
    },
    {
      q: "What software do you use for design?",
      a: "Our primary tools are Figma for UI/UX, Framer for advanced prototypes, and Adobe Suite for complex visual assets and brand elements.",
    },
  ];

  const contactServices = [
    {
      title: "MVP Designs For Startups",
      desc: "Lean product screens, launch flows, and investor-ready visuals for early validation.",
    },
    {
      title: "AI Product UX Design",
      desc: "Clear interfaces for AI workflows, prompts, outputs, automation, and human review.",
    },
    {
      title: "SaaS Dashboard Design",
      desc: "Dense, usable dashboards with sharp hierarchy, clean metrics, and scalable layouts.",
    },
    {
      title: "Product Redesign / UX Audit",
      desc: "Find friction, improve journeys, and refresh existing products with practical UX fixes.",
    },
    {
      title: "Website UI",
      desc: "Premium website interfaces that explain your product clearly and support conversion.",
    },
    {
      title: "Design Systems",
      desc: "Reusable components, tokens, and interface rules that keep your product consistent.",
    },
    {
      title: "Mobile App UI/UX",
      desc: "Native-feeling app screens with smooth flows, readable content, and polished details.",
    },
    {
      title: "UX Research",
      desc: "User insights, competitor review, and decision-focused research before design begins.",
    },
    {
      title: "User Flow Design",
      desc: "Mapped journeys that make onboarding, activation, and key product actions easier.",
    },
  ];

  useEffect(() => {
    if (!servicesOpen) return undefined;

    const timer = window.setInterval(() => {
      setActiveService((current) => (current + 1) % contactServices.length);
    }, 2600);

    return () => window.clearInterval(timer);
  }, [servicesOpen, contactServices.length]);

  return (
    <main className="app">
      <CustomCursor />
      <div className="page-bg">
        <div className="glow glow-one" />
        <div className="glow glow-two" />
        <div className="noise" />
      </div>

      <nav className="navbar">
        <a href="#" className="logo">
          <span className="logo-mark">
            <Sparkles size={18} />
          </span>
          <span>DESIGNX</span>
        </a>

        <div className="nav-links">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`}>
              {link}
            </a>
          ))}
        </div>

        <a href="#contact" className="desktop-btn">
          <AnimatedButton text="Book a call" />
        </a>

        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>

        {menuOpen && (
          <div className="mobile-menu">
            {navLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`}>
                {link}
              </a>
            ))}
            <AnimatedButton text="Book a call" />
          </div>
        )}
      </nav>

      <section className="hero" id="home">

        <div className="big-circle" />
        <div className="small-circle" />
        <div className="particles" />

        <div className="hero-wrapper">
          {/* Left Content */}
          <div className="hero-left">
            <div className="badge-expand">
              <span className="badge-new">New</span>
              <span className="badge-text">Automated Lead Generation</span>
            </div>



            <h1 className="fade-up delay-1">
              Building smart digital products under our <span className="cursive">partners</span>.
            </h1>

            <div className="company-image-box fade-up delay-2">
              <img
                src={companyImage}
                alt="Parent Company"
                className="company-img"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="hero-right fade-up delay-3">
            <div className="contact-info">
              <div className="contact-item">
                <i className="fa-solid fa-envelope"></i>
                <span>info@yourcompany.com</span>
              </div>

              <div className="contact-item">
                <i className="fa-solid fa-phone"></i>
                <span>+91 98765 43210</span>
              </div>

              <div className="contact-item">
                <i className="fa-solid fa-location-dot"></i>
                <span>Chennai, India</span>
              </div>
            </div>

            <p id="intro-text">
              Our parent company provides strategic support, creative direction, and
              strong business expertise to help us deliver reliable product design,
              branding, UI/UX, and polished digital product experiences for modern businesses.
            </p>

            <div className="hero-actions">
              <a href="#contact">
                <AnimatedButton text="Get in touch" />
              </a>
              <a href="#services">
                <AnimatedButton text="View services" dark />
              </a>
            </div>
          </div>
        </div>
      </section>
      <Services />
      <Process />

      <section className="logos-section">
        <p>Over 50+ businesses trust us</p>
        <div className="logo-marquee">
          <div className="logo-track">
            {[...logos, ...logos].map((logo, i) => (
              <span key={i}>{logo}</span>
            ))}
          </div>
        </div>
      </section>

      <WhyUs />

      <section className="section services-bento-section" id="services">
        <SectionHeader
          badge="Our Services"
          title="Everything You Need To Design, Launch & Scale"
          desc="We provide a full-cycle design partnership for startups. From the first wireframe to the final pixel-perfect handoff."
        />

        <div className="services-bento-grid">
          {services.map((item, i) => (
            <div className={`service-bento-card card-${i}`} key={i}>
              <div className="card-glass-shine" />
              <div className="card-content">
                <div className="card-header">
                  <div className="card-icon-wrapper">{item.icon}</div>
                  <span className="card-number">{item.kicker}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="card-action">
                  <span>Explore service</span>
                  <ArrowRight size={14} />
                </div>
              </div>

              {/* Visual Previews per card */}
              <div className="card-visual-preview">
                {i === 0 && <div className="preview-ai-nodes" />}
                {i === 1 && <div className="preview-design-system" />}
                {i === 2 && <div className="preview-landing-page" />}
                {i === 3 && <div className="preview-interaction" />}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section product-led-section" id="benefits">
        <div className="product-led-copy">
          <SectionHeader
            align="left"
            badge="Benefits"
            title="Tailored For Early-Stage Startups"
            desc="We help founders move from messy ideas to polished, investor-ready products. Our lean process is built for speed, clarity, and rapid validation."
          />
          <div className="benefit-list product-led-list">
            {benefits.map((benefit) => (
              <div className="benefit-item product-led-item" key={benefit.label}>
                <strong>{benefit.metric}</strong>
                <span>{benefit.label}</span>
                <p>{benefit.copy}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="product-led-visual">
          <div className="visual-orbit">
            <span />
            <span />
            <span />
          </div>
          <div className="visual-card product-health-card">
            <div className="visual-top">
              <ShieldCheck />
              <span>Product Health</span>
            </div>
            <div className="health-score">
              <strong>96</strong>
              <span>/100</span>
            </div>
            <div className="meter">
              <div />
            </div>
            <div className="health-rows">
              <div>
                <span>UX flow</span>
                <strong>Excellent</strong>
              </div>
              <div>
                <span>Design system</span>
                <strong>Scalable</strong>
              </div>
              <div>
                <span>Launch assets</span>
                <strong>Ready</strong>
              </div>
            </div>
          </div>
          <div className="floating-proof-card">
            <Check size={16} />
            Clearer journeys, cleaner handoff
          </div>
        </div>
      </section>

      <Integrations />

      <section className="section faq-section">
        <SectionHeader
          badge="FAQ"
          title="Common Questions"
          desc="Here are quick answers before we start your product design project."
        />

        <div className="faq-list">
          {faqs.map((faq, i) => (
            <div className="faq-item" key={faq.q}>
              <button className={openFaq === i ? "active" : ""} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <span className="faq-q-text">{faq.q}</span>
                <div className="faq-icon">
                  {openFaq === i ? <Minus size={18} /> : <Plus size={18} />}
                </div>
              </button>
              {openFaq === i && (
                <motion.div
                  className="faq-answer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <p>{faq.a}</p>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section" id="contact">
        <div className="cta-box">
          <div className="cta-content">
            <span className="cta-pill">
              <Clock size={16} />
              Let's Connect
            </span>
            <h2>
              Let's Grow <span>Together</span>
            </h2>

            <div className="cta-service-list">
              <div className="cta-service-row">
                <div>
                  <h3>Startup Product UX</h3>
                  <p>MVP screens, user flows, dashboards, and AI product experiences shaped for clarity.</p>
                </div>
                <span>Discovery to handoff</span>
              </div>
              <div className="cta-service-row">
                <div>
                  <h3>Interface Systems</h3>
                  <p>Website UI, design systems, mobile UI/UX, audits, and research-backed redesigns.</p>
                </div>
                <span>Built for scale</span>
              </div>
            </div>

            <div className="cta-actions">
              <button className="cta-secondary-btn" onClick={() => setServicesOpen(true)}>
                See All Services
              </button>
              <a href="mailto:info@yourcompany.com" className="cta-primary-btn">
                Get Started Now
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>

          <div className="cta-preview" aria-hidden="true">
            <div className="preview-stack preview-stack-left">
              <div className="mini-window top">
                <span />
                <span />
                <span />
              </div>
              <div className="mini-window bottom">
                <div className="avatar-dot" />
                <strong>DESIGNX</strong>
                <p>Premium UI systems</p>
              </div>
            </div>
            <div className="preview-window">
              <div className="preview-nav">
                <strong>DESIGNX</strong>
                <span>Projects</span>
                <span>Services</span>
                <span>Contact</span>
              </div>
              <div className="preview-hero">
                <p>The Design Of Success</p>
                <div className="preview-users">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <div className="preview-grid">
                <div className="preview-card green">
                  <img src={heroImage} alt="" />
                  <span>MVP Flow</span>
                </div>
                <div className="preview-card purple">
                  <img src={companyImage} alt="" />
                  <span>AI Workspace</span>
                </div>
                <div className="preview-card light">
                  <img src={heroImage} alt="" />
                  <span>UX Audit</span>
                </div>
                <div className="preview-card silver">
                  <img src={companyImage} alt="" />
                  <span>Mobile UI</span>
                </div>
              </div>
              <div className="preview-brand">
                <Sparkles size={22} />
                DESIGNX
              </div>
            </div>
          </div>
        </div>
      </section>

      {servicesOpen && (
        <div className="services-modal-backdrop" onClick={() => setServicesOpen(false)}>
          <div className="services-modal" onClick={(event) => event.stopPropagation()}>
            <div className="services-modal-top">
              <span className="cta-pill">
                <Sparkles size={16} />
                Services
              </span>
              <button className="modal-close" onClick={() => setServicesOpen(false)} aria-label="Close services">
                <X size={20} />
              </button>
            </div>

            <div className="services-gallery">
              {contactServices.map((service, index) => {
                const previousIndex =
                  (activeService - 1 + contactServices.length) % contactServices.length;
                const nextIndex = (activeService + 1) % contactServices.length;
                const slideClass =
                  index === activeService
                    ? "active"
                    : index === previousIndex
                      ? "previous"
                      : index === nextIndex
                        ? "next"
                        : "";

                return (
                  <button
                    className={`gallery-slide ${slideClass}`}
                    key={service.title}
                    onClick={() => setActiveService(index)}
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <h3>{service.title}</h3>
                    <p>{service.desc}</p>
                  </button>
                );
              })}
            </div>

            <div className="service-dots">
              {contactServices.map((service, index) => (
                <button
                  key={service.title}
                  className={index === activeService ? "active" : ""}
                  onClick={() => setActiveService(index)}
                  aria-label={`View ${service.title}`}
                />
              ))}
            </div>
            <div className="gallery-progress">
              <span key={activeService} />
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="footer-main">
          <div>
            <a href="#" className="logo">
              <span className="logo-mark">
                <Sparkles size={18} />
              </span>
              <span>DESIGNX</span>
            </a>
            <p>Premium product design for modern startups, SaaS brands, and digital businesses.</p>
          </div>

          <div className="footer-links">
            <div>
              <h4>Pages</h4>
              <a href="#home">Home</a>
              <a href="#services">Services</a>
              <a href="#benefits">Benefits</a>
              <a href="#contact">Contact</a>
            </div>
            <div>
              <h4>Socials</h4>
              <a href="#">Instagram</a>
              <a href="#">LinkedIn</a>
              <a href="#">Twitter</a>
              <a href="#">Dribbble</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>@copyright 2026 design and developed by zegnite</p>
        </div>
      </footer>
    </main>
  );
}

function SectionHeader({ badge, title, desc, align = "center" }) {
  return (
    <div className={`section-header ${align === "left" ? "left" : ""}`}>
      <span className="small-badge">{badge}</span>
      <h2>{title}</h2>
      <p>{desc}</p>
    </div>
  );
}

function AnimatedButton({ text, dark = false }) {
  return (
    <button className={`animated-btn ${dark ? "dark" : ""}`}>
      <span className="btn-track">
        <span className="btn-layer">
          {text}
          <ArrowUpRight size={16} />
        </span>
        <span className="btn-layer">
          {text}
          <ArrowRight size={16} />
        </span>
      </span>
    </button>

  );
}

function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 6);
      cursorY.set(e.clientY - 6);
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="custom-cursor"
      style={{
        translateX: cursorXSpring,
        translateY: cursorYSpring,
      }}
    />
  );
}
