import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import Capybara from "../Capybara/Capybara";
import styles from "./ScrollCapybara.module.scss";

// Reading progress: the capybara runs along the navbar edge while the page scrolls.
export default function ScrollCapybara() {
  const { scrollYProgress } = useScroll();
  const [running, setRunning] = useState(false);
  const [backward, setBackward] = useState(false);
  const stopTimer = useRef();

  const left = useTransform(scrollYProgress, (value) => `${value * 100}%`);
  const x = useTransform(scrollYProgress, (value) => `${value * -100}%`);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setBackward(value < (scrollYProgress.getPrevious() ?? 0));
    setRunning(true);
    clearTimeout(stopTimer.current);
    stopTimer.current = setTimeout(() => setRunning(false), 160);
  });

  useEffect(() => () => clearTimeout(stopTimer.current), []);

  return (
    <div className={styles.track} aria-hidden="true">
      <motion.div className={styles.line} style={{ scaleX: scrollYProgress }} />
      <motion.div className={styles.runner} style={{ left, x }}>
        <div className={backward ? styles.backward : undefined}>
          <Capybara motion={running ? "walk" : "still"} />
        </div>
      </motion.div>
    </div>
  );
}
