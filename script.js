const nicknameInput = document.getElementById("nickname");
const playButton = document.getElementById("play-btn");

playButton.addEventListener("click", startGame);

function startGame() {
    const nickname = nicknameInput.value.trim();

    if (nickname === "") {
        alert("Please enter a nickname.");
        return;
    }

    localStorage.setItem("snakeRoyalNickname", nickname);

    console.log("Starting Snake Royal as:", nickname);

    alert("Welcome to Snake Royal, " + nickname + "!");
}
