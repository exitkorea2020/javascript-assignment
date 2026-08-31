// 영화 한 편의 정보를 객체로 저장합니다.
const movie = {
  id: 550,
  title: "Fight Club",
  vote_average: 8.4,
  vote_count: 0,
  detail: {
    runtime: 139,
  },
};

// 영화 장르들을 배열로 저장합니다.
const genres = ["Drama", "Thriller", "Crime"];
// movie 객체에서 제목과 평점을 꺼냅니다.
const { title, vote_average } = movie;

// 꺼낸 정보를 Console에 출력합니다.
console.log("제목:", title);
console.log("평점:", vote_average);
// title을 movieTitle이라는 새로운 이름으로 꺼냅니다.
const { title: movieTitle } = movie;

// 새로운 변수에 저장된 영화 제목을 출력합니다.
console.log(movieTitle);
// genres 배열에서 첫 번째와 두 번째 장르를 꺼냅니다.
const [firstGenre, secondGenre] = genres;

// 꺼낸 장르를 각각 출력합니다.
console.log(firstGenre);
console.log(secondGenre);
// 감독 정보가 있는지 안전하게 확인합니다.
const director = movie.detail?.director;

// 확인한 결과를 출력합니다.
console.log(director);
// 감독 정보가 없으면 기본 안내 문장을 사용합니다.
const directorName =
  director ?? "감독 정보 없음";

// 최종 감독 정보를 출력합니다.
console.log(directorName);
// movie 객체에서 투표 수를 꺼냅니다.
const { vote_count } = movie;

// ||와 ??의 결과를 각각 확인합니다.
console.log(vote_count || 100);
console.log(vote_count ?? 100);