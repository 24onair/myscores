import type { MockPlace } from "@/data/mock-places";

type PlaceCardProps = {
  place: MockPlace;
  compact?: boolean;
};

export function PlaceCard({ place, compact = false }: PlaceCardProps) {
  return (
    <article className={`place-card${compact ? " compact" : ""}`}>
      <div className="place-card-top">
        <div>
          <h3>{place.name}</h3>
          <span className="place-badge">{place.categoryLabel}</span>
        </div>
        <div className="score-pill">
          <strong>{place.score.toFixed(1)}</strong>
          <span>{place.reviewCount} reviews</span>
        </div>
      </div>

      <p>{place.description}</p>

      <div className="place-meta">
        <span className="meta-tag">{place.region}</span>
        <span className="meta-tag">{place.highlight}</span>
      </div>

      <div className="dimension-row" style={{ marginTop: 14 }}>
        {place.dimensions.map((dimension) => (
          <span key={dimension.label} className="dimension-chip">
            {dimension.label} {dimension.score.toFixed(1)}
          </span>
        ))}
      </div>
    </article>
  );
}
