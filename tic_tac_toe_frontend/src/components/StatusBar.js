import React from "react";
import "./StatusBar.css";

// PUBLIC_INTERFACE
function StatusBar({ winner, isDraw, currentPlayer, isGameOver, onRestart }) {
  /** Displays game status messaging and a restart button when the game ends. */

  let message = `Next player: ${currentPlayer}`;
  let tone = "info";

  if (winner) {
    message = `Winner: ${winner}`;
    tone = winner === "X" ? "primary" : "success";
  } else if (isDraw) {
    message = "Draw: nobody wins";
    tone = "muted";
  }

  return (
    <div className="statusBar" aria-label="Game status">
      <div className={`statusMessage statusMessage--${tone}`} role="status" aria-live="polite">
        {message}
      </div>

      {isGameOver ? (
        <button type="button" className="restartBtn" onClick={onRestart}>
          Restart
        </button>
      ) : null}
    </div>
  );
}

export default StatusBar;
