import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import styles from "./TiltCard.module.scss";

const spring = { stiffness: 220, damping: 20 };

// Leans toward the mouse and carries a soft light under it. Touch input is ignored.
export default function TiltCard({ children, className = "", max = 7 }) {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), spring);
  const rotateY = useSpring(useMotionValue(0), spring);

  const handleMove = (event) => {
    if (event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    const px = (event.clientX - box.left) / box.width;
    const py = (event.clientY - box.top) / box.height;

    card.style.setProperty("--light-x", `${px * 100}%`);
    card.style.setProperty("--light-y", `${py * 100}%`);
    if (reduceMotion) return;
    rotateX.set((0.5 - py) * 2 * max);
    rotateY.set((px - 0.5) * 2 * max);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      className={`${styles.tilt} ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
      <span className={styles.light} aria-hidden="true" />
    </motion.article>
  );
}
