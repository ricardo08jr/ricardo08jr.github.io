import { useState } from "react";
import projects from "../data/projects";
import type { Project } from "../types";
import ProjectModal from "./ProjectModal";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import DefaultImage from "../assets/no-image-available.jpg"
import { useTranslation } from "react-i18next";
export default function ProjectsBlock() {
  const [selected, setSelected] = useState<Project | null>(null);
  const { t } = useTranslation();
  return (
    <section id="projects" className="projects-section reveal">
      <div className="container">
        <h2 className="section-title">{t("projects.title")}</h2>

        <div className="projects-grid">
          {projects.map((p) => (
            <article
              key={p.id}
              className="project-card reveal"
              tabIndex={0}
              onClick={() => setSelected(p)}
              onKeyDown={(e) => {
                if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  setSelected(p);
                }
              }}
              role="button"
              aria-label={t("projects.open", { project: t(p.title) })}
            >
              <div className="project-media">
                <img src={p.image || DefaultImage} alt="" loading="lazy" />
              </div>

              <div className="project-info">
                <h4>{t(p.title)}</h4>
                {String(t(p.description)).split("\n").map((linha, index) => (
                       <p key={index}>{linha}</p>
                 ))}

                <div className="project-footer">
                  <div className="tags">
                    {p.tech?.map((te) => (
                      <span className="tag" key={te}>
                        {te}
                      </span>
                    ))}
                  </div>
                  <div className="links" onClick={(event) => event.stopPropagation()}>
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer" aria-label={t("buttons.demo")} title={t("buttons.demo")}>
                        <FaExternalLinkAlt />
                      </a>
                    )}
                    {p.repo && (
                      <a href={p.repo} target="_blank" rel="noreferrer" aria-label={t("buttons.repo")} title={t("buttons.repo")}>
                        <FaGithub />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
