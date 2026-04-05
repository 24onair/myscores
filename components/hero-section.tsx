export function HeroSection() {
  return (
    <section className="hero">
      <p className="eyebrow">MyScores MVP</p>
      <h1>장소 평가를 먼저 완성하고, 그다음 모든 것의 점수로 넓혀갑니다</h1>
      <p>
        첫 구현은 맛집, 카페, 숙소, 관광지 스팟에 집중합니다. 점수 구조는 공통
        점수와 카테고리별 기준을 함께 써서, 이후 산과 해수욕장, 활공장까지 같은
        방식으로 확장할 수 있게 설계합니다.
      </p>

      <div className="hero-meta">
        <div className="hero-stat">
          <strong>4</strong>
          <span>첫 구현 카테고리</span>
        </div>
        <div className="hero-stat">
          <strong>3층</strong>
          <span>점수 기준 구조</span>
        </div>
        <div className="hero-stat">
          <strong>1-10</strong>
          <span>기본 총점 체계</span>
        </div>
      </div>
    </section>
  );
}
