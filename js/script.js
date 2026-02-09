(() => {
    const boardEl = document.getElementById("board");
    const messageEl = document.getElementById("message");
    const pvpBtn = document.getElementById("pvpBtn");
    const aiBtn = document.getElementById("aiBtn");
    const resetBtn = document.getElementById("resetBtn");

    let board, currentPlayer, vsAI;

    function initBoard() {
        boardEl.innerHTML = "";
        board = Array(9).fill(null);
        currentPlayer = "X";
        boardEl.classList.remove("disabled");

        for (let i = 0; i < 9; i++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.dataset.index = i;
            cell.addEventListener("click", handleCellClick, { once: true });
            boardEl.appendChild(cell);
        }

    setMessage(`Vez de ${currentPlayer}`);
        if (vsAI && currentPlayer === "O") aiMove();
    }

    function setMessage(msg) {
        messageEl.textContent = msg;
    }

    function handleCellClick(e) {
        const idx = +e.target.dataset.index;
        if (board[idx]) return;
        makeMove(idx, currentPlayer);
        if (checkGameOver()) return;
        switchPlayer();
        if (vsAI && currentPlayer === "O") {
            boardEl.classList.add("disabled");
            setTimeout(() => {
                aiMove();
                boardEl.classList.remove("disabled");
            }, 200);
        }
    }

    function makeMove(idx, player) {
        board[idx] = player;
        boardEl.children[idx].textContent = player;
    }

    function switchPlayer() {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        setMessage(`Vez de ${currentPlayer}`);
    }

    function checkGameOver() {
        const winner = getWinner(board);
        if (winner) {
            setMessage(`${winner} venceu!`);
            endGame();
            return true;
        }
        if (!board.includes(null)) {
            setMessage("Empate!");
            endGame();
            return true;
        }
        return false;
    }

    function endGame() {
        Array.from(boardEl.children).forEach((cell) =>
            cell.removeEventListener("click", handleCellClick)
        );
    }

    function aiMove() {
        const idx = bestMove();
        makeMove(idx, "O");
        if (!checkGameOver()) {
            switchPlayer();
        }
    }

    function bestMove() {
        let bestScore = -Infinity;
        let move;
        board.forEach((val, idx) => {
            if (!val) {
                board[idx] = "O";
                let score = minimax(board, 0, false);
                board[idx] = null;
                if (score > bestScore) {
                bestScore = score;
                move = idx;
                }
            }
        });
        return move;
    }

    const scores = { O: 1, X: -1, tie: 0 };

    function minimax(newBoard, depth, isMaximizing) {
        const result = getWinner(newBoard);
        if (result) return scores[result];
        if (!newBoard.includes(null)) return scores.tie;

        if (isMaximizing) {
            let bestScore = -Infinity;
            newBoard.forEach((val, idx) => {
                if (!val) {
                    newBoard[idx] = "O";
                    let score = minimax(newBoard, depth + 1, false);
                    newBoard[idx] = null;
                    bestScore = Math.max(score, bestScore);
                }
            });
          return bestScore;
        } else {
            let bestScore = Infinity;
            newBoard.forEach((val, idx) => {
            if (!val) {
                newBoard[idx] = "X";
                let score = minimax(newBoard, depth + 1, true);
                newBoard[idx] = null;
                bestScore = Math.min(score, bestScore);
            }
        });
            return bestScore;
        }
    }

    function getWinner(b) {
        const lines = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6],
        ];
        for (let [a, b, c] of lines) {
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return board[a];
            }
        }
        return null;
    }

    pvpBtn.onclick = () => {
        vsAI = false;
        initBoard();
    };

    aiBtn.onclick = () => {
        vsAI = true;
        initBoard();
    };

    resetBtn.onclick = initBoard;

    // inicia em modo IA por padrão
    vsAI = true;
    initBoard();
})();