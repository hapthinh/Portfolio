import { FaAnglesDown } from 'react-icons/fa6';
import { motion, useReducedMotion } from 'framer-motion';
import ThemeToggle from '../../components/ThemeToggle/ThemeToggle';
import SkyScene from '../../components/SkyScene/SkyScene';
import { useTypewriter } from '../../hooks/useTypewriter';
import styles from './Hero.module.scss';

const name = 'HA PHUC THINH';
const roles = ['Web Developer', 'Frontend Developer', 'Problem Solver'];

const rise = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
});

function Name() {
  let position = 0;

  return (
    <h1 aria-label={name}>
      {name.split(' ').map((word) => (
        <span key={word} className={styles.word} aria-hidden="true">
          {[...word].map((letter) => {
            const order = position++;
            return (
              <motion.span
                key={order}
                className={styles.letterDrop}
                initial={{ opacity: 0, y: -90, rotate: order % 2 ? 14 : -14 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.45 + order * 0.06 }}
              >
                <span className={styles.letter} style={{ '--order': order }}>{letter}</span>
              </motion.span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}

function Role() {
  const role = useTypewriter(roles, !useReducedMotion());

  return (
    <motion.p className={styles.role} {...rise(1.1)}>
      <span className={styles.srOnly}>I am a {roles[0]}</span>
      <span aria-hidden="true">
        I am a {role}<span className={styles.caret} /> 💻
      </span>
    </motion.p>
  );
}

function Hero({ theme, onToggleTheme }) {
  return (
    <section id="hero" className={styles.hero}>
      <SkyScene />

      <div className={styles.themeToggle}>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>

      <div className={`container ${styles.content}`}>
        <motion.p className={styles.greeting} {...rise(0.2)}>
          <span className={styles.wave}>👋</span> Hi,
        </motion.p>
        <motion.p className={styles.subtitle} {...rise(0.32)}>My name is</motion.p>
        <Name />
        <Role />

        <a href="#about" className={styles.scrollDown} aria-label="Scroll to About">
          <FaAnglesDown />
        </a>
      </div>
    </section>
  );
}

export default Hero;
