import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { MousePointer2, ListChecks, Wand2, Rocket, Smile, Star, Users, Layers, Award } from "lucide-react";
import "./process.css";

const processSteps = [
  {
    step: "1",
    icon: <MousePointer2 size={20} strokeWidth={1.5} />,
    title: "Let's Get In Touch",
    desc: "Start by reaching out through our contact page. Fill out the form or book a call to discuss your project, goals, and ideas.",
  },
  {
    step: "2",
    icon: <ListChecks size={20} strokeWidth={1.5} />,
    title: "Grab Your Designs",
    desc: "Tell me your unique vision, and I'll create stunning, functional designs that perfectly align with your goals.",
  },
  {
    step: "3",
    icon: <Wand2 size={20} strokeWidth={1.5} />,
    title: "Kickstart Development",
    desc: "I expertly transform your designs into a powerful, scalable solution, fully ready to launch.",
  },
  {
    step: "4",
    icon: <Rocket size={20} strokeWidth={1.5} />,
    title: "And Hand Over",
    desc: "Receive a fully tested, polished, and high quality product tailored to your needs with ongoing support.",
  },
];

const trustStats = [
  { icon: <Star size={16} strokeWidth={1.5} />, value: "50+", label: "Projects Delivered" },
  { icon: <Users size={16} strokeWidth={1.5} />, value: "40+", label: "Happy Clients" },
  { icon: <Layers size={16} strokeWidth={1.5} />, value: "99%", label: "On-Time Delivery" },
  { icon: <Award size={16} strokeWidth={1.5} />, value: "4.9★", label: "Client Rating" },
];

export default function Process() {
  const wrapperRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  // Smooth spring — makes scroll feel buttery not jarring
  const xRaw = useTransform(scrollYProgress, [0, 1], ["0%", "-55%"]);
  const x = useSpring(xRaw, { stiffness: 80, damping: 22, mass: 0.6 });

  return (
    <section ref={wrapperRef} className="process-wrapper" id="process">
      <div className="process-sticky">
        {/* Header */}
        <div className="process-header">
          <div className="process-badge">
            <span>◉</span> How it works
          </div>
          <h2>
            Process <span className="text-light">Is Everything</span>
          </h2>
          <p>Simple, streamlined process is what get's you results</p>
        </div>

        {/* Carousel */}
        <div className="process-cards-container">
          <motion.div style={{ x }} className="process-cards-track">
            {processSteps.map((item, index) => (
              <motion.div
                className="process-card"
                key={index}
                whileHover={{ y: -5, backgroundColor: "#131313" }}
                transition={{ duration: 0.3 }}
              >
                <div className="process-card-header">
                  <div className="process-icon">{item.icon}</div>
                  <div className="process-step-badge">{item.step}</div>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="process-card-footer">
                  <span className="step-label">Step {item.step}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="process-bottom-bar">
          <div className="process-bottom-left">
            <Smile size={20} color="#a0a0a0" strokeWidth={1.5} />
            <div>
              <h4>I am with you in every step</h4>
              <p>alongside you at each step for seamless experience</p>
            </div>
          </div>
          <div className="process-bottom-right">
            <button className="btn-secondary">See All Projects</button>
            <button className="btn-primary">Contact Now</button>
          </div>
        </div>

        {/* Trust stats strip — fills remaining space */}
        <div className="process-trust-strip">
          {trustStats.map((stat, i) => (
            <div className="trust-stat" key={i}>
              <div className="trust-stat-icon">{stat.icon}</div>
              <div className="trust-stat-info">
                <span className="trust-stat-value">{stat.value}</span>
                <span className="trust-stat-label">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
