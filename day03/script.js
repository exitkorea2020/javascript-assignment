// 영화 제목과 평점을 받아 소개 문장을 만드는 화살표 함수
const getMovieMessage = (title, voteAverage) => {
  return `${title}의 평점은 ${voteAverage}점입니다.`;
};

// 함수를 호출하고 반환된 문장을 message에 저장
const message = getMovieMessage("인셉션", 8.4);

// 반환된 문장을 Console에 출력
console.log(message);

// class가 title인 HTML 요소를 선택
const titleElement = document.querySelector(".title");

// 제목 내용을 변경
titleElement.textContent = "오늘의 추천 영화";

// class가 description인 HTML 요소를 선택
const descriptionElement = document.querySelector(".description");

// Bootstrap Class를 추가하여 파란색 굵은 글씨로 변경
descriptionElement.classList.add("text-primary", "fw-bold");

// id가 movie-list인 HTML 요소를 선택
const movieListElement = document.querySelector("#movie-list");

// 첫 번째 영화 상자로 사용할 div 생성
const firstMovieElement = document.createElement("div");

// 첫 번째 영화 상자에 소개 문장 입력
firstMovieElement.textContent = message;

// 첫 번째 영화 상자에 Bootstrap Class 추가
firstMovieElement.classList.add(
  "border",
  "rounded",
  "p-3",
  "mb-2"
);

// 첫 번째 영화 상자를 화면에 추가
movieListElement.append(firstMovieElement);

// 같은 함수를 다시 사용하여 두 번째 영화 문장 생성
const secondMessage = getMovieMessage("인터스텔라", 8.7);

// 두 번째 영화 상자로 사용할 div 생성
const secondMovieElement = document.createElement("div");

// 두 번째 영화 상자에 소개 문장 입력
secondMovieElement.textContent = secondMessage;

// 두 번째 영화 상자에도 Bootstrap Class 추가
secondMovieElement.classList.add(
  "border",
  "rounded",
  "p-3",
  "mb-2"
);

// 두 번째 영화 상자를 화면에 추가
movieListElement.append(secondMovieElement);

// remove() 동작 확인 후 최종 제출에서는 주석 처리
// secondMovieElement.remove();