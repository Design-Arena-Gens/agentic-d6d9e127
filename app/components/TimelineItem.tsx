interface TimelineItemProps {
  role: string;
  company: string;
  period: string;
  description: string;
}

export function TimelineItem({ role, company, period, description }: TimelineItemProps) {
  return (
    <div className="timeline-item">
      <span>{period}</span>
      <h3>
        {role} · {company}
      </h3>
      <p>{description}</p>
    </div>
  );
}
