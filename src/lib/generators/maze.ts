export interface MazeConfig {
  width: number;
  height: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface MazeWorksheet {
  grid: number[][];
  solution: [number, number][];
  width: number;
  height: number;
}

type Wall = 'top' | 'right' | 'bottom' | 'left';

const WALLS: Wall[] = ['top', 'right', 'bottom', 'left'];
const DIRS = {
  top: [-1, 0],
  right: [0, 1],
  bottom: [1, 0],
  left: [0, -1],
} as Record<Wall, [number, number]>;

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generateMazeGrid(width: number, height: number): number[][] {
  const grid = Array(height)
    .fill(null)
    .map(() => Array(width).fill(0));

  const visited = Array(height)
    .fill(null)
    .map(() => Array(width).fill(false));

  function carve(row: number, col: number): void {
    visited[row][col] = true;
    const walls = shuffleArray(WALLS);

    for (const wall of walls) {
      const [dr, dc] = DIRS[wall];
      const nr = row + dr * 2;
      const nc = col + dc * 2;

      if (nr >= 0 && nr < height && nc >= 0 && nc < width && !visited[nr][nc]) {
        const wr = row + dr;
        const wc = col + dc;
        grid[wr][wc] = 0;
        grid[nr][nc] = 0;
        carve(nr, nc);
      }
    }
  }

  grid[1][1] = 0;
  carve(1, 1);

  grid[0][1] = 0;
  grid[height - 1][width - 2] = 0;

  return grid;
}

function findPath(grid: number[][]): [number, number][] {
  const height = grid.length;
  const width = grid[0].length;
  const start: [number, number] = [0, 1];
  const end: [number, number] = [height - 1, width - 2];

  const queue: [number, number][] = [start];
  const visited = Array(height)
    .fill(null)
    .map(() => Array(width).fill(false));
  const parent = new Map<string, [number, number]>();

  visited[start[0]][start[1]] = true;

  while (queue.length > 0) {
    const [r, c] = queue.shift()!;

    if (r === end[0] && c === end[1]) break;

    for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < height && nc >= 0 && nc < width && !visited[nr][nc] && grid[nr][nc] === 0) {
        visited[nr][nc] = true;
        parent.set(`${nr},${nc}`, [r, c]);
        queue.push([nr, nc]);
      }
    }
  }

  const path: [number, number][] = [];
  let current: [number, number] | undefined = end;
  while (current) {
    path.unshift(current);
    current = parent.get(`${current[0]},${current[1]}`);
  }

  return path;
}

export function generateMaze(config: MazeConfig): MazeWorksheet {
  const { width, height } = config;
  const w = width % 2 === 1 ? width : width + 1;
  const h = height % 2 === 1 ? height : height + 1;

  const grid = generateMazeGrid(w, h);
  const solution = findPath(grid);

  return { grid, solution, width: w, height: h };
}