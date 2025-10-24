import GameBoard from '../GameBoard';
import { useState } from 'react';

export default function GameBoardExample() {
  const [board, setBoard] = useState<("X" | "O" | null)[]>([
    "X", "O", "X",
    null, "O", null,
    null, null, null
  ]);

  const handleCellClick = (index: number) => {
    console.log(`Cell ${index} clicked`);
    if (board[index] === null) {
      const newBoard = [...board];
      newBoard[index] = "X";
      setBoard(newBoard);
    }
  };

  return (
    <div className="p-8 flex items-center justify-center min-h-screen bg-background">
      <GameBoard 
        board={board} 
        onCellClick={handleCellClick}
        winningLine={null}
        isGameOver={false}
      />
    </div>
  );
}
