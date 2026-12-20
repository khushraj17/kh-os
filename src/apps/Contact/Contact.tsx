
import { ArrowUpRight, MapPin } from "lucide-react";
import "./Contact.css";

function Contact() {
  return (
    <main className="contact-container">
      <div className="contact-main">
        {/* <span className="contact-eyebrow">
          ( 08 ) — CONTACT
        </span> */}

        <h1 className="contact-hero-title">
          Let's make something{" "}
          <em>worth</em>
          <br />
          remembering
        </h1>

        <div className="contact-hero-actions">
            <a
                href="mailto:khushrajrane@gmail.com?subject=Let's%20Connect"
                className="contact-primary-button"
            >
                Start a conversation
                <ArrowUpRight size={17} />
            </a>

            <a
                href="https://github.com/khushraj17"
                target="_blank"
                rel="noreferrer"
                className="contact-social-button"
            >
                GitHub ↗
            </a>

            <a
                href="https://www.linkedin.com/in/khushraj-rane-772abb30b/"
                target="_blank"
                rel="noreferrer"
                className="contact-social-button"
            >
                LinkedIn ↗
            </a>
            </div>
      </div>

     <section className="contact-bottom-info">
        <div className="contact-info-item">
            <span>RESPONSE TIME</span>
            <h2>Within 24 hours</h2>
        </div>

        <div className="contact-info-item">
            <span>AVAILABILITY</span>
            <h2>Open to opportunities</h2>
        </div>

        <div className="contact-info-item">
            <span>LOCATION</span>
            <h2>
            <MapPin size={15} />
            Bhopal, India
            </h2>
        </div>
        </section>
    </main>
  );
}

export default Contact;
