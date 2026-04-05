# MyScores

오프라인 장소 평가 서비스로 시작해, 장기적으로 세상의 모든 것에 점수를 부여할 수 있는 플랫폼으로 확장하는 프로젝트입니다.

## 프로젝트 목표

- 사람, 서비스, 공간, 정책, 콘텐츠 등 어떤 대상이든 점수를 매길 수 있다.
- 단순 숫자만이 아니라 점수의 근거와 관점을 남길 수 있다.
- 여러 사람의 평가를 모아 "공통 인식"과 "관점 차이"를 함께 보여준다.

## 이 폴더에서 우리가 할 일

- 서비스 기획 정리
- 핵심 기능 우선순위 정의
- 화면/데이터 구조 설계
- 이후 실제 개발 코드 작성

## 현재 문서

- `docs/product/vision.md`: 서비스 비전과 문제 정의
- `docs/product/mvp.md`: 가장 먼저 만들 MVP 범위
- `docs/product/mvp-category-recommendation.md`: 첫 출시 카테고리 추천안
- `docs/product/information-architecture.md`: 첫 화면 구조와 사용자 동선
- `docs/product/place-category-score-matrix.md`: 장소 카테고리별 초기 점수 기준표
- `docs/product/score-framework.md`: 공통/카테고리별 점수 기준 설계
- `docs/product/strategy.md`: 출시 전략과 확장 전략
- `docs/product/user-flows.md`: 사용자가 어떻게 쓰는지 흐름 정리
- `docs/tech/initial-architecture.md`: 기술적인 첫 구조 제안
- `docs/tech/database-schema.md`: 실제 구현용 DB 스키마 초안

## 현재 코드 구조

- `app/`: Next.js App Router 화면
- `components/`: 화면 구성 컴포넌트
- `data/`: 초기 목업 데이터
- `docs/`: 기획 및 설계 문서

## 다음 단계

1. 오프라인 장소 MVP의 상세 기준을 정한다.
2. 범용 확장을 고려한 데이터 구조를 확정한다.
3. 바로 화면 설계와 개발 환경 세팅으로 넘어간다.
