export default function GameControls({ history, currentMove, onJumpTo }) {
  const moves = history.map((squares, move) => {
    const description = move > 0 ? 'Go to move ' + move : 'Go to game start';
    return (
      <li key={move}>
        <button className="square1" onClick={() => onJumpTo(move)}>
          {description}
        </button>
      </li>
    );
  });

  return <ol>{moves}</ol>;
}