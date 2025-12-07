const menus = ["햄버거", "중식", "한식", "일식", "양식", "고기"];

const startButton = document.getElementById("startButton");
const resultDiv = document.getElementById("result");

startButton.addEventListener("click", function() {
    const randomIndex = Math.floor(Math.random() * menus.length);
    const selectedMenu = menus[randomIndex];
    resultDiv.textContent = selectedMenu;
});
