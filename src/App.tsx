import { useState } from "react";

type SquareProps = {
  value: string | null;
  onSquareClick?: () => void;
};

type BoardProps = {
  xIsNext: boolean;
  squares: string[];
  onPlay: (nextSquares: (string | null)[]) => void;
};

// Logic menentukan pemenang
function calculateWinner(squares: (string | null)[]) {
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

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];

    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }

    const isBoardFull = squares.every((square) => square !== null);
    if (isBoardFull) return "Draw";
  }
  return false;
}

// Component utama
export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  
  const currentSquares = history[currentMove];
  const xIsNext = currentMove % 2 === 0;

  const winner = calculateWinner(currentSquares);
  const status = winner
    ? `Winner: ${winner}`
    : `Its ${xIsNext ? "X" : "O"}'s turn`;

  function jumpTo(nextMove: number) {
    setCurrentMove(nextMove);
  }

  function handlePlay(nextSquares: (string | null)[]) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  const moves = history.map((squares, move) => {
    let description = `${squares}`;
    if (move > 0) {
      description = "Go to move # " + move;
    } else {
      description = "Go to game start!";
    }

    return (
      <button className="btn" key={move} onClick={() => jumpTo(move)}>
        {description}
      </button>
    );
  });

  return (
    <>
      <div className="container">
        <div className="title">Tic Tac Toe - Yoapipp</div>
        <div className="game-container">
          <div className="game-board">
            <Board
              xIsNext={xIsNext}
              squares={currentSquares}
              onPlay={handlePlay}
            />
          </div>
          <div className="game-info">
            <div className="status">
              <h2 style={{ marginBottom: "10px" }}>{status}</h2>
              <button
                className="btn"
                onClick={() => {
                  alert("Are you sure restart the game?");
                  setHistory([Array(9).fill(null)]);
                  setCurrentMove(0);
                }}
              >
                Reset
              </button>
            </div>
            <div className="history">
              <h2>History</h2>
              {moves}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// Component
function Square({ value, onSquareClick }: SquareProps) {
  return (
    <div className="square" onClick={onSquareClick}>
      {value}
    </div>
  );
}

// component
function Board({ xIsNext, squares, onPlay }: BoardProps) {
  function handleClick(i: number) {
    const nextSquares = [...squares];

    // Agar tidak bisa di isi 2 kali
    if (nextSquares[i] || calculateWinner(squares)) return;

    nextSquares[i] = xIsNext ? "X" : "O";

    onPlay(nextSquares);
  }

  return (
    <>
      <div className="board">
        {squares.map((value, i) => (
          <Square key={i} value={value} onSquareClick={() => handleClick(i)} />
        ))}
      </div>
    </>
  );
}
