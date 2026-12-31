import SectionTitle from "../../components/SectionTitle/SectionTitle";
import Reveal from "../../components/Reveal/Reveal";
import Capybara from "../../components/Capybara/Capybara";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";
import styles from "./Contact.module.scss";

const links = [
  { label: "GitHub", href: "https://github.com/hapthinh", icon: FaGithub, external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/toby-ha/", icon: FaLinkedin, external: true },
  { label: "Email", href: "mailto:thinh.haphuc18@gmail.com", icon: FaEnvelope },
  { label: "Phone", href: "tel:0917558807", icon: FaPhone },
];

function Contact() {
  return (
    <section id="contact" className={`section ${styles.section}`}>
      <div className={`container ${styles.contact}`}>
        <SectionTitle title="Get in touch" />

        <p className={styles.desc}>
          Feel free to reach out if you have any questions or opportunities.
        </p>

        <div className={styles.contactGrid}>
          {links.map(({ label, href, icon: Icon, external }, index) => (
            <Reveal key={label} delay={index * 0.08}>
              <a href={href} {...(external && { target: "_blank", rel: "noreferrer" })}>
                <Icon />
                <span>{label}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>

      <div className={styles.nap} aria-hidden="true">
        <div className={styles.sleeper}>
          <span className={styles.z}>z</span>
          <span className={styles.z}>z</span>
          <span className={styles.z}>z</span>
          <Capybara motion="still" />
        </div>
        <svg className={styles.meadow} viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0 70C260 10 480 0 720 14s470 60 720 16v90H0Z" />
        </svg>
      </div>
    </section>
  );
}

export default Contact;
