import { useState } from "react";
import { Button } from "@/components/ui/button";
import GameBoard from "@/components/GameBoard";
import GameStatus from "@/components/GameStatus";
import { RotateCcw } from "lucide-react";

type Player = "X" | "O" | null;

const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export default function Home() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X");
  const [winner, setWinner] = useState<Player>(null);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);
  const [isDraw, setIsDraw] = useState(false);

  const checkWinner = (currentBoard: Player[]): { winner: Player; line: number[] | null } => {
    for (const combination of WINNING_COMBINATIONS) {
      const [a, b, c] = combination;
      if (
        currentBoard[a] &&
        currentBoard[a] === currentBoard[b] &&
        currentBoard[a] === currentBoard[c]
      ) {
        return { winner: currentBoard[a], line: combination };
      }
    }
    return { winner: null, line: null };
  };

  const handleCellClick = (index: number) => {
    if (board[index] || winner || isDraw) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const { winner: newWinner, line } = checkWinner(newBoard);
    
    if (newWinner) {
      setWinner(newWinner);
      setWinningLine(line);
    } else if (newBoard.every(cell => cell !== null)) {
      setIsDraw(true);
    } else {
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
    setWinner(null);
    setWinningLine(null);
    setIsDraw(false);
  };

  const isGameOver = winner !== null || isDraw;

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold" data-testid="title-game">Tic-Tac-Toe</h1>
          <p className="text-muted-foreground text-sm">Classic game for two players</p>
        </div>

        <GameStatus 
          currentPlayer={currentPlayer} 
          winner={winner} 
          isDraw={isDraw} 
        />

        <GameBoard 
          board={board}
          onCellClick={handleCellClick}
          winningLine={winningLine}
          isGameOver={isGameOver}
        />

        <div className="flex justify-center">
          <Button 
            onClick={resetGame}
            variant="outline"
            className="px-6"
            data-testid="button-reset"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            New Game
          </Button>
        </div>
      </div>
    </div>
  );
}
