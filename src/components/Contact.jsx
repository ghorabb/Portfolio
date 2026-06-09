import Reveal from "./Reveal";
import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="section">
      <Reveal>
        <div className="section-label">Contact</div>
        <div className="contact-inner">
          <h2>Let&apos;s work together</h2>
          <p>
            Open to Frontend Developer opportunities — full-time or freelance.
          </p>

          <a href="mailto:khaledghorab38@gmail.com" className="contact-email">
            khaledghorab38@gmail.com
          </a>

          <a href="tel:+201277369951" className="contact-phone">
            +20 1277369951
          </a>

          <a href="mailto:khaledghorab38@gmail.com" className="btn-primary">
            Send a message
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export default Contact;
