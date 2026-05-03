import { motion } from "framer-motion";
import "./integrations.css";

/* ── Minimal outlined icon components ── */
function GptIcon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17a2 2 0 002 2h4a2 2 0 002-2v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7z" />
      <path d="M9 21h6M10 17h4" />
      <circle cx="10" cy="10" r="1" fill="currentColor" stroke="none" />
      <circle cx="14" cy="10" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function NotionIcon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4.5A2.5 2.5 0 016.5 2H18a2 2 0 012 2v16a2 2 0 01-2 2H6.5A2.5 2.5 0 014 19.5z" />
      <path d="M10 2v14l3-3 3 3V2" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 11v5" />
      <path d="M8 8v.01" />
      <path d="M12 16v-5c0-1.5 1-2 2-2s2 .5 2 2v5" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4l6.5 8L4 20h2l5.5-6.8L16 20h4l-7-8.5L19.5 4H18l-5 6.2L9 4H4z" />
    </svg>
  );
}

function HubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" fill="#fff">
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="m2 17 10 5 10-5" />
      <path d="m2 12 10 5 10-5" />
    </svg>
  );
}

/* ── Data ── */
const integrations = [
  {
    icon: <GptIcon />,
    label: "GPT",
    desc: "GPT models to generate content and build intelligent agents.",
    slot: "top-left",
  },
  {
    icon: <NotionIcon />,
    label: "Notion",
    desc: "Summarize tasks, and organize info using Notion's powerful AI assistant.",
    slot: "top-right",
  },
  {
    icon: <LinkedInIcon />,
    label: "LinkedIn",
    desc: "Connect with LinkedIn and with dozens of other tools in it.",
    slot: "bottom-left",
  },
  {
    icon: <XIcon />,
    label: "Twitter",
    desc: "Connect with Twitter and with dozens of other tools in it without code.",
    slot: "bottom-right",
  },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
};

const fadeCard = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Integrations() {
  return (
    <section className="ig-section">
      <div className="ig-bg-glow" />
      
      <div className="ig-wrap">
        <motion.div
          className="ig-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="ig-badge">Integrations</div>
          <h2>Seamless Integrations</h2>
          <p>Connect with your favorite tools to streamline workflows</p>
        </motion.div>

        <div className="ig-grid-container">
          {/* Axis Lines */}
          <div className="ig-axis-h" />
          <div className="ig-axis-v" />
          
          <motion.div
            className="ig-quadrants"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Center Hub */}
            <div className="ig-hub-wrapper">
              <div className="ig-hub-flare" />
              <div className="ig-hub-ring" />
              <div className="ig-hub-ring" />
              <div className="ig-hub-center">
                <HubIcon />
              </div>
            </div>

            {/* Quadrant Cards */}
            {integrations.map((item) => (
              <motion.div
                className={`ig-card-quad ${item.slot}`}
                key={item.label}
                variants={fadeCard}
              >
                <div className="ig-card-inner">
                  <div className="ig-card-icon-box">
                    {item.icon}
                  </div>
                  <p className="ig-card-desc-text">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
