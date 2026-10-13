export const SITE = {
  name: 'Kids Worksheets Maker',
  domain: 'https://kidsworksheetsmaker.com',
  description:
    'Free printable worksheet generators for kids. Math, name tracing, word search, mazes and sudoku, in your browser, PDF instantly.',
} as const;

export type ToolPage = {
  slug: string;
  activity: string;
  title: string;
  h1: string;
  description: string;
  primaryKeyword: string;
};

export const TOOLS: ToolPage[] = [
  {
    slug: 'math-worksheet-generator',
    activity: 'math',
    title: 'Math Worksheet Generator — Free Printable PDF',
    h1: 'Free Math Worksheet Generator',
    description:
      'Generate printable math worksheets for kids with answer keys. Addition, subtraction, multiplication and division, custom number ranges, instant PDF. No sign-up.',
    primaryKeyword: 'math worksheet generator',
  },
  {
    slug: 'name-tracing-generator',
    activity: 'tracing',
    title: 'Name Tracing Generator — Free Printable Name Worksheets',
    h1: 'Free Name Tracing Generator',
    description:
      'Make name tracing worksheets in seconds. Dotted letters with writing guides, any name, printable PDF, answer lines included. Free, no sign-up.',
    primaryKeyword: 'name tracing generator',
  },
  {
    slug: 'word-search-maker',
    activity: 'wordsearch',
    title: 'Word Search Maker — Free Printable Word Search Puzzles',
    h1: 'Free Word Search Maker',
    description:
      'Create printable word search puzzles with your own word list. Choose grid size and difficulty, download the PDF with solution. Free, no sign-up.',
    primaryKeyword: 'word search maker',
  },
  {
    slug: 'maze-maker',
    activity: 'maze',
    title: 'Maze Maker — Free Printable Mazes for Kids',
    h1: 'Free Printable Maze Maker',
    description:
      'Generate printable mazes for kids with a guaranteed path. Pick size and difficulty, download the PDF with solution. Free, no sign-up.',
    primaryKeyword: 'maze maker printable kids',
  },
  {
    slug: 'sudoku-maker',
    activity: 'sudoku',
    title: 'Sudoku Maker for Kids — Free Printable 4x4 and 6x6 Sudoku PDF',
    h1: 'Free Sudoku Maker for Kids',
    description:
      'Create printable sudoku puzzles for kids: 4x4 and 6x6 grids with unique solutions and answer key. Download the PDF instantly. Free, no sign-up.',
    primaryKeyword: 'sudoku maker for kids',
  },
  {
    slug: 'handwriting-worksheet-generator',
    activity: 'handwriting',
    title: 'Handwriting Worksheet Generator — Free Printable Practice Sheets',
    h1: 'Free Handwriting Worksheet Generator',
    description:
      'Generate handwriting practice sheets with dotted words and guided lines. Any word or sentence, printable PDF. Free, no sign-up.',
    primaryKeyword: 'handwriting worksheet generator',
  },
];

export function toolBySlug(slug: string): ToolPage | undefined {
  return TOOLS.find((t) => t.slug === slug);
}
