import { Award } from "lucide-react";
import { profile, experience, projects, skills } from "../data/portfolio";
import { SocialLinks } from "../components/SocialLinks";
import { SectionLabel } from "../components/SectionLabel";
import { ProjectCard } from "../components/ProjectCard";
import { SkillBadge } from "../components/SkillBadge";

const nameParts = profile.name.split(" ");
const firstName = nameParts[0] ?? "";
const lastName = nameParts.slice(1).join(" ");

export function HomePage() {
  return (
    <div className="min-h-screen bg-[#070709]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">

        {/* ── HERO ───────────────────────────────── */}
        <section className="pt-10 sm:pt-14">
          {/* Availability badge */}
          <div className="anim-fill animate-scale-in inline-flex items-center gap-2 bg-[#10b981]/8 border border-[#10b981]/15 px-3 py-1.5 rounded-full mb-5 sm:mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse-dot" />
            <span className="text-[#10b981] text-[9px] font-extrabold tracking-[2.5px]">
              AVAILABLE FOR OPPORTUNITIES
            </span>
          </div>

          {/* Name */}
          <div className="anim-fill animate-fade-in-up delay-150">
            <h1 className="text-[clamp(2.5rem,12vw,4.5rem)] font-black uppercase leading-[0.95] tracking-tight text-white">
              {firstName}
            </h1>
            <h1 className="text-[clamp(2.5rem,12vw,4.5rem)] font-black uppercase leading-[0.95] tracking-tight text-[#34d399] mt-1">
              {lastName}
            </h1>
          </div>

          {/* Role */}
          <p className="anim-fill animate-fade-in delay-300 text-[#71717a] text-sm font-medium mt-4 tracking-wide">
            {profile.role}
          </p>

          {/* Social Links */}
          <div className="anim-fill animate-fade-in-up delay-400">
            <SocialLinks
              github={profile.github}
              linkedin={profile.linkedin}
              email={profile.email}
            />
          </div>
        </section>

        {/* ── ABOUT ME ───────────────────────────── */}
        <section className="mt-10 sm:mt-12 anim-fill animate-fade-in-up delay-400">
          <SectionLabel label="About Me" />
          <div className="bg-[#111113] border border-[#1e1e22] rounded-2xl p-4 sm:p-5">
            <p className="text-[#a1a1aa] text-sm leading-6">
              Full Stack Developer with{" "}
              <span className="text-[#10b981] font-semibold">2.7 years</span>{" "}
              of experience building mobile apps &amp; backend APIs using{" "}
              <span className="text-[#10b981] font-semibold">React Native</span>,{" "}
              <span className="text-[#10b981] font-semibold">.NET MAUI</span>, and{" "}
              <span className="text-[#10b981] font-semibold">ASP.NET Core</span>. Proficient in
              AI-assisted development workflows.
            </p>

            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-[#1e1e22]">
              <Award size={13} className="text-[#10b981] flex-shrink-0" />
              <span className="text-[#059669] text-[9px] font-extrabold tracking-[2px]">
                MICROSOFT CERTIFIED AZURE DATA ENGINEER
              </span>
            </div>
          </div>
        </section>

        {/* ── EXPERIENCE ─────────────────────────── */}
        <section className="mt-10 anim-fill animate-fade-in-up delay-500">
          <SectionLabel label="Experience" />
          {experience.map((exp) => (
            <div key={exp.id} className="bg-[#111113] border border-[#1e1e22] rounded-2xl p-4 sm:p-5 mb-3">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex-1 min-w-0">
                  <h3 className="text-[#e4e4e7] text-base font-bold leading-tight">{exp.company}</h3>
                  <p className="text-[#10b981] text-[13px] font-semibold mt-0.5">{exp.role}</p>
                </div>
                <span className="flex-shrink-0 bg-[#1e1e22] text-[#a1a1aa] text-[10px] font-semibold px-2.5 sm:px-3 py-1.5 rounded-full">
                  {exp.duration}
                </span>
              </div>
              <p className="text-[#52525b] text-[13px] leading-5">{exp.description}</p>
            </div>
          ))}
        </section>

        {/* ── PROJECTS ───────────────────────────── */}
        <section className="mt-10 anim-fill animate-fade-in-up delay-600">
          <SectionLabel label="Featured Projects" />
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              id={project.id}
              index={index + 1}
              title={project.title}
              techStack={project.techStack}
            />
          ))}
        </section>

        {/* ── SKILLS ─────────────────────────────── */}
        <section className="mt-10 anim-fill animate-fade-in-up delay-700">
          <SectionLabel label="Technical Skills" />
          {skills.map((group) => (
            <div key={group.category} className="mb-6">
              <p className="text-[#3f3f46] text-[10px] font-extrabold tracking-[2px] uppercase mb-3">
                {group.category}
              </p>
              <div className="flex flex-wrap">
                {group.items.map((skill, i) => (
                  <SkillBadge key={`${group.category}-${i}`} label={skill} category={group.category} />
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* ── FOOTER ─────────────────────────────── */}
        <footer className="mt-12 sm:mt-16 pt-5 border-t border-[#18181b] flex flex-col sm:flex-row items-center sm:justify-between gap-3 sm:gap-0">
          <p className="text-[#3f3f46] text-[10px] font-medium">© 2026 Saketh Gajula</p>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse-dot" />
            <span className="text-[#059669] text-[9px] font-extrabold tracking-[2px]">OPEN TO WORK</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
