// id가 recommend-button인 추천 버튼을 찾습니다.
const recommendBtn =
  document.querySelector("#recommend-button");

// 추천 결과가 표시될 <p> 요소를 찾습니다.
const recommendResult =
  document.querySelector("#recommend-result");

// JavaScript 연결 상태를 Console에서 확인합니다.
console.log("script.js 연결 성공");

// 추천 버튼에서 click 사건이 발생하는지 기다립니다.
recommendBtn.addEventListener("click", (event) => {
  // 클릭과 관련된 Event 정보를 Console에 출력합니다.
  console.log(event);

  // 비어 있던 <p> 요소에 추천 결과를 넣습니다.
  recommendResult.textContent =
    "오늘의 추천 영화는 인셉션입니다.";
});
// HTML에서 영화 찜 버튼을 찾습니다.
const favoriteButton =
  document.querySelector("#favorite-button");

// 찜 버튼을 클릭하면 실행합니다.
favoriteButton.addEventListener("click", () => {
  // active 클래스가 없으면 추가하고,
  // 이미 있으면 다시 제거합니다.
  favoriteButton.classList.toggle("active");

  // active 클래스가 있는지 확인합니다.
  if (favoriteButton.classList.contains("active")) {
    // active가 있으면 찜한 상태입니다.
    favoriteButton.textContent = "❤ 찜 완료";
  } else {
    // active가 없으면 찜하지 않은 상태입니다.
    favoriteButton.textContent = "🤍 찜";
  }
});
// 검색 Form을 찾습니다.
const searchForm =
  document.querySelector("#search-form");

// 영화 제목 입력창을 찾습니다.
const searchInput =
  document.querySelector("#search-input");

// 영화가 추가될 목록을 찾습니다.
const movieList =
  document.querySelector("#movie-list");

// 검색 버튼을 누르거나 Enter를 누르면 실행합니다.
searchForm.addEventListener("submit", (event) => {
  // Form의 기본 행동인 새로고침을 막습니다.
  event.preventDefault();

  // 입력값을 가져오고 앞뒤 공백을 제거합니다.
  const movieTitle = searchInput.value.trim();

  // 입력값이 비어 있다면 여기에서 함수를 끝냅니다.
  if (movieTitle === "") {
    return;
  }

  // 새로운 <li> 요소를 만듭니다.
  const movieItem =
    document.createElement("li");

  // 새로 만든 <li>에 영화 제목을 넣습니다.
  movieItem.textContent = movieTitle;

  // 완성된 <li>를 영화 목록 안에 추가합니다.
  movieList.append(movieItem);

  // 영화 추가가 끝나면 입력창을 비웁니다.
  searchInput.value = "";
});
// 영화 객체 3개를 movies 배열에 저장합니다.
const movies = [
  {
    id: 1,
    title: "Inception",
    voteAverage: 8.4
  },
  {
    id: 2,
    title: "Interstellar",
    voteAverage: 8.7
  },
  {
    id: 3,
    title: "The Dark Knight",
    voteAverage: 9.0
  }
];

// 1. find()로 id가 2인 영화 하나를 찾습니다.
const foundMovie =
  movies.find((movie) => movie.id === 2);

// 찾은 영화의 제목을 출력합니다.
console.log(foundMovie.title);

// 2. filter()로 평점이 8.5 이상인 영화만 고릅니다.
const highRatedMovies =
  movies.filter(
    (movie) => movie.voteAverage >= 8.5
  );

// 선택된 영화들을 Console에 출력합니다.
console.log(highRatedMovies);

// 3. map()으로 영화 제목만 담은 새 배열을 만듭니다.
const highRatedMovieTitles =
  highRatedMovies.map((movie) => movie.title);

// 제목 배열을 Console에 출력합니다.
console.log(highRatedMovieTitles);