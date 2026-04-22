interface Props {
  label: string;
  category?: string;
}

function getDotColor(category?: string): string {
  switch (category) {
    case "Programming Languages": return "#0ea5e9";
    case "Frameworks":            return "#10b981";
    case "UI Technologies":       return "#f97316";
    case "Databases":             return "#a855f7";
    case "Cloud":                 return "#06b6d4";
    case "AI-Assisted Dev":       return "#10b981";
    case "Tools":                 return "#f59e0b";
    default:                      return "#10b981";
  }
}

export function SkillBadge({ label, category }: Props) {
  const dot = getDotColor(category);
  return (
    <span className="inline-flex items-center gap-2 bg-[#111113] border border-[#1e1e22] px-3 py-2.5 rounded-xl mr-2 mb-2 hover:border-[#10b981]/30 transition-colors duration-150">
      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: dot }} />
      <span className="text-[#a1a1aa] text-xs font-medium">{label}</span>
    </span>
  );
}
