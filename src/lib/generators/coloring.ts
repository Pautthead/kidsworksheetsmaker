export interface ColoringConfig {
  scene: string;
  lineWidth: number;
}

export interface ColoringWorksheet {
  svg: string;
  width: number;
  height: number;
}

const SCENES: Record<string, string> = {
  cat: `<g><path d="M120,200 Q80,150 60,120 Q50,100 60,80 Q70,50 100,40 Q130,30 150,40 Q180,50 190,80 Q200,100 190,120 Q180,150 140,200 Z" fill="none"/><circle cx="90" cy="100" r="15" fill="none"/><circle cx="160" cy="100" r="15" fill="none"/><path d="M120,120 Q120,135 140,140 Q160,135 160,120" fill="none"/><path d="M80,80 Q60,60 50,50 M160,80 Q180,60 190,50" fill="none"/></g>`,
  dog: `<g><path d="M80,180 Q60,140 50,100 Q40,60 80,40 Q120,20 160,40 Q200,60 190,100 Q180,140 160,180 Z" fill="none"/><path d="M50,100 Q30,80 20,100 Q30,120 50,100 M190,100 Q210,80 220,100 Q210,120 190,100" fill="none"/><circle cx="90" cy="100" r="12" fill="none"/><circle cx="150" cy="100" r="12" fill="none"/><path d="M100,130 Q120,150 140,130" fill="none"/></g>`,
  rabbit: `<g><path d="M120,180 Q80,140 60,100 Q50,70 70,50 Q90,30 120,30 Q150,30 170,50 Q190,70 180,100 Q160,140 120,180 Z" fill="none"/><path d="M70,60 Q40,20 50,0 Q60,20 90,60 M150,60 Q180,20 190,0 Q180,20 150,60" fill="none"/><circle cx="100" cy="100" r="10" fill="none"/><circle cx="140" cy="100" r="10" fill="none"/><path d="M110,120 Q120,135 130,120" fill="none"/></g>`,
  elephant: `<g><path d="M100,180 Q60,160 40,140 Q30,120 50,100 Q70,70 110,60 Q150,50 190,70 Q210,90 200,120 Q190,150 150,180 Q110,190 100,180 Z" fill="none"/><path d="M50,120 Q20,100 0,80 Q20,60 50,70 M190,120 Q220,100 240,80 Q220,60 190,70" fill="none"/><circle cx="120" cy="100" r="10" fill="none"/><path d="M100,160 Q100,200 140,200 Q140,160 100,160" fill="none"/></g>`,
  fish: `<g><path d="M50,120 Q100,60 180,120 Q100,180 50,120 Z" fill="none"/><path d="M180,120 Q210,120 180,160 Q210,120 180,80" fill="none"/><circle cx="80" cy="110" r="10" fill="none"/><path d="M70,140 Q50,160 70,180 Q90,160 70,140" fill="none"/></g>`,
  bird: `<g><path d="M120,60 Q100,100 120,140 Q140,100 120,60 Z" fill="none"/><path d="M120,140 Q160,160 200,140 Q160,120 120,140" fill="none"/><circle cx="140" cy="70" r="8" fill="none"/><path d="M145,70 Q155,65 165,70" fill="none"/></g>`,
  butterfly: `<g><path d="M120,100 Q80,80 60,100 Q80,120 120,100 Z M120,100 Q160,80 180,100 Q160,120 120,100 Z" fill="none"/><path d="M120,60 Q120,80 140,100 Q120,120 120,140" fill="none"/><circle cx="110" cy="60" r="5" fill="none"/><circle cx="130" cy="60" r="5" fill="none"/></g>`,
  flower: `<g><circle cx="120" cy="100" r="40" fill="none" stroke-dasharray="8,4"/><circle cx="80" cy="70" r="25" fill="none"/><circle cx="160" cy="70" r="25" fill="none"/><circle cx="160" cy="130" r="25" fill="none"/><circle cx="80" cy="130" r="25" fill="none"/><path d="M120,140 Q120,200 100,220 M120,140 Q120,200 140,220" fill="none"/></g>`,
  tree: `<g><path d="M80,200 L100,280 L60,280 L80,200 M160,200 L140,280 L180,280 L160,200" fill="none"/><path d="M120,200 Q60,100 120,50 Q180,100 120,200 Z" fill="none"/><path d="M110,200 L130,200 L130,240 L110,240 Z" fill="none"/></g>`,
  house: `<g><path d="M60,200 L60,120 Q120,60 180,120 L180,200 Z" fill="none"/><path d="M90,200 L90,150 L150,150 L150,200" fill="none"/><path d="M110,150 L130,150 L130,170 L110,170 Z" fill="none"/><path d="M140,160 L140,180 L160,180 L160,160 Z" fill="none"/></g>`,
  car: `<g><path d="M40,180 L40,140 Q40,100 80,100 L160,100 Q200,100 200,140 L200,180 Z" fill="none"/><circle cx="70" cy="180" r="20" fill="none"/><circle cx="170" cy="180" r="20" fill="none"/><path d="M80,100 L80,70 Q120,50 160,70 L160,100" fill="none"/></g>`,
  truck: `<g><path d="M20,200 L20,120 Q20,80 60,80 L100,80 L100,120 L20,120 M100,200 L100,100 L180,100 L180,160 L200,160 L200,200 Z" fill="none"/><circle cx="50" cy="200" r="25" fill="none"/><circle cx="150" cy="200" r="25" fill="none"/><circle cx="190" cy="200" r="25" fill="none"/></g>`,
  airplane: `<g><path d="M120,60 L50,120 L80,120 L60,160 L180,160 L160,120 L190,120 Z" fill="none"/><path d="M120,80 L100,100 L140,100 Z" fill="none"/></g>`,
  train: `<g><path d="M30,160 L30,100 Q30,60 70,60 L170,60 Q210,60 210,100 L210,160 Z" fill="none"/><path d="M30,100 L30,160 L70,160 L70,100 Z M170,100 L170,160 L210,160 L210,100 Z" fill="none"/><circle cx="50" cy="180" r="20" fill="none"/><circle cx="190" cy="180" r="20" fill="none"/></g>`,
  boat: `<g><path d="M40,160 Q80,120 120,120 Q160,120 200,160 Z" fill="none"/><path d="M120,120 L120,60 L140,90 Z" fill="none"/><path d="M120,90 L100,130 L140,130 Z" fill="none"/></g>`,
  rocket: `<g><path d="M120,30 L80,100 L160,100 Z M80,100 L60,160 L100,160 L100,100 M160,100 L180,160 L140,160 L140,100" fill="none"/><circle cx="120" cy="80" r="15" fill="none"/><path d="M90,160 L70,200 L110,200 L110,160 M150,160 L130,200 L170,200 L170,160" fill="none"/></g>`,
  sun: `<g><circle cx="120" cy="120" r="40" fill="none"/><path d="M120,20 L120,50 M120,190 L120,220 M20,120 L50,120 M190,120 L220,120 M50,50 L80,80 M160,160 L190,190 M50,190 L80,160 M160,80 L190,50" fill="none"/></g>`,
  moon: `<g><path d="M120,50 Q200,50 200,150 Q200,250 120,250 Q80,250 40,200 Q40,100 120,50 M120,50 Q160,50 180,100 Q180,150 160,200 Q120,220 80,200 Q40,150 40,100 Q40,50 80,50 Q120,50 120,50" fill="none"/></g>`,
  star: `<g><path d="M120,20 L135,65 L185,65 L145,95 L155,140 L120,115 L85,140 L95,95 L55,65 L105,65 Z" fill="none"/></g>`,
  heart: `<g><path d="M120,200 Q80,150 80,80 Q80,40 120,60 Q160,40 160,80 Q160,150 120,200 Z" fill="none"/></g>`,
  circle: `<g><circle cx="120" cy="120" r="80" fill="none"/></g>`,
  square: `<g><rect x="40" y="40" width="160" height="160" fill="none"/></g>`,
  triangle: `<g><path d="M120,30 L200,210 L40,210 Z" fill="none"/></g>`,
  diamond: `<g><path d="M120,20 L220,120 L120,220 L20,120 Z" fill="none"/></g>`,
};

export const COLORING_SCENES = Object.keys(SCENES);

export function generateColoringWorksheet(config: ColoringConfig): ColoringWorksheet {
  const { scene, lineWidth = 2 } = config;
  const scenePath = SCENES[scene] || SCENES.cat;
  const width = 240;
  const height = 240;

  const svg = `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">${scenePath
    .replace(/fill="none"/g, `fill="none" stroke="#333" stroke-width="${lineWidth}" stroke-linecap="round" stroke-linejoin="round"`)
    .replace(/fill="none" stroke="#333" stroke-width="${lineWidth}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="8,4"/g, `fill="none" stroke="#333" stroke-width="${lineWidth}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="8,4"`)
  }</svg>`;

  return { svg, width, height };
}