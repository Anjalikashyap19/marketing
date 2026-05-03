import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  XCircle,
  Palette,
  Brain,
  Layers,
  HeadphonesIcon,
} from "lucide-react";
import "./whyus.css";

const reasons = [
  {
    id: 1,
    color: "#6C5CE7",
    label: "Professional",
    icon: <Palette size={18} strokeWidth={1.5} />,
    pro: {
      title: "Skilled Professional",
      desc: "Gain access to top-tier talent with years of experience, ensuring flawless execution and pixel-perfect results every time.",
      points: [
        "Pixel-perfect attention to detail",
        "Industry-standard workflows",
        "Consistent quality delivery",
      ],
    },
    con: {
      title: "Amateur Designer",
      desc: "Lack of experience may result in design inconsistencies and overlooked details that hurt your brand image.",
      points: [
        "Inconsistent visual language",
        "No design system approach",
        "Unpredictable output quality",
      ],
    },
  },
  {
    id: 2,
    color: "#00B894",
    label: "Strategic",
    icon: <Brain size={18} strokeWidth={1.5} />,
    pro: {
      title: "Strategic Thinker",
      desc: "Every design decision is backed by user research, business goals, and conversion strategy — not just aesthetics.",
      points: [
        "Data-driven design decisions",
        "User journey optimization",
        "Business goal alignment",
      ],
    },
    con: {
      title: "Just Visual Decorator",
      desc: "Focuses only on making things look pretty without considering user behavior, flows, or business metrics.",
      points: [
        "No research foundation",
        "Ignores user behavior",
        "Misses conversion goals",
      ],
    },
  },
  {
    id: 3,
    color: "#FDCB6E",
    label: "Scalable",
    icon: <Layers size={18} strokeWidth={1.5} />,
    pro: {
      title: "Scalable Systems",
      desc: "Build reusable design systems and component libraries that grow seamlessly with your product over time.",
      points: [
        "Reusable component library",
        "Future-proof architecture",
        "Consistent brand scaling",
      ],
    },
    con: {
      title: "One-Off Designs",
      desc: "Creates standalone screens with no reusable system, making every update expensive and inconsistent.",
      points: [
        "No reusable components",
        "Expensive to update",
        "Brand inconsistency",
      ],
    },
  },
  {
    id: 4,
    color: "#E17055",
    label: "Support",
    icon: <HeadphonesIcon size={18} strokeWidth={1.5} />,
    pro: {
      title: "Full Ongoing Support",
      desc: "Stay connected with dedicated support, regular check-ins, and responsive communication throughout and after the project.",
      points: [
        "Dedicated communication",
        "Post-launch assistance",
        "Revision-friendly process",
      ],
    },
    con: {
      title: "Ghosting After Delivery",
      desc: "Disappears after handing over files, leaving you stuck with no support for bugs, changes, or iterations.",
      points: [
        "No post-delivery help",
        "Unresponsive communication",
        "No iteration support",
      ],
    },
  },
];

export default function WhyUs() {
  const [activeId, setActiveId] = useState(1);

  return (
    <section className="whyus-section">
      {/* Header */}
      <div className="whyus-header">
        <div className="whyus-badge">
          <span>◉</span> Why choose me
        </div>
        <h2>
          Why me as <span className="text-accent">Design Partner</span>
        </h2>
        <p>Why Partner with Me for the Design Excellence</p>
      </div>

      {/* Accordion Carousel */}
      <div className="whyus-carousel">
        {reasons.map((reason) => {
          const isActive = activeId === reason.id;
          return (
            <motion.div
              key={reason.id}
              className={`whyus-card ${isActive ? "active" : "collapsed"}`}
              onClick={() => setActiveId(reason.id)}
              layout
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              style={{
                "--card-accent": reason.color,
              }}
            >
              {/* Collapsed strip */}
              {!isActive && (
                <motion.div
                  className="whyus-strip"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div
                    className="strip-accent-bar"
                    style={{ background: reason.color }}
                  />
                  <div className="strip-icon">{reason.icon}</div>
                  <span className="strip-label">{reason.label}</span>
                </motion.div>
              )}

              {/* Expanded content */}
              <AnimatePresence mode="wait">
                {isActive && (
                  <motion.div
                    className="whyus-expanded"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, delay: 0.1 }}
                  >
                    <div className="whyus-comparison">
                      {/* Pro side */}
                      <div className="comparison-card pro">
                        <div className="comparison-icon-row">
                          <CheckCircle2
                            size={22}
                            strokeWidth={1.5}
                            color="#00B894"
                          />
                        </div>
                        <h3>{reason.pro.title}</h3>
                        <p>{reason.pro.desc}</p>
                        <ul>
                          {reason.pro.points.map((point, i) => (
                            <li key={i}>
                              <CheckCircle2
                                size={14}
                                strokeWidth={2}
                                color="#00B894"
                              />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Con side */}
                      <div className="comparison-card con">
                        <div className="comparison-icon-row">
                          <XCircle
                            size={22}
                            strokeWidth={1.5}
                            color="#E17055"
                          />
                        </div>
                        <h3>{reason.con.title}</h3>
                        <p>{reason.con.desc}</p>
                        <ul>
                          {reason.con.points.map((point, i) => (
                            <li key={i}>
                              <XCircle
                                size={14}
                                strokeWidth={2}
                                color="#E17055"
                              />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
