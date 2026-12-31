import { skillGroups, skillHighlights } from "../../data/skills";
import Reveal from "../../components/Reveal/Reveal";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import TiltCard from "../../components/TiltCard/TiltCard";
import styles from "./Skills.module.scss";

function Skills() {
  return (
    <section id="skills" className={styles.skillsSection}>
      <div className="container">
        <SectionTitle title="Technical skills" />
        <div className={styles.highlightViewport}>
          <div className={styles.highlightTrack}>
            <div className={styles.highlightGroup}>
              {skillHighlights.map((item) => (
                <span key={item} className={styles.highlightChip} data-skill-highlight>
                  {item}
                </span>
              ))}
            </div>
            <div className={styles.highlightGroup} aria-hidden="true">
            {skillHighlights.map((item) => (
              <span key={item} className={styles.highlightChip}>
                {item}
              </span>
            ))}
            </div>
          </div>
        </div>

        <div className={styles.grid}>
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <Reveal key={group.title} delay={(index % 3) * 0.1}>
                <TiltCard className={styles.card} max={5}>
                  <div className={styles.cardHeader}>
                    <div className={styles.iconWrap}>
                      <Icon />
                    </div>

                    <h3 className={styles.cardTitle}>{group.title}</h3>
                  </div>

                  <div className={styles.tags}>
                    {group.items.map((item) => (
                      <span key={item} className={styles.tag}>
                        {item}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
