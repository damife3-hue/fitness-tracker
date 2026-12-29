type ProgressCardProps = {
  title: string; // for example "Weekly target"
  summary: string; // for example "1 of 3 workouts"
  done: number; // how many bars are filled
  total: number; // how many bars there are
};

export default function ProgressCard({ title, summary, done, total }: ProgressCardProps) {
  return (
    <section className="panel" aria-label={title}>
      <div className="panel-row">
        <h2 className="panel-title">{title}</h2>
        <span className="panel-summary">{summary}</span>
      </div>

      <div className="xp" role="img" aria-label={summary}>
        {Array.from({ length: total }, (_, index) => (
          <div className="xp-track" key={index}>
            <div className="xp-fill" style={{ transform: `scaleX(${index < done ? 1 : 0})` }} />
          </div>
        ))}
      </div>
    </section>
  );
}
