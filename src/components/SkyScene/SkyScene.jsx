import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FaHeart, FaPaperPlane } from "react-icons/fa";
import Capybara from "../Capybara/Capybara";
import styles from "./SkyScene.module.scss";

const spring = { stiffness: 60, damping: 18 };

// depth: how far the layer follows the mouse (px). sink: how far it lags behind on scroll (px).
function Layer({ pointer, scroll, depth, sink = 0, className, children }) {
  const x = useTransform(pointer.x, (value) => value * depth);
  const y = useTransform([pointer.y, scroll], ([py, progress]) => py * depth * 0.6 + progress * sink);

  return (
    <motion.div className={`${styles.layer} ${className ?? ""}`} style={{ x, y }}>
      {children}
    </motion.div>
  );
}

function Cloud({ className }) {
  return (
    <div className={`${styles.cloudPath} ${className}`}>
      <svg className={styles.cloud} viewBox="0 -16 200 104">
        <path d="M38 86a30 30 0 0 1-3-60 44 44 0 0 1 82-9 34 34 0 0 1 49 25 23 23 0 0 1-3 44Z" />
      </svg>
    </div>
  );
}

function Balloon() {
  return (
    <svg className={styles.balloon} viewBox="0 0 120 176">
      <path className={styles.balloonBody} d="M60 4C28 4 6 27 6 56c0 32 28 50 40 74h28c12-24 40-42 40-74C114 27 92 4 60 4Z" />
      <path className={styles.balloonStripe} d="M60 4C42 4 34 28 34 56c0 32 13 50 18 74h16c5-24 18-42 18-74C86 28 78 4 60 4Z" />
      <path className={styles.balloonCode} d="m47 46-13 13 13 13M73 46l13 13-13 13M65 40 55 78" />
      <path className={styles.balloonRope} d="M48 130l4 20M72 130l-4 20" />
      <path className={styles.balloonFlame} d="M60 130c6 7 5 13 0 16-5-3-6-9 0-16Z" />
      <rect className={styles.balloonBasket} x="47" y="150" width="26" height="20" rx="5" />
    </svg>
  );
}

export default function SkyScene() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(ref);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const still = useMotionValue(0);
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);
  const [hops, setHops] = useState(0);

  useEffect(() => {
    if (reduceMotion || !inView) return undefined;

    const followMouse = (event) => {
      if (event.pointerType !== "mouse") return;
      x.set((event.clientX / window.innerWidth - 0.5) * 2);
      y.set((event.clientY / window.innerHeight - 0.5) * 2);
    };

    window.addEventListener("pointermove", followMouse, { passive: true });
    return () => window.removeEventListener("pointermove", followMouse);
  }, [reduceMotion, inView, x, y]);

  const layer = { pointer: { x, y }, scroll: reduceMotion ? still : scrollYProgress };

  return (
    <div ref={ref} className={`${styles.scene} ${inView ? "" : styles.paused}`} aria-hidden="true">
      <Layer {...layer} depth={-6} sink={160} className={styles.night}>
        <div className={styles.starsSmall} />
        <div className={styles.starsMedium} />
        <div className={styles.starsLarge} />
        <div className={styles.shootingStar} />
        <div className={`${styles.shootingStar} ${styles.shootingStarLate}`} />
      </Layer>

      <Layer {...layer} depth={-14} sink={220}>
        <div className={styles.sun}>
          <div className={styles.sunRays} />
        </div>
        <div className={styles.moon} />
      </Layer>

      <Layer {...layer} depth={16} sink={120}>
        <Cloud className={styles.cloudFar} />
        <Cloud className={styles.cloudMiddle} />
        <Cloud className={styles.cloudNear} />
        <div className={styles.planePath}>
          <FaPaperPlane className={styles.plane} />
        </div>
      </Layer>

      <Layer {...layer} depth={28} sink={-60}>
        <Balloon />
      </Layer>

      <Layer {...layer} depth={-8} sink={70}>
        <svg className={`${styles.hill} ${styles.hillBack}`} viewBox="0 0 1440 260" preserveAspectRatio="none">
          <path d="M0 150C170 40 330 30 520 110s330 70 500-10 300-60 420 30v130H0Z" />
        </svg>
      </Layer>

      <Layer {...layer} depth={-14} sink={30}>
        <svg className={`${styles.hill} ${styles.hillMiddle}`} viewBox="0 0 1440 170" preserveAspectRatio="none">
          <path d="M0 40c240-34 460-28 720 0s500 26 720-6v136H0Z" />
        </svg>
        <div className={styles.walkPath}>
          <button
            type="button"
            tabIndex={-1}
            className={styles.walker}
            onClick={() => setHops((count) => count + 1)}
          >
            {hops > 0 && <FaHeart key={`heart-${hops}`} className={styles.heart} />}
            <span key={hops} className={hops > 0 ? styles.hop : styles.stand}>
              <Capybara motion={inView ? "walk" : "paused"} />
            </span>
          </button>
        </div>
      </Layer>

      <svg className={`${styles.hill} ${styles.hillFront}`} viewBox="0 0 1440 70" preserveAspectRatio="none">
        <path d="M0 34c200 34 420 30 700 4s520-34 740 2v32H0Z" />
      </svg>
    </div>
  );
}
