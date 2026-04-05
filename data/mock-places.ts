export type MockPlace = {
  id: string;
  name: string;
  categoryLabel: string;
  region: string;
  score: number;
  reviewCount: number;
  highlight: string;
  description: string;
  dimensions: Array<{
    label: string;
    score: number;
  }>;
};

export const trendingPlaces: MockPlace[] = [
  {
    id: "1",
    name: "파도끝 스테이",
    categoryLabel: "숙소",
    region: "강릉",
    score: 9.1,
    reviewCount: 128,
    highlight: "오션뷰",
    description: "바다 바로 앞에 있어 여행 첫인상을 강하게 만들어 주는 숙소.",
    dimensions: [
      { label: "청결도", score: 9.4 },
      { label: "편안함", score: 9.0 },
      { label: "위치", score: 9.2 },
    ],
  },
  {
    id: "2",
    name: "목요일 책방 카페",
    categoryLabel: "카페",
    region: "성수",
    score: 8.7,
    reviewCount: 94,
    highlight: "머무르기 좋음",
    description: "조용한 좌석 구성과 부드러운 조명 덕분에 오래 머물기 좋은 카페.",
    dimensions: [
      { label: "분위기", score: 9.2 },
      { label: "음료", score: 8.5 },
      { label: "편안함", score: 8.8 },
    ],
  },
  {
    id: "3",
    name: "은하수 전망대",
    categoryLabel: "관광지 스팟",
    region: "제주",
    score: 8.9,
    reviewCount: 77,
    highlight: "포토 스팟",
    description: "노을과 야경이 모두 살아 있어 짧게 들러도 만족감이 큰 전망 포인트.",
    dimensions: [
      { label: "볼거리", score: 9.3 },
      { label: "경관", score: 9.5 },
      { label: "혼잡도", score: 7.1 },
    ],
  },
  {
    id: "4",
    name: "소금불 식당",
    categoryLabel: "맛집",
    region: "부산",
    score: 8.8,
    reviewCount: 156,
    highlight: "로컬 인기",
    description: "강한 메뉴 개성과 빠른 회전으로 여행객과 현지인 모두가 찾는 식당.",
    dimensions: [
      { label: "맛", score: 9.1 },
      { label: "가격", score: 8.3 },
      { label: "청결", score: 8.7 },
    ],
  },
];

export const featuredPlaces: MockPlace[] = [
  {
    id: "5",
    name: "파란문 게스트하우스",
    categoryLabel: "숙소",
    region: "여수",
    score: 8.6,
    reviewCount: 53,
    highlight: "도보 여행 적합",
    description: "관광지와 식당 동선이 좋아 첫 여행 MVP 테스트에 맞는 숙소 예시.",
    dimensions: [
      { label: "위치", score: 9.0 },
      { label: "청결도", score: 8.4 },
    ],
  },
  {
    id: "6",
    name: "낮달 브런치",
    categoryLabel: "맛집",
    region: "여수",
    score: 8.5,
    reviewCount: 71,
    highlight: "아침 동선 추천",
    description: "숙소 주변 동선과 묶어 추천하기 좋은 브런치 장소.",
    dimensions: [
      { label: "맛", score: 8.8 },
      { label: "서비스", score: 8.4 },
    ],
  },
  {
    id: "7",
    name: "돌빛 해안 산책로",
    categoryLabel: "관광지 스팟",
    region: "여수",
    score: 9.0,
    reviewCount: 49,
    highlight: "노을 명소",
    description: "관광지, 카페, 숙소를 한 동선에서 이어 보는 여행형 추천 예시.",
    dimensions: [
      { label: "경관", score: 9.4 },
      { label: "재방문", score: 8.9 },
    ],
  },
];
