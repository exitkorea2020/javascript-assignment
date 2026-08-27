// 영화 제목을 저장하는 변수
const title = "인터스텔라";
// 영화의 평균 평점을 저장하는 변수
const voteAverage = 8.7;
// 영화에 참여한 전체 평가 수를 저장하는 변수
const voteCount = 32000;
// 영화의 인기도 점수를 저장하는 변수
const popularity = 150.5;
// 영화 개봉일을 저장하는 변수
const releaseDate = "2014-11-05";
// 영화에서 사용된 원래 언어를 저장하는 변수
const originalLanguage = "en";
// title 변수에 저장된 영화 제목을 Console에 출력
console.log(title);
// voteAverage 변수에 저장된 평균 평점을 Console에 출력
console.log(voteAverage);
// voteCount 변수에 저장된 전체 평가 수를 Console에 출력
console.log(voteCount);
// popularity 변수에 저장된 인기도 점수를 Console에 출력
console.log(popularity);
// releaseDate 변수에 저장된 영화 개봉일을 Console에 출력
console.log(releaseDate);
// originalLanguage 변수에 저장된 영화 원어를 Console에 출력
console.log(originalLanguage);
// 새롭게 추가된 평가 수 100을 저장
const additionalVoteCount = 100;
// 기존 평가 수와 새로 추가된 평가 수를 더해 Console에 출력
console.log(voteCount + additionalVoteCount);
// 영화 장르를 저장하는 변수
const genre = "SF";

// 콘텐츠 종류를 저장하는 변수
const category = "영화";
// 장르와 카테고리를 빈칸 하나와 함께 연결하여 출력
console.log(genre + " " + category);
// 글자와 title 변수의 값을 + 연산자로 연결
console.log("영화 제목: " + title);
// "평점: "이라는 String과 voteAverage 변수의 값을 연결
console.log("평점: " + voteAverage);
// "개봉일: "이라는 String과 releaseDate 변수의 값을 연결
console.log("개봉일: " + releaseDate);
// Template Literal을 이용해 영화 제목 출력
console.log(`영화 제목: ${title}`);
// Template Literal을 이용해 영화 평점 출력
console.log(`평점: ${voteAverage}`);
// Template Literal을 이용해 영화 개봉일 출력
console.log(`개봉일: ${releaseDate}`);
// 여러 변수를 Template Literal에 넣어 하나의 영화 소개 문장 만들기
console.log(
  `${title}는 ${releaseDate}에 개봉한 영화이며, 현재 평점은 ${voteAverage}점이고 ${voteCount}명이 평가했습니다.`,
);

// 서비스 이름: 글자이므로 String
const serviceName = "AI Store";

// 상품 가격: 숫자이므로 Number
const productPrice = 39000;

// 로그인 여부: 참 또는 거짓이므로 Boolean
const isLoggedIn = true;

// 장바구니 개수: 나중에 변경하므로 let
let cartItemCount = 3;
// AI Store의 서비스 이름을 출력
console.log(serviceName);

// 상품 가격을 출력
console.log(productPrice);

// 로그인 여부를 출력
console.log(isLoggedIn);

// 현재 장바구니 개수를 출력
console.log(cartItemCount);