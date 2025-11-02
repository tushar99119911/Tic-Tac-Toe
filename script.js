// script.js
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("reset");
const winSequenceText = document.getElementById("win-sequence");

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const winConditions = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

const winningSequences = {
  "0,1,2": "Top Row",
  "3,4,5": "Middle Row",
  "6,7,8": "Bottom Row",
  "0,3,6": "Left Column",
  "1,4,7": "Middle Column",
  "2,5,8": "Right Column",
  "0,4,8": "Diagonal Left to Right",
  "2,4,6": "Diagonal Right to Left"
};

function highlightWinningCells(cells) {
  cells.forEach(index => {
    document.querySelector(`[data-index="${index}"]`).classList.add("win");
  });
}

function checkWinner() {
  for (let condition of winConditions) {
    const [a, b, c] = condition;
    if (board[a] && board[a] === board[b] && board[b] === board[c]) {
      const sequence = winningSequences[condition.toString()];
      statusText.textContent = `Player ${board[a]} wins!`;
      winSequenceText.textContent = `Winning sequence: ${sequence}`;
      winSequenceText.classList.add("show");
      highlightWinningCells([a, b, c]);
      gameActive = false;
      return;
    }
  }

  if (!board.includes("")) {
    statusText.textContent = "It's a draw!";
    winSequenceText.textContent = "Game ended in a draw!";
    winSequenceText.classList.add("show");
    gameActive = false;
  }
}

function handleClick(e) {
  const index = e.target.dataset.index;
  if (board[index] === "" && gameActive) {
    board[index] = currentPlayer;
    e.target.textContent = currentPlayer;
    e.target.classList.add(currentPlayer.toLowerCase());
    checkWinner();
    if (gameActive) {
      currentPlayer = currentPlayer === "X" ? "O" : "X";
      statusText.textContent = `Player ${currentPlayer}'s turn`;
    }
  }
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = `Player ${currentPlayer}'s turn`;
  winSequenceText.textContent = "";
  winSequenceText.classList.remove("show");
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("win", "x", "o");
  });
}

cells.forEach(cell => cell.addEventListener("click", handleClick));
resetBtn.addEventListener("click", resetGame);