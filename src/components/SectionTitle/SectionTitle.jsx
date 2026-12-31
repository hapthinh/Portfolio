import { motion } from 'framer-motion';
import styles from './SectionTitle.module.scss';

const viewport = { once: true, amount: 0.6 };

function SectionTitle({ title }) {
  return (
    <div className={styles.wrapper}>
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={{ type: 'spring', stiffness: 140, damping: 16 }}
      >
        {title}
      </motion.h2>
      <motion.span
        className={styles.line}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={viewport}
        transition={{ duration: 0.6, delay: 0.25, ease: 'easeOut' }}
      />
    </div>
  );
}

export default SectionTitle;
