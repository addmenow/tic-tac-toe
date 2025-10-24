import { Button } from "@/components/ui/button";

type Player = "X" | "O" | null;

interface GameBoardProps {
  board: Player[];
  onCellClick: (index: number) => void;
  winningLine: number[] | null;
  isGameOver: boolean;
}

export default function GameBoard({ board, onCellClick, winningLine, isGameOver }: GameBoardProps) {
  return (
    <div className="grid grid-cols-3 gap-3 w-full max-w-sm mx-auto" data-testid="game-board">
      {board.map((cell, index) => {
        const isWinningCell = winningLine?.includes(index);
        const isEmpty = cell === null;
        
        return (
          <Button
            key={index}
            variant="outline"
            size="icon"
            onClick={() => onCellClick(index)}
            disabled={!isEmpty || isGameOver}
            data-testid={`cell-${index}`}
            className={`
              aspect-square h-24 w-24 text-5xl font-bold font-mono border-2
              ${isEmpty && !isGameOver ? 'hover-elevate active-elevate-2 cursor-pointer' : 'cursor-default no-default-hover-elevate no-default-active-elevate'}
              ${isWinningCell ? 'bg-primary/10 border-primary' : ''}
              ${cell === 'X' ? 'text-destructive' : ''}
              ${cell === 'O' ? 'text-primary' : ''}
            `}
          >
            {cell}
          </Button>
        );
      })}
    </div>
  );
}
