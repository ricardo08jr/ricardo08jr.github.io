import { FaBriefcase, FaReact, FaPython, FaPhp, FaDatabase } from "react-icons/fa";
import { TbBrandCSharp } from "react-icons/tb";
import { DiJava } from "react-icons/di";
import { 
  SiPostgresql, 
  SiDocker, 
  SiGithubactions, 
  SiRedis,
  SiMysql,
  SiCpanel,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiSpringboot,
  SiFastapi,
  SiJunit5
} from "react-icons/si";
import { useTranslation } from "react-i18next";




const EXPERIENCES = [
  {
    title: "experience.mbm.role",
    org: "experience.mbm.company",
    period: "experience.mbm.period",
    description: "experience.mbm.description",
    technologies: [
      { name: "C#", icon: TbBrandCSharp },
      { name: ".NET", icon: null },
      { name: "ASP.NET MVC", icon: null },
      { name: "SQL Server", icon: FaDatabase },
      { name: "Entity Framework", icon: null },
      { name: "Dapper", icon: null },
      { name: "Worker Services", icon: null },
      { name: "Cache-Aside", icon: null },
    ],
  },
  {
    title: "experience.daoster.role",
    org: "experience.daoster.company",
    period: "experience.daoster.period",
    description:
      `experience.daoster.description`,
    technologies: [
      { name: "Java", icon: DiJava },
      { name: "Spring Boot", icon: SiSpringboot },
      { name: "Spring MVC", icon: null },
      { name: "Spring Data", icon: null },
      { name: "JUnit", icon: SiJunit5 },
      { name: "Mockito", icon: null },
      { name: "PHP", icon: FaPhp, FaDatabase },
      { name: "MySQL", icon: SiMysql },
      { name: "cPanel", icon: SiCpanel },
      { name: "Smarty", icon: null },
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss },
      { name: "JavaScript", icon: SiJavascript }
    ]
  },
  {
    title: "experience.freelancer.role",
    org: "experience.freelancer.type",
    period: "experience.freelancer.period",
    description:
      `experience.freelancer.description`,
    technologies: [
      {name: "Python", icon:FaPython},
      { name: "FastAPI", icon: SiFastapi },
      { name: "PostgreSQL", icon: SiPostgresql },
      {name: "Redis", icon:SiRedis},
      { name: "Docker", icon: SiDocker },
      { name: "GitHub Actions", icon: SiGithubactions },
      { name: "React", icon: FaReact },
      { name: "Zustand", icon: null },
      { name: "Locust", icon: null }
    ]
  },
  {
    title: "experience.teaching.role",
    org: "experience.teaching.company",
    period: "experience.teaching.period",
    description:
      `experience.teaching.description`,
    technologies: [
      { label: "experience.teaching.techs.didacticCommunication", icon: null },
      { label: "experience.teaching.techs.leadershipGroup", icon: null },
      { label: "experience.teaching.techs.lessonPlanning", icon: null }
    ]
  }
] as const;


export default function ExperienceTimeline() {
  const { t } = useTranslation();
  return (
    <>
      <section id="experience" className="experience-section reveal">
        <div className="container">
          <h2 className="section-title resume-title">
            <FaBriefcase aria-hidden="true" /> {t("experience.title")}
          </h2>

          <div className="experience-timeline">
            {EXPERIENCES.map((item) => (
              <article key={`${item.title}-${item.period}`} className="experience-item reveal">
                <span className="experience-dot" aria-hidden="true" />
                <div className="experience-content">
                  <p className="experience-period">{t(item.period)}</p>
                  <h3>{t(item.title)}</h3>
                  <p className="experience-org">{t(item.org)}</p>
                  {[t(item.description, { returnObjects: true })].flat().map((paragraph) => (
                    <p key={paragraph} className="experience-description">{paragraph}</p>
                  ))}

                  <div className="experience-tech">
                    {item.technologies.map((tech) => {
                      const Icon = tech.icon;
                      const label = "label" in tech ? t(tech.label) : tech.name;

                      return (
                        <span key={label} className="experience-tech-item" title={label}>
                          {Icon && <Icon aria-hidden="true" />}
                          <small>{label}</small>
                        </span>
                      );
                    })}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
