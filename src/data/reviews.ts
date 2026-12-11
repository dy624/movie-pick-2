import type { Review } from "../types";

export const reviews: Review[] = [
  {
    id: 1,
    movieid: 1,
    reviews: "볼만 했음",
    recommendation: "보통",
    rating: 3,
  },
  {
    id: 2,
    movieid: 1,
    reviews: "액션 장면이 인상적이었음",
    recommendation: "추천",
    rating: 4,
  },
  {
    id: 3,
    movieid: 1,
    reviews: "스토리 전개와 몰입감이 좋았음",
    recommendation: "추천",
    rating: 5,
  },
  // 어벤져스: 시크릿 워즈
  {
    id: 4,
    movieid: 2,
    reviews: "개봉이 기대됨",
    recommendation: "기대",
    rating: null,
  },
  // 인터스텔라
  {
    id: 5,
    movieid: 3,
    reviews: "우주를 표현한 영상미와 음악이 인상적이었음",
    recommendation: "추천",
    rating: 5,
  },
  // 다크 나이트
  {
    id: 6,
    movieid: 4,
    reviews: "조커의 연기와 스토리가 인상적이었음",
    recommendation: "추천",
    rating: 5,
  },
];

// id = 1 빼고는 ai에게 내용을 부탁드림
