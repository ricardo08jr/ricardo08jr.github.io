import { useTranslation } from "react-i18next";

const RESULTS = [
  { key: "sql", value: "≈89%" },
  { key: "cache", value: "≈30 s" },
  { key: "load", value: "500" },
  { key: "tests", value: "200+" },
  { key: "coverage", value: "95%" },
  { key: "setup", value: "≈4 h" },
] as const;

export default function AboutSection() {
  const { t } = useTranslation();
  return (
    <section id="about" className="about-section reveal">
      <div className="container">
        <h2 className="section-title">{t("about.title")}</h2>
        {t("about.description").split("\n\n").map((paragraph) => (
          <p key={paragraph} className="about-text">{paragraph}</p>
        ))}

        <div className="about-stats">
          {RESULTS.map(({ key, value }) => (
            <div key={key} className="stat reveal">
              <strong>{value}</strong>
              <span>{t(`about.stats.${key}`)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
