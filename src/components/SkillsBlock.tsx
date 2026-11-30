import { FaAws, FaCode, FaCubes, FaDatabase, FaFlask, FaJava } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const GROUPS = [
  {
    title: "skills.backend",
    icon: FaJava,
    featured: "Java · Spring Boot · C#/.NET",
    skills: ["Spring MVC", "Spring Data", "ASP.NET MVC", "Entity Framework Core", "Dapper", "Python", "FastAPI", "PHP", "REST APIs", "Worker Services"],
  },
  {
    title: "skills.data",
    icon: FaDatabase,
    featured: "PostgreSQL · SQL Server",
    skills: ["MySQL", "Redis", "SQL", "Cache-Aside Pattern"],
  },
  {
    title: "skills.architecture",
    icon: FaCubes,
    featured: "Event-Driven Architecture (EDA)",
    skills: ["Design Patterns", "SOLID", "Clean Code", "Outbox Pattern", "Retry", "Dead-letter"],
    localized: ["skills.layered", "skills.asyncProcessing", "skills.concurrency", "skills.faultTolerance"],
  },
  {
    title: "skills.devops",
    icon: FaAws,
    featured: "Amazon Web Services (AWS)",
    skills: ["Docker", "Git", "GitHub Actions", "CI/CD", "Self-hosted Runners", "Linux"],
  },
  {
    title: "skills.quality",
    icon: FaFlask,
    skills: ["JUnit", "Mockito", "xUnit", "MSTest", "Playwright", "Locust"],
    localized: ["skills.unit", "skills.integration", "skills.e2e", "skills.load"],
  },
  {
    title: "skills.frontend",
    icon: FaCode,
    skills: ["React", "Zustand", "JavaScript", "HTML", "CSS", "Razor", "Smarty"],
  },
] as const;

export default function SkillsBlock() {
  const { t } = useTranslation();

  return (
    <section className="skills-section reveal" id="skills">
      <div className="container">
        <h2 className="section-title center">{t("skills.title")}</h2>
        <div className="skills-showcase">
          {GROUPS.map((group) => (
            <article key={group.title} className="skill-showcase-card reveal">
              <div className="skill-icon" aria-hidden="true"><group.icon /></div>
              <h3>{t(group.title)}</h3>
              {"featured" in group && <strong>{group.featured}</strong>}
              <p>
                {[
                  ...group.skills,
                  ...("localized" in group ? group.localized.map((skill) => t(skill)) : []),
                ].join(" · ")}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
