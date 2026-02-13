import React from "react";
import Square from "./Square";
import "./Board.css";

// PUBLIC_INTERFACE
function Board({ squares, onSquareClick }) {
  /** Renders the 3x3 Tic Tac Toe grid. */

  return (
    <div className="boardWrap" aria-label="Game board">
      <div className="board" role="grid" aria-label="Tic Tac Toe board">
        {squares.map((value, idx) => (
          <div key={idx} role="gridcell" className="boardCell">
            <Square
              value={value}
              index={idx}
              onClick={() => onSquareClick(idx)}
              disabled={false}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Board;
