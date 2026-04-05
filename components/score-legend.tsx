export function ScoreLegend() {
  return (
    <div className="legend-grid">
      <div className="legend-panel">
        <h3>공통 점수</h3>
        <ul>
          <li>총점</li>
          <li>한 줄 평가</li>
          <li>장점</li>
          <li>아쉬운 점</li>
        </ul>
      </div>
      <div className="legend-panel">
        <h3>장소 전용 확장</h3>
        <ul>
          <li>장소 공통: 접근성, 전반적 만족도, 재방문 의사, 추천 의사</li>
          <li>카페: 분위기, 머무르기 편함</li>
          <li>숙소: 청결도, 편안함</li>
          <li>관광지: 볼거리 만족도, 포토 스팟 매력</li>
        </ul>
      </div>
    </div>
  );
}
