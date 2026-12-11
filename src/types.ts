// 타입 설정, 유니온
export type Genre =
  | "Action"
  | "Adventure"
  | "Fantasy"
  | "SF"
  | "Drama"
  | "Thriller"
  | "Horror"
  | "Comedy"
  | "Romance"
  | "Animation"
  | "Mystery"
  | "Crime";
export type AgeRating = "All" | "12" | "15" | "18";
export type ShowStatus = "NowShowing" | "ComingSoon" | "Ended";

export type CastMember = {
  id: number;
  name: string;
  age: number;
  role: string;
  image: string;
};

export type Movie = {
  id: number;
  releaseYear: number;
  name: string;
  director: string;
  image: string;
  genre: Genre;
  agerating: AgeRating;
  showstatus: ShowStatus;
  castmember: CastMember[];
  runtime: number | null;
  synopsis: string;
};

export type Review = {
  id: number;
  movieid: number;
  reviews: string;
  recommendation: "추천" | "보통" | "비추천" | "기대";
  rating: number | null;
};

export type LoadStatus = "loading" | "success" | "error";

export type ViewMode = "list" | "detail";

export type ReviewInput = {
  nickname: string;
  rating: number;
  reviews: string;
};
