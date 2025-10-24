import GameStatus from '../GameStatus';

export default function GameStatusExample() {
  return (
    <div className="p-8 flex items-center justify-center min-h-screen bg-background">
      <div className="space-y-8">
        <GameStatus currentPlayer="X" winner={null} isDraw={false} />
        <GameStatus currentPlayer="O" winner={null} isDraw={false} />
        <GameStatus currentPlayer="X" winner="X" isDraw={false} />
        <GameStatus currentPlayer="O" winner="O" isDraw={false} />
        <GameStatus currentPlayer="X" winner={null} isDraw={true} />
      </div>
    </div>
  );
}
