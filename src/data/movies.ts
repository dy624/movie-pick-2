// Movie 타입 가져오기
// import type { Movie } from "../types";

// export const movies: Movie[] = [
//   {
//     id: 1,
//     name: "영화제목",
//     image: "a",
//     genre: "Action",
//     agerating: "All",
//     showstatus: "NowShowing",
//     castmember: [
//       { id: 1, name: "김칸트", age: 30, role: "주인공", image: "이미지" },
//       { id: 2, name: "나칸트", age: 20, role: "주인공", image: "이미지" },
//       { id: 3, name: "박칸트", age: 50, role: "주인공", image: "이미지" },
//       { id: 4, name: "이칸트", age: 40, role: "주인공", image: "이미지" },
//     ],
//     runtime: "01:30",
//     synopsis: "a",
//   },
//   {
//     id: 2,
//     name: "영화제목",
//     image: "b",
//     genre: "Action",
//     agerating: "15",
//     showstatus: "ComingSoon",
//     castmember: [],
//     runtime: "02:00",
//     synopsis: "b",
//   },
//   {
//     id: 3,
//     name: "영화제목",
//     image: "c",
//     genre: "Action",
//     agerating: "18",
//     showstatus: "Ended",
//     castmember: [],
//     runtime: "01:45",
//     synopsis: "c",
//   },
//    {
//     id: 4,
//     name: "영화제목",
//     image: "c",
//     genre: "Action",
//     agerating: "18",
//     showstatus: "Ended",
//     castmember: [],
//     runtime: "01:45",
//     synopsis: "c",
//   },
// ];

// 여기까지는 직접 작성한것
// 아래는 영화랑 이것저것 작성하기가 귀찮은 마음에 Ai를 좀 이용했습니다.
import type { Movie } from "../types";

export const movies: Movie[] = [
  {
    id: 1,
    releaseYear: 2026,
    name: "서울: 최후의 작전",
    director: "감독 김태준",
    image: "/images/seoul.png",
    genre: "Action",
    agerating: "15",
    showstatus: "NowShowing",
    castmember: [
      { id: 1, name: "김칸트", age: 35, role: "특수요원", image: "kim.jpg" },
      { id: 2, name: "나칸트", age: 28, role: "해커", image: "na.jpg" },
      {
        id: 3,
        name: "박칸트",
        age: 45,
        role: "조직의 보스",
        image: "park.jpg",
      },
      { id: 4, name: "이칸트", age: 32, role: "형사", image: "lee.jpg" },
    ],
    runtime: 95,
    synopsis:
      "서울을 위협하는 범죄 조직을 막기 위해 특수요원들이 마지막 작전에 나선다.",
  },
  {
    id: 2,
    name: "트루먼 쇼",
    image: "/images/truman.png",
    releaseYear: 1998,
    director: "피터 위어",
    genre: "Drama",
    agerating: "12",
    showstatus: "Ended",
    runtime: 102,
    castmember: [
      {
        id: 1,
        name: "짐 캐리",
        age: 36,
        role: "트루먼 버뱅크",
        image: "jimcarrey.jpg",
      },
      {
        id: 2,
        name: "에드 해리스",
        age: 47,
        role: "크리스토프",
        image: "edharris.jpg",
      },
      {
        id: 3,
        name: "로라 리니",
        age: 34,
        role: "메릴 버뱅크",
        image: "lauralinney.jpg",
      },
      {
        id: 4,
        name: "노아 에머리히",
        age: 33,
        role: "말론",
        image: "noahemmerich.jpg",
      },
    ],
    synopsis:
      "평범한 일상을 살아가던 트루먼은 주변에서 일어나는 이상한 사건들을 통해 자신의 삶 전체가 거대한 TV 쇼라는 사실을 깨닫고 진정한 자유를 찾아 나선다.",
  },
  {
    id: 3,
    releaseYear: 2014,
    name: "인터스텔라",
    director: "크리스토퍼 놀란",
    image: "/images/interstellar.png",
    genre: "SF",
    agerating: "12",
    showstatus: "Ended",
    castmember: [
      {
        id: 1,
        name: "매튜 맥커너히",
        age: 45,
        role: "쿠퍼",
        image: "cooper.jpg",
      },
      {
        id: 2,
        name: "앤 해서웨이",
        age: 32,
        role: "아멜리아 브랜드",
        image: "brand.jpg",
      },
      {
        id: 3,
        name: "제시카 차스테인",
        age: 37,
        role: "머피",
        image: "murphy.jpg",
      },
      {
        id: 4,
        name: "마이클 케인",
        age: 81,
        role: "브랜드 교수",
        image: "professor.jpg",
      },
    ],
    runtime: 169,
    synopsis:
      "인류의 생존을 위해 새로운 행성을 찾아 우주로 떠나는 탐험가들의 이야기.",
  },
  {
    id: 4,
    releaseYear: 2008,
    name: "다크 나이트",
    director: "크리스토퍼 놀란",
    image: "/images/dark.png",
    genre: "Action",
    agerating: "15",
    showstatus: "Ended",
    castmember: [
      {
        id: 1,
        name: "크리스찬 베일",
        age: 34,
        role: "배트맨",
        image: "batman.jpg",
      },
      { id: 2, name: "히스 레저", age: 28, role: "조커", image: "joker.jpg" },
      {
        id: 3,
        name: "아론 에크하트",
        age: 40,
        role: "하비 덴트",
        image: "harvey.jpg",
      },
      {
        id: 4,
        name: "게리 올드만",
        age: 50,
        role: "고든",
        image: "gordon.jpg",
      },
    ],
    runtime: 152,
    synopsis:
      "고담시를 혼란에 빠뜨리는 조커에 맞서 배트맨이 도시를 지키기 위해 싸우는 이야기.",
  },
];
