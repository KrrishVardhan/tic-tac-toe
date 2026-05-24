import { useState } from 'react';

type SquareValue = 'X' | 'O' | null;

type SquareProps = {
  value: SquareValue;
  onSquareClick: () => void;
};

type BoardProps = {
  squares: SquareValue[];
  onPlay: (nextSquares: SquareValue[]) => void;
};

function Square({ value, onSquareClick }: SquareProps) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

function Board({ squares, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    const xIsNext = squares.filter(Boolean).length % 2 === 0;
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  const filledSquares = squares.filter(Boolean).length;
  const xIsNext = filledSquares % 2 === 0;
  const status = winner
    ? 'Winner: ' + winner
    : filledSquares === 9
      ? 'Draw'
      : 'Next player: ' + (xIsNext ? 'X' : 'O');

  return (
    <div>
      <div className="status">{status}</div>
      {[0, 1, 2].map((row) => (
        <div className="board-row" key={row}>
          {[0, 1, 2].map((column) => {
            const index = row * 3 + column;
            return (
              <Square
                key={index}
                value={squares[index]}
                onSquareClick={() => handleClick(index)}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default function Game() {
  const [squares, setSquares] = useState<SquareValue[]>(Array(9).fill(null));

  function handlePlay(nextSquares: SquareValue[]) {
    setSquares(nextSquares);
  }

  return (
    <div className="app-shell">
      <main className="game-card">
        <p className="eyebrow">Tic-Tac-Toe</p>
        <Board squares={squares} onPlay={handlePlay} />
      </main>
    </div>
  );
}

function calculateWinner(squares: SquareValue[]) {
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
  }
  return null;
}
