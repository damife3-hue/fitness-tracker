type PlayerCardProps = {
  name: string; // the real name, or "" if there isn't one yet
  fallbackName: string; // shown on the card when name is empty
  rank: string; // the line under the name
  bars: (boolean | number)[]; // true or false, or a number from 0 to 1 for a part-filled bar  barsLabel?: string; // if given, screen readers announce the bars with this text
  barsLabel?: string; // if given, screen readers announce the bars with this text
  caption?: { left: string; right?: string }; // optional line under the bars
  unlocked: boolean; // false shows a padlock badge, true shows a star badge
  avatarLocked?: boolean; // greys out the avatar until the user is in
  live?: boolean; // true makes screen readers announce changes to the name and rank
};

export default function PlayerCard({
  name,
  fallbackName,
  rank,
  bars,
  barsLabel,
  caption,
  unlocked,
  avatarLocked = false,
  live = false,
}: PlayerCardProps) {
  return (
    <section className="card" aria-label="Your player card">
      <div className="card-player" aria-live={live ? "polite" : undefined}>
        <div className={`card-avatar${avatarLocked ? " is-locked" : ""}`} aria-hidden="true">
          {name ? name[0].toUpperCase() : "?"}
        </div>
        <div className="card-details">
          <div className="card-name">{name || fallbackName}</div>
          <div className="card-rank">{rank}</div>
        </div>
      </div>

      <div
        className="xp"
        role={barsLabel ? "img" : undefined}
        aria-label={barsLabel}
        aria-hidden={barsLabel ? undefined : true}
      >
        {bars.map((full, index) => (
          <div className="xp-track" key={index}>
            <div className={`xp-fill${full ? " is-full" : ""}`} />
          </div>
        ))}
      </div>

      {caption && (
        <div className="xp-text" aria-live="polite">
          <span>{caption.left}</span>
          <span className="muted">{caption.right}</span>
        </div>
      )}

      <svg className="badge" width="58" height="64" viewBox="0 0 58 64" aria-hidden="true">
        <path d="M29 3l26 15v28L29 61 3 46V18z" fill={unlocked ? "#8CF5C4" : "#DCE1F5"} stroke="#101A3D" strokeWidth="3" strokeLinejoin="round" />
        {unlocked ? (
          <path d="M29 17l4.5 9.5 10.5 1.3-7.7 7.2 2 10.4L29 40.3l-9.3 5.1 2-10.4-7.7-7.2 10.5-1.3z" fill="#101A3D" />
        ) : (
          <g fill="none" stroke="#101A3D" strokeWidth="3" strokeLinecap="round">
            <rect x="19" y="30" width="20" height="15" rx="3" />
            <path d="M23 30v-5a6 6 0 0 1 12 0v5" />
          </g>
        )}
      </svg>
    </section>
  );
}
