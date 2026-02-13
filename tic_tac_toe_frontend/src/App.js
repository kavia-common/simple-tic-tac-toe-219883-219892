import React, { useMemo, useState } from "react";
import Board from "./components/Board";
import StatusBar from "./components/StatusBar";
import "./App.css";

const EMPTY_BOARD = Array(9).fill(null);

function calculateWinner(squares) {
  // Rows, columns, diagonals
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

  for (const [a, b, c] of lines) {
    const value = squares[a];
    if (value && value === squares[b] && value === squares[c]) {
      return value; // "X" or "O"
    }
  }

  return null;
}

// PUBLIC_INTERFACE
function App() {
  /** Root component for the frontend-only Tic Tac Toe game. */
  const [squares, setSquares] = useState(EMPTY_BOARD);
  const [xIsNext, setXIsNext] = useState(true);

  const winner = useMemo(() => calculateWinner(squares), [squares]);
  const isBoardFull = useMemo(() => squares.every((s) => s !== null), [squares]);
  const isDraw = !winner && isBoardFull;
  const isGameOver = Boolean(winner) || isDraw;

  const currentPlayer = xIsNext ? "X" : "O";

  const handleSquareClick = (index) => {
    // Ignore clicks after game ends
    if (isGameOver) return;

    // Only allow moves on empty squares
    if (squares[index] !== null) return;

    setSquares((prev) => {
      const next = [...prev];
      next[index] = currentPlayer;
      return next;
    });
    setXIsNext((prev) => !prev);
  };

  const handleRestart = () => {
    setSquares(EMPTY_BOARD);
    setXIsNext(true);
  };

  return (
    <div className="App">
      <main className="appShell">
        <section className="gameCard" aria-label="Tic Tac Toe game">
          <header className="gameHeader">
            <div className="gameTitleWrap">
              <h1 className="gameTitle">Tic Tac Toe</h1>
              <p className="gameSubtitle">Retro board. Modern polish.</p>
            </div>

            <div className="turnIndicator" role="status" aria-live="polite">
              {!isGameOver ? (
                <>
                  <span className="turnLabel">Turn</span>
                  <span className={`turnChip turnChip--${currentPlayer}`}>
                    {currentPlayer}
                  </span>
                </>
              ) : (
                <>
                  <span className="turnLabel">Game</span>
                  <span className="turnChip turnChip--done">Over</span>
                </>
              )}
            </div>
          </header>

          <Board squares={squares} onSquareClick={handleSquareClick} />

          <footer className="gameFooter">
            <StatusBar
              winner={winner}
              isDraw={isDraw}
              currentPlayer={currentPlayer}
              isGameOver={isGameOver}
              onRestart={handleRestart}
            />
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;
