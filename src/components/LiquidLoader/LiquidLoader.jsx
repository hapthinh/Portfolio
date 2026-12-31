import { motion, useReducedMotion } from "framer-motion";
import { useEffect } from "react";
import Capybara from "../Capybara/Capybara";
import styles from "./LiquidLoader.module.scss";

export default function LiquidLoader({ onFinish }) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const finishTimer = setTimeout(() => onFinish?.(), 700);
    return () => clearTimeout(finishTimer);
  }, [onFinish]);

  // The page is already mounted underneath, so the loader closes like an iris onto it.
  const exit = reduceMotion ? { opacity: 0 } : { clipPath: "circle(0% at 50% 50%)" };

  return (
    <motion.div
      className={styles.wrapper}
      role="status"
      aria-label="Loading portfolio"
      initial={{ opacity: 1, clipPath: "circle(100% at 50% 50%)" }}
      exit={exit}
      transition={{ duration: reduceMotion ? 0.2 : 0.65, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className={styles.capybaraLoader} aria-hidden="true">
        <Capybara />
        <div className={styles.loaderTrack}>
          <div className={styles.loaderLine} />
        </div>
      </div>
    </motion.div>
  );
}
