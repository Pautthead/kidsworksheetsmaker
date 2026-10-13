export interface WordSearchConfig {
  words: string[];
  gridSize: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface WordSearchWorksheet {
  grid: string[][];
  solution: { word: string; start: [number, number]; end: [number, number]; direction: string }[];
  words: string[];
}

type Direction = [number, number];

const DIRECTIONS: Direction[] = [
  [0, 1],
  [1, 0],
  [1, 1],
  [1, -1],
  [0, -1],
  [-1, 0],
  [-1, -1],
  [-1, 1],
];

const DIRECTION_NAMES = [
  'right',
  'down',
  'down-right',
  'up-right',
  'left',
  'up',
  'up-left',
  'down-left',
];

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function canPlaceWord(
  grid: string[][],
  word: string,
  row: number,
  col: number,
  dir: Direction
): boolean {
  const [dr, dc] = dir;
  const len = word.length;
  const endRow = row + dr * (len - 1);
  const endCol = col + dc * (len - 1);

  if (endRow < 0 || endRow >= grid.length || endCol < 0 || endCol >= grid[0].length) {
    return false;
  }

  for (let i = 0; i < len; i++) {
    const r = row + dr * i;
    const c = col + dc * i;
    const cell = grid[r][c];
    if (cell !== '' && cell !== word[i]) {
      return false;
    }
  }
  return true;
}

function placeWord(
  grid: string[][],
  word: string,
  row: number,
  col: number,
  dir: Direction
): void {
  const [dr, dc] = dir;
  for (let i = 0; i < word.length; i++) {
    grid[row + dr * i][col + dc * i] = word[i];
  }
}

function fillEmpty(grid: string[][]): void {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c] === '') {
        grid[r][c] = letters[Math.floor(Math.random() * letters.length)];
      }
    }
  }
}

export function generateWordSearch(config: WordSearchConfig): WordSearchWorksheet {
  const { words, gridSize } = config;
  const upperWords = words.map((w) => w.toUpperCase().replace(/[^A-Z]/g, '')).filter((w) => w.length > 0);

  const maxWordLen = Math.max(...upperWords.map((w) => w.length));
  const size = Math.max(gridSize, maxWordLen + 2);

  let grid: string[][] = Array(size)
    .fill(null)
    .map(() => Array(size).fill(''));
  const solution: WordSearchWorksheet['solution'] = [];

  const shuffledWords = shuffleArray(upperWords);

  for (const word of shuffledWords) {
    let placed = false;
    const attempts = 100;

    for (let attempt = 0; attempt < attempts && !placed; attempt++) {
      const row = Math.floor(Math.random() * size);
      const col = Math.floor(Math.random() * size);
      const dirs = shuffleArray(DIRECTIONS);

      for (const dir of dirs) {
        if (canPlaceWord(grid, word, row, col, dir)) {
          placeWord(grid, word, row, col, dir);
          const [dr, dc] = dir;
          const endRow = row + dr * (word.length - 1);
          const endCol = col + dc * (word.length - 1);
          solution.push({
            word,
            start: [row, col],
            end: [endRow, endCol],
            direction: DIRECTION_NAMES[DIRECTIONS.indexOf(dir)],
          });
          placed = true;
          break;
        }
      }
    }
  }

  fillEmpty(grid);

  return { grid, solution, words: upperWords };
}