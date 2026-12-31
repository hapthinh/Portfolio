import styles from "./Capybara.module.scss";

// motion: "walk" | "paused" (frozen mid-step) | "still" (standing)
export default function Capybara({ motion = "walk" }) {
  return (
    <div className={`${styles.capybara} ${styles[motion] ?? ""}`} aria-hidden="true">
      <div className={styles.capyHead}>
        <div className={styles.capyEar}>
          <div className={styles.capyEarInner} />
        </div>
        <div className={styles.capyEar} />
        <div className={styles.capyMouth}>
          <div className={styles.capyLips} />
          <div className={styles.capyLips} />
        </div>
        <div className={styles.capyEye} />
        <div className={styles.capyEye} />
      </div>
      <div className={styles.capyLegBack} />
      <div className={styles.capyLeg} />
      <div className={styles.capyLeg} />
      <div className={styles.capyBody} />
    </div>
  );
}
