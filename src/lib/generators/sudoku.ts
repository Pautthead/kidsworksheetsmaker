export interface SudokuConfig {
  size: 4 | 6;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface SudokuWorksheet {
  puzzle: number[][];
  solution: number[][];
  size: number;
}

function isValid(board: number[][], row: number, col: number, num: number, size: number): boolean {
  const boxSize = size === 4 ? 2 : size === 6 ? 2 : 3;
  const boxRow = Math.floor(row / boxSize) * boxSize;
  const boxCol = Math.floor(col / boxSize) * boxSize;

  for (let i = 0; i < size; i++) {
    if (board[row][i] === num || board[i][col] === num) return false;
  }

  for (let r = boxRow; r < boxRow + boxSize; r++) {
    for (let c = boxCol; c < boxCol + boxSize; c++) {
      if (board[r][c] === num) return false;
    }
  }

  return true;
}

function solveSudoku(board: number[][], size: number): boolean {
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      if (board[row][col] === 0) {
        const nums = shuffleArray([...Array(size).keys()].map((i) => i + 1));
        for (const num of nums) {
          if (isValid(board, row, col, num, size)) {
            board[row][col] = num;
            if (solveSudoku(board, size)) return true;
            board[row][col] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
}

function generateFullSolution(size: number): number[][] {
  const board = Array(size)
    .fill(null)
    .map(() => Array(size).fill(0));
  solveSudoku(board, size);
  return board;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function countSolutions(board: number[][], size: number, limit = 2): number {
  let count = 0;

  function solve(row: number, col: number): void {
    if (count >= limit) return;
    if (row === size) {
      count++;
      return;
    }
    if (col === size) {
      solve(row + 1, 0);
      return;
    }
    if (board[row][col] !== 0) {
      solve(row, col + 1);
      return;
    }

    const nums = shuffleArray([...Array(size).keys()].map((i) => i + 1));
    for (const num of nums) {
      if (isValid(board, row, col, num, size)) {
        board[row][col] = num;
        solve(row, col + 1);
        board[row][col] = 0;
        if (count >= limit) return;
      }
    }
  }

  solve(0, 0);
  return count;
}

function removeNumbers(solution: number[][], difficulty: string, size: number): number[][] {
  const puzzle = solution.map((row) => [...row]);
  const cells = shuffleArray(
    [...Array(size).keys()].flatMap((r) => [...Array(size).keys()].map((c) => [r, c] as [number, number]))
  );

  let targetRemovals = 0;
  if (size === 4) {
    targetRemovals = difficulty === 'easy' ? 4 : difficulty === 'medium' ? 6 : 8;
  } else {
    targetRemovals = difficulty === 'easy' ? 10 : difficulty === 'medium' ? 14 : 18;
  }

  let removed = 0;
  for (const [r, c] of cells) {
    if (removed >= targetRemovals) break;
    const backup = puzzle[r][c];
    puzzle[r][c] = 0;
    const testPuzzle = puzzle.map((row) => [...row]);
    if (countSolutions(testPuzzle, size) === 1) {
      removed++;
    } else {
      puzzle[r][c] = backup;
    }
  }

  return puzzle;
}

export function generateSudoku(config: SudokuConfig): SudokuWorksheet {
  const { size, difficulty } = config;
  const solution = generateFullSolution(size);
  const puzzle = removeNumbers(solution, difficulty, size);
  return { puzzle, solution, size };
}