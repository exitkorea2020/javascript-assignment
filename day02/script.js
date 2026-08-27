// HTML에서 추천 버튼을 찾습니다.
const recommendBtn = document.querySelector("#recommend-button");

// 추천 결과를 보여줄 빈자리를 찾습니다.
const recommendResult = document.querySelector("#recommend-result");

// JavaScript가 연결됐는지 Console에서 확인합니다.
console.log("script.js 연결 완료");

// 추천 버튼에서 click 사건이 일어나는지 기다립니다.
recommendBtn.addEventListener("click", (event) => {
  // 클릭 사건의 정보를 Console에 출력합니다.
  console.log(event);

  // 빈 <p> 안에 추천 영화 문장을 넣습니다.
  recommendResult.textContent = "오늘의 추천 영화는 인셉션입니다.";
});
