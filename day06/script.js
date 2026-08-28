// 1. 영화 정보를 JavaScript 객체로 만듭니다.
const movie = {
  id: 101,
  title: "Inception",
  voteAverage: 8.4,
  isAdult: false
};

// 완성한 영화 객체를 Console에 출력합니다.
console.log(movie);


// 2. JavaScript 객체를 JSON 문자열로 변환합니다.
// stringify는 객체를 문자열로 포장하는 기능입니다.
const movieJson = JSON.stringify(movie);

// JSON 문자열을 Console에 출력합니다.
console.log(movieJson);

// movieJson의 자료형을 확인합니다.
// 결과는 string입니다.
console.log(typeof movieJson);


// 3. JSON 문자열을 다시 JavaScript 객체로 변환합니다.
// parse는 포장된 JSON 문자열을 다시 여는 기능입니다.
const parsedMovie = JSON.parse(movieJson);

// 다시 변환한 객체를 Console에 출력합니다.
console.log(parsedMovie);

// parsedMovie의 자료형을 확인합니다.
// 결과는 object입니다.
console.log(typeof parsedMovie);