let gameState = {
  board: [],
  currentPlayer: 1,
  gameActive: true,
  gridSize: 3,
  winCondition: 3,
};

let scores = {
  player1: 0,
  player2: 0,
  draws: 0,
};

const gameBoard = document.getElementById("gameBoard");
const gameStatus = document.getElementById("gameStatus");
const currentPlayerDisplay = document.getElementById("currentPlayerDisplay");
const player1Score = document.getElementById("player1Score");
const player2Score = document.getElementById("player2Score");
const drawScore = document.getElementById("drawScore");
const gridSizeInput = document.getElementById("gridSize");
const winConditionInput = document.getElementById("winCondition");
const applySettingsBtn = document.getElementById("applySettings");
const newGameBtn = document.getElementById("newGame");
const resetScoresBtn = document.getElementById("resetScores");

function initGame() {
  loadScores();
  setupEventListeners();
  createGameBoard();
  updateDisplay();
}

function setupEventListeners() {
  applySettingsBtn.addEventListener("click", applySettings);
  newGameBtn.addEventListener("click", startNewGame);
  resetScoresBtn.addEventListener("click", resetScores);
}

function createGameBoard() {
  gameBoard.innerHTML = "";
  gameBoard.className = `game-board size-${gameState.gridSize}`;

  gameState.board = [];
  for (let i = 0; i < gameState.gridSize; i++) {
    gameState.board[i] = [];
    for (let j = 0; j < gameState.gridSize; j++) {
      gameState.board[i][j] = null;
    }
  }

  for (let row = 0; row < gameState.gridSize; row++) {
    for (let col = 0; col < gameState.gridSize; col++) {
      const cell = document.createElement("button");
      cell.className = "game-cell";
      cell.addEventListener("click", () => handleCellClick(row, col));
      gameBoard.appendChild(cell);
    }
  }
}

function handleCellClick(row, col) {
  if (!gameState.gameActive || gameState.board[row][col] !== null) {
    return;
  }

  gameState.board[row][col] = gameState.currentPlayer;
  updateCellDisplay(row, col);

  if (checkWin()) {
    handleGameEnd("win");
    return;
  }

  if (checkDraw()) {
    handleGameEnd("draw");
    return;
  }

  switchPlayer();
  updateDisplay();
}

function updateCellDisplay(row, col) {
  const cellIndex = row * gameState.gridSize + col;
  const cellElement = gameBoard.children[cellIndex];
  const symbol = gameState.currentPlayer === 1 ? "X" : "O";

  cellElement.textContent = symbol;
  cellElement.className = `game-cell player${gameState.currentPlayer}`;
  cellElement.disabled = true;
}

function switchPlayer() {
  gameState.currentPlayer = gameState.currentPlayer === 1 ? 2 : 1;
}

function checkWin() {
  const player = gameState.currentPlayer;
  const size = gameState.gridSize;
  const k = gameState.winCondition;

  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      if (gameState.board[row][col] === player) {
        if (
          checkDirection(row, col, 0, 1, k, player) ||
          checkDirection(row, col, 1, 0, k, player) ||
          checkDirection(row, col, 1, 1, k, player) ||
          checkDirection(row, col, 1, -1, k, player)
        ) {
          return true;
        }
      }
    }
  }
  return false;
}

function checkDirection(startRow, startCol, deltaRow, deltaCol, k, player) {
  for (let i = 0; i < k; i++) {
    const row = startRow + i * deltaRow;
    const col = startCol + i * deltaCol;

    if (
      row < 0 ||
      row >= gameState.gridSize ||
      col < 0 ||
      col >= gameState.gridSize
    ) {
      return false;
    }

    if (gameState.board[row][col] !== player) {
      return false;
    }
  }
  return true;
}

function checkDraw() {
  for (let row = 0; row < gameState.gridSize; row++) {
    for (let col = 0; col < gameState.gridSize; col++) {
      if (gameState.board[row][col] === null) {
        return false;
      }
    }
  }
  return true;
}

function handleGameEnd(result) {
  gameState.gameActive = false;

  if (result === "win") {
    const winner = gameState.currentPlayer;
    const symbol = winner === 1 ? "X" : "O";

    if (winner === 1) {
      scores.player1++;
    } else {
      scores.player2++;
    }

    gameStatus.textContent = `Player ${winner} (${symbol}) Wins!`;
    gameStatus.className = "game-status winner";
  } else {
    scores.draws++;
    gameStatus.textContent = "It's a Draw!";
    gameStatus.className = "game-status draw";
  }

  saveScores();
  updateScoreDisplay();
}

function startNewGame() {
  gameState.currentPlayer = 1;
  gameState.gameActive = true;
  createGameBoard();
  updateDisplay();
  gameStatus.textContent = "Game in progress...";
  gameStatus.className = "game-status";
}

function applySettings() {
  const newGridSize = parseInt(gridSizeInput.value);
  const newWinCondition = parseInt(winConditionInput.value);

  if (newWinCondition > newGridSize) {
    winConditionInput.value = newGridSize;
  }

  gameState.gridSize = newGridSize;
  gameState.winCondition = newWinCondition;
  startNewGame();
}

function resetScores() {
  scores.player1 = 0;
  scores.player2 = 0;
  scores.draws = 0;
  saveScores();
  updateScoreDisplay();
}

function updateDisplay() {
  const symbol = gameState.currentPlayer === 1 ? "X" : "O";
  currentPlayerDisplay.textContent = `Player ${gameState.currentPlayer} (${symbol})`;
  updateScoreDisplay();
}

function updateScoreDisplay() {
  player1Score.textContent = scores.player1;
  player2Score.textContent = scores.player2;
  drawScore.textContent = scores.draws;
}

function saveScores() {
  localStorage.setItem("ticTacToeScores", JSON.stringify(scores));
}

function loadScores() {
  const savedScores = localStorage.getItem("ticTacToeScores");
  if (savedScores) {
    scores = JSON.parse(savedScores);
  }
}

document.addEventListener("DOMContentLoaded", initGame);
