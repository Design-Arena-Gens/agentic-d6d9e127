interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  link?: string;
}

export function ProjectCard({ title, description, tags, link }: ProjectCardProps) {
  const Wrapper = link ? 'a' : 'div';

  return (
    <Wrapper
      className="card"
      {...(link
        ? {
            href: link,
            target: '_blank',
            rel: 'noopener noreferrer',
          }
        : {})}
    >
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="tag-list">
        {tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
    </Wrapper>
  );
}
