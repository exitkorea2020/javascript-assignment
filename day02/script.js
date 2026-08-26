// 영화 한 편의 정보를 movie라는 객체에 저장
const movie = {
  id: 1,
  title: "인셉션",
  voteAverage: 8.4,
  voteCount: 35000,
  releaseDate: "2010-07-15",
  isFavorite: false
};

// movie 객체에 들어 있는 영화 제목 출력
console.log(movie.title);

// movie 객체에 들어 있는 영화 평점 출력
console.log(movie.voteAverage);

// movie 객체에 들어 있는 찜 여부 출력
console.log(movie.isFavorite);
// 영화 평점이 8점 이상인지 검사
if (movie.voteAverage >= 8) {
  console.log("추천 영화");
} else {
  console.log("일반 영화");
}
// 평점과 평가 수가 모두 기준을 통과하는지 검사
if (
  movie.voteAverage >= 8 &&
  movie.voteCount >= 30000
) {
  console.log("인기 추천 영화");
} else {
  console.log("일반 영화");
}
// 찜 상태에 따라 버튼에 표시할 글자를 선택
const favoriteButtonText =
  movie.isFavorite ? "찜 해제" : "찜하기";

// 선택된 버튼 글자를 Console에 출력
console.log(favoriteButtonText);
// 영화 객체 3개를 movies 배열에 저장
const movies = [
  // 배열의 0번 자리에 들어가는 첫 번째 영화
  {
    id: 1,
    title: "인셉션",
    voteAverage: 8.4,
    releaseDate: "2010-07-15"
  },

  // 배열의 1번 자리에 들어가는 두 번째 영화
  {
    id: 2,
    title: "인터스텔라",
    voteAverage: 8.7,
    releaseDate: "2014-11-05"
  },

  // 배열의 2번 자리에 들어가는 세 번째 영화
  {
    id: 3,
    title: "테넷",
    voteAverage: 7.3,
    releaseDate: "2020-08-26"
  }
];
// 0번 자리에 있는 첫 번째 영화의 제목 출력
console.log(movies[0].title);

// 1번 자리에 있는 두 번째 영화의 평점 출력
console.log(movies[1].voteAverage);

// 2번 자리에 있는 세 번째 영화의 개봉일 출력
console.log(movies[2].releaseDate);

// movies 배열에 들어 있는 전체 영화 개수 출력
console.log(movies.length);
// movies 배열의 첫 번째 영화 평점을 8.5로 변경
movies[0].voteAverage = 8.5;

// 변경된 평점을 Console에 출력
console.log(movies[0].voteAverage);
// 다크 나이트 객체를 movies 배열의 마지막에 추가
movies.push({
  id: 4,
  title: "다크 나이트",
  voteAverage: 9.0,
  releaseDate: "2008-07-16"
});

// 영화가 추가된 후 전체 영화 개수 출력
console.log(movies.length);