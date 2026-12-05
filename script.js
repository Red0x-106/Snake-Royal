const playButton = document.getElementById("play-btn");
const nicknameInput = document.getElementById("nickname");
const leaderboardList = document.getElementById("leaderboard-list");

if (playButton && nicknameInput) {

    playButton.addEventListener("click", startGame);

    nicknameInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            startGame();
        }

    });

    const savedNickname =
        localStorage.getItem("snakeRoyalNickname");

    if (savedNickname) {
        nicknameInput.value = savedNickname;
    }

    updateLeaderboard();
}


function startGame() {

    const nickname = nicknameInput.value.trim();

    if (nickname === "") {

        alert("Please enter a nickname.");

        nicknameInput.focus();

        return;
    }

    localStorage.setItem(
        "snakeRoyalNickname",
        nickname
    );

    window.location.href = "game.html";
}


function updateLeaderboard() {

    if (!leaderboardList) {
        return;
    }

    const nickname =
        localStorage.getItem("snakeRoyalNickname") || "Player";

    const highScore =
        Number(
            localStorage.getItem("snakeRoyalHighScore")
        ) || 0;

    leaderboardList.innerHTML = "";

    const player = document.createElement("li");

    player.innerHTML =
        "<span>" + nickname + "</span>" +
        "<span>" + highScore + "</span>";

    leaderboardList.appendChild(player);

    for (let i = 0; i < 4; i++) {

        const item = document.createElement("li");

        item.innerHTML =
            "<span>---</span>" +
            "<span>0</span>";

        leaderboardList.appendChild(item);
    }
}

const canvas = document.getElementById("game-canvas");

if (canvas) {

    const ctx = canvas.getContext("2d");

    const scoreText =
        document.getElementById("score");

    const playerNameText =
        document.getElementById("player-name");

    const gameOverScreen =
        document.getElementById("game-over");

    const finalScoreText =
        document.getElementById("final-score");

    const restartButton =
        document.getElementById("restart-btn");

    const lobbyButton =
        document.getElementById("lobby-btn");

    const gameLobbyButton =
        document.getElementById("game-lobby-btn");


    const nickname =
        localStorage.getItem("snakeRoyalNickname") || "Player";

    playerNameText.textContent = nickname;


    const gridSize = 25;

    let tileSize;

    let snake;

    let food;

    let direction;

    let nextDirection;

    let score;

    let gameRunning;

    let gameSpeed;

    let gameTimer;

    function resizeCanvas() {

        const board = canvas.parentElement;

        const size =
            Math.min(
                board.clientWidth,
                board.clientHeight
            );

        canvas.width = size;
        canvas.height = size;

        tileSize =
            canvas.width / gridSize;

        drawGame();
    }


    window.addEventListener(
        "resize",
        resizeCanvas
    );

    function startSnakeGame() {

        clearInterval(gameTimer);

        snake = [
            { x: 12, y: 12 },
            { x: 11, y: 12 },
            { x: 10, y: 12 }
        ];

        direction = {
            x: 1,
            y: 0
        };

        nextDirection = {
            x: 1,
            y: 0
        };

        score = 0;

        gameSpeed = 130;

        scoreText.textContent = score;

        gameOverScreen.style.display = "none";

        createFood();

        gameRunning = true;

        gameTimer =
            setInterval(
                gameLoop,
                gameSpeed
            );

        drawGame();
    }


    function gameLoop() {

        if (!gameRunning) {
            return;
        }

        direction = nextDirection;

        const head = {
            x: snake[0].x + direction.x,
            y: snake[0].y + direction.y
        };

        if (head.x < 0) {
            head.x = gridSize - 1;
        }

        if (head.x >= gridSize) {
            head.x = 0;
        }

        if (head.y < 0) {
            head.y = gridSize - 1;
        }

        if (head.y >= gridSize) {
            head.y = 0;
        }

        if (hitsSnake(head)) {

            endGame();

            return;
        }


        snake.unshift(head);

        if (
            head.x === food.x &&
            head.y === food.y
        ) {

            score++;

            scoreText.textContent = score;

            createFood();

            increaseSpeed();

        } else {

            snake.pop();

        }


        drawGame();
    }
    function hitsSnake(head) {

        for (let i = 0; i < snake.length; i++) {

            if (
                head.x === snake[i].x &&
                head.y === snake[i].y
            ) {
                return true;
            }

        }

        return false;
    }

    function createFood() {

        let newFood;

        do {

            newFood = {
                x: Math.floor(
                    Math.random() * gridSize
                ),

                y: Math.floor(
                    Math.random() * gridSize
                )
            };

        } while (isSnakePosition(newFood));

        food = newFood;
    }

    function isSnakePosition(position) {

        for (let i = 0; i < snake.length; i++) {

            if (
                snake[i].x === position.x &&
                snake[i].y === position.y
            ) {
                return true;
            }

        }

        return false;
    }

    function increaseSpeed() {

        if (gameSpeed > 60) {
            gameSpeed -= 5;
        }

        clearInterval(gameTimer);

        gameTimer =
            setInterval(
                gameLoop,
                gameSpeed
            );
    }

    function drawGame() {

        if (!tileSize || !food) {
            return;
        }

        ctx.fillStyle = "#182018";

        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        );
        drawGrid();
        drawFood();
        drawSnake();
    }


    function drawGrid() {

        ctx.strokeStyle = "#243024";

        ctx.lineWidth = 1;

        for (
            let i = 0;
            i <= gridSize;
            i++
        ) {

            const position =
                i * tileSize;


            ctx.beginPath();

            ctx.moveTo(
                position,
                0
            );

            ctx.lineTo(
                position,
                canvas.height
            );

            ctx.stroke();


            ctx.beginPath();

            ctx.moveTo(
                0,
                position
            );

            ctx.lineTo(
                canvas.width,
                position
            );

            ctx.stroke();
        }
    }

    function drawFood() {

        const centerX =
            food.x * tileSize +
            tileSize / 2;

        const centerY =
            food.y * tileSize +
            tileSize / 2;

        const radius =
            tileSize * 0.3;


        ctx.fillStyle = "#d8d8d8";

        ctx.beginPath();

        ctx.arc(
            centerX,
            centerY,
            radius,
            0,
            Math.PI * 2
        );

        ctx.fill();
    }

    function drawSnake() {

        for (
            let i = 0;
            i < snake.length;
            i++
        ) {

            const part = snake[i];

            const x =
                part.x * tileSize;

            const y =
                part.y * tileSize;


            if (i === 0) {

                ctx.fillStyle = "#4caf50";

            } else {

                ctx.fillStyle = "#3b873e";

            }


            ctx.fillRect(
                x + 1,
                y + 1,
                tileSize - 2,
                tileSize - 2
            );
        }
    }

    function changeDirection(x, y) {

        if (
            direction.x === -x &&
            direction.y === -y
        ) {
            return;
        }

        nextDirection = {
            x: x,
            y: y
        };
    }

    document.addEventListener(
        "keydown",
        function (event) {

            const key =
                event.key.toLowerCase();


            if (
                event.key === "ArrowUp" ||
                key === "w"
            ) {

                changeDirection(0, -1);

            }


            if (
                event.key === "ArrowDown" ||
                key === "s"
            ) {

                changeDirection(0, 1);

            }


            if (
                event.key === "ArrowLeft" ||
                key === "a"
            ) {

                changeDirection(-1, 0);

            }


            if (
                event.key === "ArrowRight" ||
                key === "d"
            ) {

                changeDirection(1, 0);

            }

        }
    );

    restartButton.addEventListener(
        "click",
        function () {

            startSnakeGame();

        }
    );

    lobbyButton.addEventListener(
        "click",
        function () {

            window.location.href =
                "index.html";

        }
    );


    gameLobbyButton.addEventListener(
        "click",
        function () {

            window.location.href =
                "index.html";

        }
    );

    function endGame() {

        gameRunning = false;

        clearInterval(gameTimer);

        finalScoreText.textContent = score;

        saveHighScore();

        gameOverScreen.style.display =
            "block";
    }


    function saveHighScore() {

        const oldHighScore =
            Number(
                localStorage.getItem(
                    "snakeRoyalHighScore"
                )
            ) || 0;


        if (score > oldHighScore) {

            localStorage.setItem(
                "snakeRoyalHighScore",
                score
            );

        }
    }

    resizeCanvas();

    startSnakeGame();
}