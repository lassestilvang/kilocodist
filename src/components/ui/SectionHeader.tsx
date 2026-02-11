interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="max-w-3xl mx-auto text-center mb-16">
      <span className="text-purple-500 font-semibold text-sm uppercase tracking-wider">
        {eyebrow}
      </span>
      <h2 className="mt-3 text-4xl md:text-5xl font-bold text-white">
        {title}
      </h2>
      <p className="mt-4 text-xl text-gray-400">{subtitle}</p>
    </div>
  );
}
