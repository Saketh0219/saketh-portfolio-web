import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Props {
  id: string;
  index: number;
  title: string;
  techStack: string[];
}

export function ProjectCard({ id, index, title, techStack }: Props) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(`/project/${id}`)}
      className="w-full flex items-center justify-between bg-[#111113] border border-[#1e1e22] rounded-2xl p-5 mb-3 hover:border-[#10b981]/30 hover:bg-[#111113]/80 transition-all duration-200 group text-left cursor-pointer"
    >
      <div className="flex-1 mr-4">
        <p className="text-[#52525b] text-[9px] font-extrabold tracking-[2px] uppercase mb-1.5">
          0{index} / Project
        </p>
        <h3 className="text-[#e4e4e7] text-[17px] font-bold mb-1">{title}</h3>
        <p className="text-[#059669] text-[11px] font-semibold">
          {techStack.slice(0, 4).join("  ·  ")}
        </p>
      </div>

      <div className="w-8 h-8 rounded-full bg-[#1a1a1e] flex items-center justify-center group-hover:bg-[#10b981]/15 transition-colors duration-200 flex-shrink-0">
        <ArrowRight size={14} className="text-[#10b981]" />
      </div>
    </button>
  );
}
