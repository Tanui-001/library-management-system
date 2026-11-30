export default function SkeletonCard() {
  return (
    <div className="book-card book-card--skeleton" aria-hidden="true">
      <div className="book-card__cover skeleton" />
      <div className="book-card__body">
        <div className="skeleton skeleton--line skeleton--lg" />
        <div className="skeleton skeleton--line skeleton--sm" />
        <div className="skeleton skeleton--line skeleton--sm" />
      </div>
    </div>
  );
}