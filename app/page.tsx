import { BottomNav } from "@/components/bottom-nav";
import { CategoryChips } from "@/components/category-chips";
import { HeroSection } from "@/components/hero-section";
import { PlaceCard } from "@/components/place-card";
import { ScoreLegend } from "@/components/score-legend";
import { featuredPlaces, trendingPlaces } from "@/data/mock-places";

export default function HomePage() {
  return (
    <main className="page-shell">
      <HeroSection />

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">MVP Categories</p>
          <h2>첫 구현은 4개 카테고리부터 시작합니다</h2>
        </div>
        <CategoryChips />
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Trending</p>
          <h2>지금 점수가 모이고 있는 장소</h2>
        </div>
        <div className="card-grid">
          {trendingPlaces.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      </section>

      <section className="section-block spotlight-block">
        <div className="section-heading">
          <p className="eyebrow">How Scores Work</p>
          <h2>총점은 단순하게, 하부 기준은 유연하게</h2>
        </div>
        <ScoreLegend />
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Featured</p>
          <h2>여행 동선으로 묶어 보는 추천 장소</h2>
        </div>
        <div className="feature-stack">
          {featuredPlaces.map((place) => (
            <PlaceCard key={place.id} place={place} compact />
          ))}
        </div>
      </section>

      <BottomNav />
    </main>
  );
}
