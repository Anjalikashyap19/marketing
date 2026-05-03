import {
  Monitor,
  PenTool,
  Layers,
  Image,
  Code2,
  Search,
  Sparkles,
  Megaphone,
  Layout,
  Zap,
  ArrowLeftRight,
  Video,
  Edit3,
  PictureInPicture,
  Target,
} from "lucide-react";
import "../assets/services.css";

const serviceTags = [
  { icon: ArrowLeftRight, text: "Framer Migration" },
  { icon: Video, text: "Video & Motion Graphics" },
  { icon: Edit3, text: "Copywriting" },
  { icon: PictureInPicture, text: "Posters" },
  { icon: Code2, text: "Custom Code" },
  { icon: Search, text: "SEO" },
  { icon: Sparkles, text: "Icons" },
  { icon: Megaphone, text: "Social Media" },
  { icon: Layout, text: "Landing Pages" },
  { icon: Zap, text: "Optimization" },
  { icon: Target, text: "Marketing" },
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-container">
        <div className="services-top">
          <div>
            <div className="section-badge">
              <span></span> Design services
            </div>

            <h2>
              Design <span>Services</span>
            </h2>

            <p>Explore a suite of design services to elevate your brand.</p>
          </div>

          <a href="#contact" className="contact-btn">
            Contact Now
          </a>
        </div>

        <div className="services-stack">
          <div className="service-card big-preview-card">
            <div className="service-title">
              <Monitor size={28} />
              <h3>Website Design</h3>
            </div>

            <p>
              Designing breathtaking, user-centric websites that boost engagement,
              conversions, and growth, perfectly aligned with your brand.
            </p>

            <div className="wide-preview">
              <img src="https://framerusercontent.com/images/IwwlXF60xjgLFBH3Sj6kzl9eXs.png?scale-down-to=2048&width=2400&height=1260" alt="Website design preview" />
            </div>
          </div>

          <div className="service-card">
            <div className="service-title">
              <Image size={28} />
              <h3>Graphic Design</h3>
            </div>
            <p>
              Crafting bold, engaging, and versatile graphic designs that elevate
              your brand and captivate your audience.
            </p>
          </div>

          <div className="service-card">
            <div className="service-title">
              <PenTool size={28} />
              <h3>Logo Design</h3>
            </div>
            <p>
              Crafting distinctive, scalable, and impactful logos that embody your
              brand’s identity and vision.
            </p>
          </div>

          <div className="service-card big-preview-card">
            <div className="service-title">
              <Layers size={28} />
              <h3>Framer Design</h3>
            </div>

            <p>
              Bringing ideas to life with interactive, user-centered Framer designs
              that simplify complexity and elevate user experience.
            </p>

            <div className="framer-preview-row">
              <img src="https://framerusercontent.com/images/qaXP9CBTkpCNVvyTQ6Uxc8kN5ts.png?scale-down-to=2048&width=4000&height=3000" alt="Framer preview 1" />
              <img src="https://framerusercontent.com/images/Uh4eI5tuS1UcMjPLwFeqxnXBJKQ.png?scale-down-to=2048&width=3840&height=2880" alt="Framer preview 2" />
              <img src="https://framerusercontent.com/images/B6zI6nUrHNwrRM7ASHmAUUgXW0c.png?scale-down-to=2048&width=3514&height=2319" alt="Framer preview 3" />
            </div>
          </div>
        </div>

        <div className="services-tags">
          <div className="tags-row">
            {serviceTags.slice(0, 5).map((item, index) => {
              const Icon = item.icon;
              return (
                <div className="service-tag" key={`row1-${index}`}>
                  <Icon size={22} />
                  {item.text}
                </div>
              );
            })}
          </div>
          <div className="tags-row reverse">
            {serviceTags.slice(5, 11).map((item, index) => {
              const Icon = item.icon;
              return (
                <div className="service-tag" key={`row2-${index}`}>
                  <Icon size={22} />
                  {item.text}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;