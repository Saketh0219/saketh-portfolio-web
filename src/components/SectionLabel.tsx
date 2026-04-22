interface Props {
  label: string;
}

export function SectionLabel({ label }: Props) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-[3px] h-[14px] bg-[#10b981] rounded-full flex-shrink-0" />
      <span className="text-[#52525b] text-[10px] font-extrabold tracking-[3px] uppercase">
        {label}
      </span>
      <div className="flex-1 h-px bg-[#1e1e22]" />
    </div>
  );
}
