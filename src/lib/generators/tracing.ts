export interface TracingConfig {
  text: string;
  fontSize: number;
  lineCount: number;
  showGuides: boolean;
}

export interface TracingWorksheet {
  svg: string;
  width: number;
  height: number;
}

const LETTER_PATHS: Record<string, string> = {
  A: 'M10,70 L50,10 L90,70 M30,40 L70,40',
  B: 'M10,10 L10,70 M10,10 Q50,10 90,30 Q90,50 50,70 Q10,70 10,50',
  C: 'M90,10 Q50,10 10,30 Q10,50 50,70 Q90,70 90,50',
  D: 'M10,10 L10,70 M10,10 Q50,10 90,35 Q90,55 50,70 Q10,70 10,50',
  E: 'M90,10 L10,10 L10,70 M10,40 L70,40 M10,70 L80,70',
  F: 'M90,10 L10,10 L10,70 M10,40 L70,40',
  G: 'M90,10 Q50,10 10,30 Q10,50 50,70 Q70,70 70,50 L70,35',
  H: 'M10,10 L10,70 M90,10 L90,70 M10,40 L90,40',
  I: 'M50,10 L50,70 M10,10 L90,10 M10,70 L90,70',
  J: 'M90,10 L90,50 Q90,70 50,70 Q10,70 10,50 L10,30',
  K: 'M10,10 L10,70 M10,40 L90,10 M10,40 L90,70',
  L: 'M10,10 L10,70 L90,70',
  M: 'M10,70 L10,10 L50,50 L90,10 L90,70',
  N: 'M10,70 L10,10 L90,70 L90,10',
  O: 'M50,10 Q90,10 90,50 Q90,90 50,90 Q10,90 10,50 Q10,10 50,10',
  P: 'M10,10 L10,70 M10,10 Q50,10 90,30 Q90,50 50,50 Q10,50 10,30',
  Q: 'M50,10 Q90,10 90,50 Q90,90 50,90 Q10,90 10,50 Q10,10 50,10 M50,50 L90,90',
  R: 'M10,10 L10,70 M10,10 Q50,10 90,30 Q90,50 50,50 Q10,50 10,30 M50,50 L90,70',
  S: 'M90,10 Q50,10 10,30 Q10,50 50,50 Q90,50 90,70 Q50,70 10,70',
  T: 'M10,10 L90,10 M50,10 L50,70',
  U: 'M10,10 L10,50 Q10,70 50,70 Q90,70 90,50 L90,10',
  V: 'M10,10 L50,70 L90,10',
  W: 'M10,10 L30,70 L50,30 L70,70 L90,10',
  X: 'M10,10 L90,70 M90,10 L10,70',
  Y: 'M10,10 L50,40 L90,10 M50,40 L50,70',
  Z: 'M10,10 L90,10 L10,70 L90,70',
  a: 'M30,50 Q10,50 10,30 Q10,10 30,10 Q50,10 50,30 Q50,50 30,50 M50,30 L50,70',
  b: 'M50,10 L50,70 M50,50 Q70,50 70,30 Q70,10 50,10 Q30,10 30,30 Q30,50 50,50',
  c: 'M70,50 Q50,50 30,50 Q10,50 10,30 Q10,10 30,10 Q50,10 70,30',
  d: 'M50,70 L50,10 Q70,10 70,30 Q70,50 50,50 Q30,50 30,30 Q30,10 50,10',
  e: 'M70,30 Q50,30 30,30 Q10,30 10,50 Q10,70 30,70 Q50,70 70,50 Q70,30 50,30',
  f: 'M30,10 L30,70 M10,40 L60,40 M10,10 L50,10',
  g: 'M50,50 Q70,50 70,30 Q70,10 50,10 Q30,10 30,30 Q30,50 50,50 L50,70 Q50,90 30,90',
  h: 'M10,10 L10,70 M10,40 Q30,40 50,50 Q70,50 90,40 L90,70',
  i: 'M40,10 L40,50 M40,70 L40,70',
  j: 'M60,10 L60,50 Q60,70 40,70 Q20,70 20,50 L20,30',
  k: 'M10,10 L10,70 M10,40 L50,10 M10,40 L50,70',
  l: 'M40,10 L40,70',
  m: 'M10,50 L10,70 Q10,30 30,30 Q50,30 50,50 Q50,30 70,30 Q90,30 90,50 L90,70',
  n: 'M10,50 L10,70 Q10,30 30,30 Q50,30 50,50 L50,70',
  o: 'M30,30 Q50,30 70,50 Q70,70 50,90 Q30,90 10,70 Q10,50 30,30',
  p: 'M50,50 L50,10 Q70,10 70,30 Q70,50 50,50 Q30,50 30,30 Q30,10 50,10',
  q: 'M50,50 L50,10 Q70,10 70,30 Q70,50 50,50 Q30,50 30,30 Q30,10 50,10 M50,50 L50,90',
  r: 'M10,50 L10,30 Q30,30 50,40 Q70,40 90,30 L90,70',
  s: 'M70,30 Q50,30 30,30 Q10,30 10,50 Q10,70 30,70 Q50,70 70,50 Q70,30 50,30',
  t: 'M30,10 L30,70 M10,30 L60,30 M30,10 L30,10',
  u: 'M10,30 L10,70 Q10,90 50,90 Q90,90 90,70 L90,30',
  v: 'M10,30 L50,90 L90,30',
  w: 'M10,30 L30,90 L50,50 L70,90 L90,30',
  x: 'M10,30 L50,90 L90,30 M90,30 L50,90 L10,30',
  y: 'M10,30 L50,90 L90,30 M50,90 L50,70',
  z: 'M10,30 L90,30 L10,90 L90,90',
  '0': 'M50,10 Q90,10 90,50 Q90,90 50,90 Q10,90 10,50 Q10,10 50,10',
  '1': 'M50,10 L50,90 M30,10 L50,30',
  '2': 'M10,10 L90,10 L10,50 L90,90 L10,90',
  '3': 'M90,10 L10,10 L90,50 L10,90 L90,90',
  '4': 'M10,10 L10,50 L90,50 M90,10 L90,90',
  '5': 'M90,10 L10,10 L10,50 L90,50 L90,90 L10,90',
  '6': 'M90,10 L10,10 L10,90 L90,90 L10,50 L90,50',
  '7': 'M10,10 L90,10 L10,90',
  '8': 'M50,10 Q90,10 90,50 Q90,90 50,90 Q10,90 10,50 Q10,10 50,10 M50,30 Q70,30 70,50 Q70,70 50,70 Q30,70 30,50 Q30,30 50,30',
  '9': 'M10,50 Q10,10 50,10 Q90,10 90,50 Q90,90 50,90 Q50,90 50,50 L50,90',
  ' ': '',
  '-': 'M10,50 L90,50',
  "'": 'M50,10 Q60,10 60,20 Q60,30 50,30',
};

function getLetterPath(char: string): string {
  return LETTER_PATHS[char] || '';
}

function createDottedPath(path: string, dashLength = 4, gapLength = 4): string {
  return `stroke-dasharray="${dashLength},${gapLength}" d="${path}"`;
}

export function generateTracingWorksheet(config: TracingConfig): TracingWorksheet {
  const { text, lineCount, showGuides } = config;
  const chars = text.toUpperCase().split('');
  const charWidth = 100;
  const charHeight = 100;
  const padding = 20;
  const lineSpacing = charHeight + 40;

  const totalWidth = Math.max(800, chars.length * charWidth + padding * 2);
  const totalHeight = lineCount * lineSpacing + padding * 2;

  let svgContent = '';

  for (let line = 0; line < lineCount; line++) {
    const yOffset = padding + line * lineSpacing;

    if (showGuides) {
      svgContent += `<line x1="${padding}" y1="${yOffset + 10}" x2="${totalWidth - padding}" y2="${yOffset + 10}" stroke="#ddd" stroke-width="1" stroke-dasharray="4,4"/>`;
      svgContent += `<line x1="${padding}" y1="${yOffset + 90}" x2="${totalWidth - padding}" y2="${yOffset + 90}" stroke="#ddd" stroke-width="1"/>`;
      svgContent += `<line x1="${padding}" y1="${yOffset + 50}" x2="${totalWidth - padding}" y2="${yOffset + 50}" stroke="#eee" stroke-width="0.5"/>`;
    }

    let xPos = padding;
    for (const char of chars) {
      const path = getLetterPath(char);
      if (path) {
        const translatedPath = path.replace(/([MLQ])(-?\d+),(-?\d+)/g, (_, cmd, x, y) => {
          return `${cmd}${parseInt(x) + xPos},${parseInt(y) + yOffset}`;
        });
        svgContent += `<path ${createDottedPath(translatedPath)} stroke="#666" stroke-width="2" fill="none"/>`;
      }
      xPos += charWidth;
    }
  }

  const svg = `<svg width="${totalWidth}" height="${totalHeight}" xmlns="http://www.w3.org/2000/svg">${svgContent}</svg>`;

  return { svg, width: totalWidth, height: totalHeight };
}