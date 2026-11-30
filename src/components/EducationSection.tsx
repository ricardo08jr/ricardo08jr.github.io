import React from "react";
import { FaGraduationCap } from "react-icons/fa";
import type { EducationItem } from "../types";
import { useTranslation } from "react-i18next";
type EducationSectionProps = {
  id: string;
  title: "cert.title" | "education.title";
  education?: EducationItem[];
  Icon?: React.ElementType;
  defaultImage?: string | null;
  className?: string;
};

export default function EducationSection({
  id,
  title,
  education = [],
  Icon = FaGraduationCap,
  defaultImage = null,
  className = "",
}: EducationSectionProps) {
  const { t } = useTranslation();
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    if (defaultImage && e.currentTarget.src !== defaultImage) {
      e.currentTarget.src = defaultImage;
    }
  };

  return (
    <section id={id} className={`experience-section reveal ${className}`}>
      <div className="container">
        <h2 className="section-title resume-title">
          <Icon aria-hidden="true" /> {t(title)}
        </h2>

        <div className="education-grid">
          {education.map((item) => {
            const label = item.titleKey ? t(item.titleKey) : item.title;

            return (
              <article key={`${item.titleKey ?? item.title}-${item.period}`} className="education-card reveal">
                <p className="education-period">{item.period}</p>

                {item.certificateImage && (
                  <img
                    className="education-certificate"
                    src={item.certificateImage}
                    alt={item.certificateAlt ?? `${t("cert.alt")} — ${label}`}
                    loading="lazy"
                    onError={handleImageError}
                  />
                )}

                <h3>{label}</h3>
                <p>{item.org}</p>
                {item.learned && <p className="education-learned">{t(item.learned)}</p>}
                {item.credentialUrl && (
                  <a
                    className="btn-outline education-credential-link"
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={t("cert.verifyName", { name: label })}
                  >
                    {t("cert.verify")}
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}