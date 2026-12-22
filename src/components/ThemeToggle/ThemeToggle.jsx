import styles from './ThemeToggle.module.scss'

function ThemeToggle({ theme, onToggle }) {
  // The stored value "light" selects the dark palette (see global.scss).
  const isDark = theme === 'light'

  return (
    <label className={styles.themeToggle}>
      <input
        className={styles.checkbox}
        type="checkbox"
        role="switch"
        aria-label="Dark mode"
        checked={isDark}
        onChange={onToggle}
      />

      <span className={styles.toggle} aria-hidden="true">
        <span className={styles.toggleButton}>
          <span className={`${styles.crater} ${styles.crater1}`}></span>
          <span className={`${styles.crater} ${styles.crater2}`}></span>
          <span className={`${styles.crater} ${styles.crater3}`}></span>
          <span className={`${styles.crater} ${styles.crater4}`}></span>
          <span className={`${styles.crater} ${styles.crater5}`}></span>
          <span className={`${styles.crater} ${styles.crater6}`}></span>
          <span className={`${styles.crater} ${styles.crater7}`}></span>
        </span>

        <span className={`${styles.star} ${styles.star1}`}></span>
        <span className={`${styles.star} ${styles.star2}`}></span>
        <span className={`${styles.star} ${styles.star3}`}></span>
        <span className={`${styles.star} ${styles.star4}`}></span>
        <span className={`${styles.star} ${styles.star5}`}></span>
        <span className={`${styles.star} ${styles.star6}`}></span>
        <span className={`${styles.star} ${styles.star7}`}></span>
        <span className={`${styles.star} ${styles.star8}`}></span>
      </span>
    </label>
  )
}

export default ThemeToggle