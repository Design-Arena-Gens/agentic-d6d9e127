interface SectionHeadingProps {
  label: string;
}

export function SectionHeading({ label }: SectionHeadingProps) {
  return <p className="section-heading">{label}</p>;
}
