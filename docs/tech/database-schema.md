# 데이터베이스 스키마 초안

## 목표

이 스키마는 첫 출시 카테고리인

- 맛집
- 카페
- 숙소
- 관광지 스팟

을 빠르게 지원하면서도,
이후 다른 장소 카테고리와 범용 점수 플랫폼 확장까지 고려한 구조입니다.

## 설계 원칙

- 핵심 평가는 공통 테이블로 관리한다
- 장소 전용 정보는 별도 상세 테이블로 분리한다
- 점수 기준은 템플릿 방식으로 관리한다
- 첫 출시에서는 복잡한 정규화보다 확장 가능한 단순성을 우선한다

## 테이블 구성

### profiles

사용자 프로필

- id uuid pk
- email text unique
- nickname text
- avatar_url text null
- created_at timestamptz

### entities

평가 대상의 공통 테이블

- id uuid pk
- entity_type text
- category text
- name text
- slug text unique
- short_description text null
- created_by uuid fk -> profiles.id
- created_at timestamptz
- updated_at timestamptz

설명:

- `entity_type`은 초기에 `place`만 사용
- `category`는 `restaurant`, `cafe`, `stay`, `tour_spot` 등

### place_details

장소 전용 상세 정보

- entity_id uuid pk fk -> entities.id
- address text
- road_address text null
- latitude numeric(10,7) null
- longitude numeric(10,7) null
- region_primary text
- region_secondary text null
- region_locality text null
- phone text null
- website_url text null
- opening_hours jsonb null
- tags text[] default '{}'

### ratings

사용자의 개별 평가

- id uuid pk
- entity_id uuid fk -> entities.id
- user_id uuid fk -> profiles.id
- overall_score smallint
- summary text
- pros text null
- cons text null
- visited_at date null
- created_at timestamptz
- updated_at timestamptz

제약:

- `overall_score`는 1~10
- 한 사용자는 한 장소에 대해 여러 평가를 남길 수 있게 열어둘 수 있음
- 첫 MVP에서는 최신 평가 1개만 보여줘도 됨

### score_templates

점수 기준 묶음

- id uuid pk
- target_type text
- category text null
- template_level text
- name text
- is_active boolean default true
- created_at timestamptz

설명:

- `template_level`은 `universal`, `type`, `category`
- `target_type = place`
- `category`가 null이면 공통 템플릿

### score_template_items

템플릿 안의 개별 평가 항목

- id uuid pk
- template_id uuid fk -> score_templates.id
- key text
- label text
- description text null
- score_min smallint default 1
- score_max smallint default 10
- sort_order int
- is_required boolean default false

예:

- `accessibility`
- `revisit_intent`
- `cleanliness`
- `view_quality`

### rating_dimension_scores

평가 항목별 점수

- id uuid pk
- rating_id uuid fk -> ratings.id
- template_item_id uuid fk -> score_template_items.id
- score smallint

### entity_images

장소 대표 이미지

- id uuid pk
- entity_id uuid fk -> entities.id
- image_url text
- is_primary boolean default false
- created_at timestamptz

## 추천 enum 값

### entities.category

- `restaurant`
- `cafe`
- `stay`
- `tour_spot`
- `workspace`
- `mountain`
- `beach`
- `paragliding_site`

### score_templates.template_level

- `universal`
- `type`
- `category`

## 첫 출시 기준 템플릿 예시

### universal

- overall_score는 `ratings`에 별도 저장

### type: place

- 접근성
- 전반적 만족도
- 재방문 의사
- 추천 의사

### category: restaurant

- 맛/음식 품질
- 가격 만족도
- 서비스 응대
- 청결도

### category: cafe

- 음료/디저트 품질
- 분위기
- 가격 만족도
- 머무르기 편함

### category: stay

- 청결도
- 편안함
- 위치 만족도
- 가격 만족도

### category: tour_spot

- 볼거리 만족도
- 경관/포토 스팟 매력
- 혼잡도
- 재방문 가치

## 조회 예시

### 홈 인기 장소

- `entities`
- `place_details`
- `ratings` 집계 평균

### 장소 상세

- 장소 기본 정보
- 평균 총점
- 항목별 평균 점수
- 최신 리뷰

### 검색

- 이름
- 카테고리
- 지역

## 다음 단계

1. 이 스키마를 기준으로 Supabase SQL 초안 작성
2. 프론트엔드에서 사용할 mock data 구조 통일
3. 첫 홈/상세/평가 화면 구현
