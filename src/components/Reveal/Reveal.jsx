import { motion } from "framer-motion";

// Plays once when scrolled into view. Vertical only, so it can never cause sideways scroll.
export default function Reveal({ children, className, delay = 0, y = 36, scale = 1 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: "spring", stiffness: 110, damping: 18, delay }}
    >
      {children}
    </motion.div>
  );
}
