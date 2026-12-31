import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import Reveal from "../../components/Reveal/Reveal";
import styles from "./MyJourney.module.scss";
import { experiences } from "../../data/experiences";
import JourneyCard from "../../components/Journey/Journey";

export default function MyJourney() {
  const timeline = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timeline,
    offset: ["start 75%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <section id="journey" className="section">
      <div className="container">
        <SectionTitle title="My Journey" />
        <div ref={timeline} className={styles.column}>
          <motion.span className={styles.progress} style={{ scaleY }} aria-hidden="true" />
          {experiences.map((experience) => (
            <div key={experience.jobTitle} className={styles.stop}>
              <motion.span
                className={styles.dot}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -25% 0px" }}
                transition={{ type: "spring", stiffness: 300, damping: 14 }}
                aria-hidden="true"
              />
              <Reveal y={50}>
                <JourneyCard journey={experience} />
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
