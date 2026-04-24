import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft, Smartphone, Globe, ArrowRight } from "lucide-react";
import { projects } from "../data/portfolio";
import { Icon } from "../components/Icon";

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#070709] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#52525b] text-sm">Project not found</p>
          <button
            onClick={() => navigate("/")}
            className="mt-4 text-[#10b981] text-sm underline"
          >
            Go back home
          </button>
        </div>
      </div>
    );
  }

  const projectIndex = projects.findIndex((p) => p.id === id) + 1;
  const isWebApp = project.type === "Web Application";
  const typeBadgeColor = isWebApp ? "text-[#8b5cf6]" : "text-[#10b981]";
  const typeBadgeBg   = isWebApp ? "bg-[#8b5cf6]/8 border-[#8b5cf6]/15" : "bg-[#10b981]/8 border-[#10b981]/15";

  return (
    <div className="min-h-screen bg-[#070709]">

      {/* ── STICKY HEADER ──────────────────────── */}
      <header className="sticky top-0 z-10 bg-[#070709]/90 backdrop-blur-sm border-b border-[#1e1e22]">
        <div className="max-w-2xl mx-auto px-4 sm:px-5 py-3 sm:py-3.5 flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-[#111113] border border-[#1e1e22] hover:border-[#10b981]/40 transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft size={16} className="text-[#e4e4e7]" />
          </button>

          <span className="text-[#52525b] text-[10px] font-extrabold tracking-[2px] uppercase">
            0{projectIndex} / Project
          </span>

          {/* Spacer (mirrors back button) */}
          <div className="w-9 h-9" />
        </div>
      </header>

      {/* ── CONTENT ────────────────────────────── */}
      <main className="max-w-2xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">

        {/* Title Block */}
        <section className="mt-7 anim-fill animate-fade-in-up">
          <h1 className="text-[#e4e4e7] text-2xl sm:text-3xl font-extrabold tracking-tight">
            {project.title}
          </h1>
          <p className="text-[#a1a1aa] text-[14px] sm:text-[15px] font-medium mt-1">{project.subtitle}</p>

          <span className={`inline-flex items-center gap-1.5 mt-3.5 px-3 py-1.5 rounded-full border text-[11px] font-bold ${typeBadgeBg} ${typeBadgeColor}`}>
            {isWebApp
              ? <Globe size={11} />
              : <Smartphone size={11} />
            }
            {project.type}
          </span>
        </section>

        {/* Description */}
        <section className="mt-7 anim-fill animate-fade-in-up delay-100">
          <p className="text-[#a1a1aa] text-sm leading-6">{project.description}</p>
        </section>

        {/* Tech Stack */}
        <section className="mt-7 anim-fill animate-fade-in-up delay-200">
          <p className="text-[#52525b] text-[10px] font-extrabold tracking-[3px] uppercase mb-4">
            TECH STACK
          </p>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="bg-[#111113] border border-[#1e1e22] text-[#059669] text-xs font-bold px-3.5 py-2 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Screenshots (Dentomate & FireExt) */}
        {project.hasScreenshots && project.screenshots.length > 0 && (
          <section className="mt-7 anim-fill animate-fade-in-up delay-300">
            <p className="text-[#52525b] text-[10px] font-extrabold tracking-[3px] uppercase mb-4">
              SCREENSHOTS
            </p>
            <div className="space-y-3">
              {project.screenshots.map((shot, i) => (
                <div
                  key={shot.label}
                  className="bg-[#111113] border border-[#1e1e22] rounded-2xl overflow-hidden anim-fill animate-scale-in"
                  style={{ animationDelay: `${400 + i * 120}ms` }}
                >
                  <img
                    src={shot.src}
                    alt={shot.label}
                    className="w-full object-contain bg-[#0d0d0f]"
                    style={{ maxHeight: "360px" }}
                    loading="lazy"
                  />
                  <div className="flex items-center gap-2 px-4 py-3 border-t border-[#1e1e22]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                    <span className="text-[#a1a1aa] text-xs font-semibold">{shot.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Architecture (LoveMyLotto) */}
        {"architecture" in project && (project as any).architecture && (
          <section className="mt-7 anim-fill animate-fade-in-up delay-300">
            <p className="text-[#52525b] text-[10px] font-extrabold tracking-[3px] uppercase mb-4">
              ARCHITECTURE OVERVIEW
            </p>
            <div className="bg-[#111113] border border-[#1e1e22] rounded-2xl p-6">
              <div className="flex items-center justify-center flex-wrap gap-3">
                {(project as any).architecture.map(
                  (node: { icon: string; label: string }, i: number) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="flex flex-col items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-[#10b981]/8 border border-[#10b981]/12 flex items-center justify-center">
                          <Icon name={node.icon} size={16} className="text-[#10b981]" />
                        </div>
                        <span className="text-[#52525b] text-[9px] font-bold text-center max-w-[56px] leading-tight">
                          {node.label}
                        </span>
                      </div>
                      {i < (project as any).architecture.length - 1 && (
                        <ArrowRight size={14} className="text-[#3f3f46] flex-shrink-0 mb-4" />
                      )}
                    </div>
                  )
                )}
              </div>
            </div>
          </section>
        )}

        {/* Features Grid (BITC) */}
        {"features" in project && (project as any).features && (
          <section className="mt-7 anim-fill animate-fade-in-up delay-300">
            <p className="text-[#52525b] text-[10px] font-extrabold tracking-[3px] uppercase mb-4">
              CORE FEATURES
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(project as any).features.map(
                (feat: { icon: string; label: string }, i: number) => (
                  <div
                    key={feat.label}
                    className="bg-[#111113] border border-[#1e1e22] rounded-2xl p-4 flex flex-col items-center gap-3 anim-fill animate-scale-in"
                    style={{ animationDelay: `${400 + i * 80}ms` }}
                  >
                    <div className="w-11 h-11 rounded-2xl bg-[#10b981]/8 border border-[#10b981]/12 flex items-center justify-center">
                      <Icon name={feat.icon} size={20} className="text-[#10b981]" />
                    </div>
                    <span className="text-[#a1a1aa] text-[11px] font-bold text-center">{feat.label}</span>
                  </div>
                )
              )}
            </div>
          </section>
        )}

        {/* Key Highlights */}
        <section className="mt-7 anim-fill animate-fade-in-up delay-500">
          <p className="text-[#52525b] text-[10px] font-extrabold tracking-[3px] uppercase mb-4">
            KEY HIGHLIGHTS
          </p>
          <div className="space-y-3">
            {project.highlights.map((item, i) => (
              <div
                key={item.title}
                className="flex gap-4 bg-[#111113] border border-[#1e1e22] rounded-2xl p-4 anim-fill animate-slide-in-left"
                style={{ animationDelay: `${600 + i * 100}ms` }}
              >
                <div className="w-10 h-10 rounded-xl bg-[#10b981]/8 border border-[#10b981]/12 flex items-center justify-center flex-shrink-0">
                  <Icon name={item.icon} size={18} className="text-[#10b981]" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[#e4e4e7] text-sm font-bold mb-1">{item.title}</h4>
                  <p className="text-[#52525b] text-xs leading-[18px] font-medium">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Navigation between projects */}
        <div className="mt-10 sm:mt-12 flex items-center justify-between pt-5 border-t border-[#18181b]">
          {projectIndex > 1 ? (
            <button
              onClick={() => navigate(`/project/${projects[projectIndex - 2].id}`)}
              className="flex items-center gap-2 text-[#52525b] hover:text-[#10b981] text-xs font-semibold transition-colors py-2 px-1"
            >
              <ArrowLeft size={14} />
              Prev Project
            </button>
          ) : (
            <div />
          )}
          {projectIndex < projects.length ? (
            <button
              onClick={() => navigate(`/project/${projects[projectIndex].id}`)}
              className="flex items-center gap-2 text-[#52525b] hover:text-[#10b981] text-xs font-semibold transition-colors py-2 px-1"
            >
              Next Project
              <ArrowRight size={14} />
            </button>
          ) : (
            <div />
          )}
        </div>
      </main>
    </div>
  );
}
