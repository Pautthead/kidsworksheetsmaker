export interface MathConfig {
  operations: ('addition' | 'subtraction' | 'multiplication' | 'division')[];
  min: number;
  max: number;
  problemCount: number;
}

export interface MathProblem {
  a: number;
  b: number;
  op: '+' | '-' | '×' | '÷';
  answer: number;
}

export interface MathWorksheet {
  problems: MathProblem[];
  answers: number[];
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateAddition(min: number, max: number): MathProblem {
  const a = randomInt(min, max);
  const b = randomInt(min, max);
  return { a, b, op: '+', answer: a + b };
}

function generateSubtraction(min: number, max: number): MathProblem {
  const a = randomInt(min, max);
  const b = randomInt(min, a);
  return { a, b, op: '-', answer: a - b };
}

function generateMultiplication(min: number, max: number): MathProblem {
  const a = randomInt(min, Math.min(max, 12));
  const b = randomInt(min, Math.min(max, 12));
  return { a, b, op: '×', answer: a * b };
}

function generateDivision(min: number, max: number): MathProblem {
  const b = randomInt(Math.max(1, min), Math.min(max, 12));
  const answer = randomInt(min, Math.min(max, 12));
  const a = b * answer;
  return { a, b, op: '÷', answer };
}

const generators: Record<string, (min: number, max: number) => MathProblem> = {
  addition: generateAddition,
  subtraction: generateSubtraction,
  multiplication: generateMultiplication,
  division: generateDivision,
};

export function generateMathWorksheet(config: MathConfig): MathWorksheet {
  const problems: MathProblem[] = [];
  const ops = config.operations.length > 0 ? config.operations : ['addition', 'subtraction'];

  for (let i = 0; i < config.problemCount; i++) {
    const op = pickRandom(ops);
    const generator = generators[op];
    problems.push(generator(config.min, config.max));
  }

  return {
    problems,
    answers: problems.map((p) => p.answer),
  };
}

export function formatProblem(p: MathProblem): string {
  return `${p.a} ${p.op} ${p.b} = `;
}