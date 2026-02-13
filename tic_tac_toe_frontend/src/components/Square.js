import React from "react";
import "./Square.css";

// PUBLIC_INTERFACE
function Square({ value, onClick, index, disabled }) {
  /** A single clickable square in the Tic Tac Toe board. */
  const ariaLabel =
    value === null
      ? `Empty square ${index + 1}`
      : `Square ${index + 1} contains ${value}`;

  return (
    <button
      type="button"
      className={`square ${value ? `square--${value}` : ""}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {value ?? ""}
    </button>
  );
}

export default Square;
