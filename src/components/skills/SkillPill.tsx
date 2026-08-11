type SkillPillProps = {
  name: string;
  color: string;
};

export default function SkillPill({ name, color }: SkillPillProps) {
  return (
    <span
      className={`inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm cursor-default ${color}`}
    >
      {name}
    </span>
  );
}
