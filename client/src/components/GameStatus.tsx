type Player = "X" | "O" | null;

interface GameStatusProps {
  currentPlayer: Player;
  winner: Player;
  isDraw: boolean;
}

export default function GameStatus({ currentPlayer, winner, isDraw }: GameStatusProps) {
  const getStatusMessage = () => {
    if (winner) {
      return (
        <span data-testid="status-winner">
          Player <span className={winner === 'X' ? 'text-destructive font-bold' : 'text-primary font-bold'}>{winner}</span> Wins!
        </span>
      );
    }
    if (isDraw) {
      return <span data-testid="status-draw">It's a Draw!</span>;
    }
    return (
      <span data-testid="status-turn">
        Player <span className={currentPlayer === 'X' ? 'text-destructive font-bold' : 'text-primary font-bold'}>{currentPlayer}</span>'s Turn
      </span>
    );
  };

  return (
    <div className="text-center min-h-[2.5rem] flex items-center justify-center">
      <h2 className="text-2xl font-semibold" data-testid="game-status">
        {getStatusMessage()}
      </h2>
    </div>
  );
}
