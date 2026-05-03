import React from "react";
import "./hero.css";

const headingWords = [
  "Designing",
  "Digital",
  "Products",
  "for",
  "Modern",
  "Brands.",
];

const subWords = [
  "We",
  "create",
  "user-focused",
  "websites,",
  "apps",
  "&",
  "product",
  "experiences.",
];

export default function Hero() {
  return (
    <section className="framer-12jsqv5" data-framer-name="Hero section">
      <div className="framer-1x6uj5v-container">
        <div
          className="framer-vL2XT framer-4el2p framer-1x94tzr framer-v-107oqav"
          data-border="true"
          data-framer-name="Full"
        >
          <div className="framer-tcvtcw" data-framer-name="new">
            <div className="framer-sca6v">
              <p>New</p>
            </div>
          </div>

          <div className="framer-finzms">
            <p>Product Design Studio</p>
          </div>
        </div>
      </div>

      <div className="framer-1tugo5b" data-framer-name="Content">
        <div className="framer-hq82fe" data-framer-name="Heading and subheading">
          <div className="framer-187ailk">
            <h1>
              {headingWords.map((word, index) => (
                <span key={index}>{word}</span>
              ))}
            </h1>
          </div>

          <div className="framer-18epya1">
            <p>
              {subWords.map((word, index) => (
                <span key={index}>{word}</span>
              ))}
            </p>
          </div>
        </div>

        <div className="framer-13fg4xq" data-framer-name="CTA">
          <div className="framer-u2rhn6-container">
            <a className="framer-mscS8 purple-btn" href="#contact">
              <div className="framer-1hhkatf">
                <div className="framer-15k178i">
                  <p>Get in touch</p>
                  <svg viewBox="0 0 24 24">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </div>

                <div className="framer-4obbbk">
                  <p>Get in touch</p>
                  <svg viewBox="0 0 24 24">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>
              </div>
            </a>
          </div>

          <div className="framer-vm7ljy-container">
            <a className="framer-mscS8 dark-btn" href="#services">
              <div className="framer-1hhkatf">
                <div className="framer-15k178i">
                  <p>View services</p>
                </div>

                <div className="framer-4obbbk">
                  <p>View services</p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="framer-v5tokv" data-framer-name="BG">
        <div className="framer-q5ecxp" data-framer-name="Big Circle"></div>
        <div className="framer-1mwerlq" data-framer-name="Small circle"></div>
      </div>

      <div className="framer-s696he-container">
        <div className="framer-lL6no" data-framer-name="Particles holder">
          <div className="particle-bg">
            {Array.from({ length: 55 }).map((_, i) => (
              <span
                key={i}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                }}
              />
            ))}
          </div>

          <div className="framer-1wt1rzf" data-framer-name="Void"></div>
        </div>
      </div>
    </section>
  );
}