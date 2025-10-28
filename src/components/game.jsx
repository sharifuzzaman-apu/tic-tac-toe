import React from "react";
import Board from "./board";
import "../App.css";
import Square from "./square";

function calculateWinner(squares) {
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

class Game extends React.Component {
  state = {
    history: [{ Squares: Array(9).fill(null) }],
    stepNumber: 0,
    xIsNext: true,
  };
  handleClick = (i) => {
    const history = this.state.history.slice(0, this.state.stepNumber + 1);
    const current = history[history.length - 1];
    const Squares = current.Squares.slice();

    if (calculateWinner(Squares) || Squares[i]) {
      return;
    }
    Squares[i] = this.state.xIsNext ? "X" : "O";
    this.setState({
      history: history.concat([{ Squares }]),
      stepNumber: history.length,
      xIsNext: !this.state.xIsNext,
    });
  };
  jumpTo = (step) => {
    this.setState({
      stepNumber: step,
      xIsNext: step % 2 === 0,
    });
  };

  resetGame = () => {
    this.setState({
      history: [{ Squares: Array(9).fill(null) }],
      stepNumber: 0,
      xIsNext: true,
    });
  };

  render() {
    const history = this.state.history;
    const current = history[this.state.stepNumber];
    const winner = calculateWinner(current.Squares);
    const moves = history.map((step, move) => {
      const desc = move ? "Go to move #" + move : "Go to game start";
      return (
        <li key={move}>
          <button onClick={() => this.jumpTo(move)}>{desc}</button>
        </li>
      );
    });

    let status = "";
    if (winner) {
      status = "Winner: " + winner;
    } else {
      status = "Next player: " + (this.state.xIsNext ? "X" : "O");
    }

    const winnerModal = winner ? (
      <div className="modal-overlay" role="dialog" aria-modal="true">
        <div className="modal">
          <h2 className="modal-title">Winner: {winner}</h2>
          <p className="modal-sub">Good game — congratulations!</p>
          <div className="modal-actions">
            <button className="modal-btn" onClick={this.resetGame}>
              Play again
            </button>
          </div>
        </div>
      </div>
    ) : null;

    return (
      <div className="game">
        <div className="game-board">
          <Board
            squares={current.Squares}
            onClick={(i) => this.handleClick(i)}
          />
        </div>
        <div className="game-info">
          <div className={winner ? "status winner" : "status"}>{status}</div>
          <ol>{moves}</ol>
        </div>

        {winnerModal}
      </div>
    );
  }
}
export default Game;
