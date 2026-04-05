const categories = ["맛집", "카페", "숙소", "관광지 스팟", "작업 공간", "산"];

export function CategoryChips() {
  return (
    <div className="chip-row">
      {categories.map((category) => (
        <span key={category} className="chip">
          {category}
        </span>
      ))}
    </div>
  );
}
