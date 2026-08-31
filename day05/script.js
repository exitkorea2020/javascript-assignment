// 영화 데이터 배열 준비
const movies = [
  { id: 1, title: "인셉션", rating: 8.8 },
  { id: 2, title: "인터스텔라", rating: 8.6 },
  { id: 3, title: "다크 나이트", rating: 9.0 },
  { id: 4, title: "테넷", rating: 7.5 }
];

// 02 & 03. find() 및 filter() 활용 예시
const interstellar = movies.find((movie) => movie.title === "인터스텔라");
console.log("find 결과 (인터스텔라):", interstellar);

const highRatedMovies = movies.filter((movie) => movie.rating >= 8.0);
console.log("filter 결과 (8점 이상):", highRatedMovies);

// 04. map()으로 영화 제목만 가져오기
const movieTitles = movies.map((movie) => movie.title);
console.log("map 결과 (영화 제목 배열):", movieTitles); 
// 결과: ["인셉션", "인터스텔라", "다크 나이트", "테넷"]

// 05. 검색어 가공하기 (Form submit 이벤트)
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const searchResult = document.querySelector("#search-result");

searchForm.addEventListener("submit", (event) => {
  // 1. Form의 기본 제출 동작 막기
  event.preventDefault();

  // 2. Input의 값 가져온 뒤 trim()과 toLowerCase() 체이닝 적용
  const rawValue = searchInput.value;
  const processedValue = rawValue.trim().toLowerCase();

  // 3. 가공한 결과를 #search-result에 표시
  searchResult.textContent = `검색어: ${processedValue}`;
});
// 영화 데이터 실습 결과 화면 출력 코드 추가
const movieDataResults = document.querySelector("#movie-data-results");

// 예시: map()으로 가져온 영화 제목 리스트 화면 출력
movieDataResults.innerHTML = `
  <p><strong>찾은 영화:</strong> ${interstellar.title} (평점: ${interstellar.rating})</p>
  <p><strong>8점 이상 영화:</strong> ${highRatedMovies.map(m => m.title).join(", ")}</p>
  <p><strong>전체 영화 목록:</strong> ${movieTitles.join(", ")}</p>
`;