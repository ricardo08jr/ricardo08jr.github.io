import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import Topbar from "./components/Topbar";
import IntroSection from "./components/IntroSection";
import AboutSection from "./components/AboutSection";
import SkillsBlock from "./components/SkillsBlock";
import ExperienceTimeline from "./components/ExperienceTimeline";
import ProjectsBlock from "./components/ProjectsBlock";
import ContactBlock from "./components/ContactBlock";
import SiteFooter from "./components/SiteFooter";
import EducationSection from "./components/EducationSection";
import DefaultImage from "./assets/no-image-available.jpg"
import education from "./data/education";
import certification from "./data/certification";
export default function App() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage === "en" ? "en" : "pt-BR";
    document.title = `${t("intro.name")} | ${t("intro.roles")}`;
  }, [i18n.resolvedLanguage, t]);

  useEffect(() => {
    document.body.classList.add("page-loaded");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Topbar />
      <main>
        <IntroSection />
        <AboutSection />
        <ProjectsBlock />
        <ExperienceTimeline />
         <EducationSection
         id="certification"
            title="cert.title"
            education={certification}
            defaultImage={DefaultImage}
          />
         <EducationSection
         id="education"
        title="education.title"
        education={education}
        defaultImage= {DefaultImage}
      />
        <SkillsBlock />
        <ContactBlock />
      </main>
      <SiteFooter />
    </>
  );
}
