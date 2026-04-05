# 초기 기술 구조 제안

## 방향

처음에는 빠르게 만들고 검증하기 쉬운 구조가 좋습니다.
다만 제품은 오프라인 장소로 시작하고, 데이터 구조는 범용 확장을 견딜 수 있게 설계합니다.

추천 방향:

- 프론트엔드: Next.js
- 백엔드: Next.js API Route 또는 Server Action
- 데이터베이스: Supabase Postgres
- 인증: Supabase Auth
- 배포: Vercel

## 왜 이 조합이 좋은가

- 혼자 또는 소규모 팀이 빠르게 만들기 좋다.
- 화면과 서버를 한 저장소에서 함께 관리하기 쉽다.
- 로그인, 데이터 저장, 배포를 비교적 빠르게 연결할 수 있다.

## 핵심 데이터 모델 초안

중요한 원칙은 "공통 엔티티 + 카테고리 확장 정보" 구조입니다.

### users

- id
- email
- nickname
- created_at

### entities

- id
- name
- description
- entity_type
- category
- created_by
- created_at

설명:

- `entity_type`: place, person, service, policy 같은 상위 분류
- `category`: cafe, restaurant, coworking 같은 세부 분류

### place_details

- entity_id
- address
- latitude
- longitude
- region_primary
- region_secondary

### ratings

- id
- entity_id
- user_id
- score
- summary
- pros
- cons
- created_at
- updated_at

### rating_dimensions

- id
- rating_id
- dimension_key
- score

예시:

- taste
- mood
- price
- revisit_intent

## 이후 확장 가능한 테이블

- entity_images
- entity_tags
- tags
- rating_reactions
- category_templates

## 왜 이렇게 설계하는가

- 출시 화면은 장소 전용으로 빠르게 만들 수 있다.
- 그러나 핵심 평가 엔진은 `entities`와 `ratings`로 공통화할 수 있다.
- 나중에 사람이나 서비스 평가가 추가되어도 핵심 테이블을 재사용할 수 있다.
- 장소만 필요한 주소/좌표 정보는 `place_details`로 분리해 두면 확장이 쉬워진다.

## 첫 개발 원칙

- 복잡한 구조보다 빨리 검증 가능한 구조를 우선한다.
- 화면 1개마다 필요한 데이터만 가져온다.
- 관리자 기능보다 사용자 핵심 경험을 먼저 만든다.
- 프론트 문구는 장소 중심이어도, 코드 네이밍은 범용 확장을 고려한다.

## 바로 다음 개발 단계

1. 장소 평가 서비스용 정보 구조 확정
2. 범용 확장을 고려한 DB 스키마 구체화
3. 화면 구조 설계
4. 프로젝트 초기화
5. 첫 화면 구현
