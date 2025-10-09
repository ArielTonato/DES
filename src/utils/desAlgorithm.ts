// Tablas y constantes para el algoritmo DES

// Tabla de expansión-permutación para generar PE0
export const EXPANSION_TABLE = [
  [32, 1, 2, 3, 4, 5],
  [4, 5, 6, 7, 8, 9],
  [8, 9, 10, 11, 12, 13],
  [12, 13, 14, 15, 16, 17],
  [16, 17, 18, 19, 20, 21],
  [20, 21, 22, 23, 24, 25],
  [24, 25, 26, 27, 28, 29],
  [28, 29, 30, 31, 32, 1]
];

// Tabla PC1 para permutación de la clave
export const PC1_TABLE = [
  57, 49, 41, 33, 25, 17, 9,
  1, 58, 50, 42, 34, 26, 18,
  10, 2, 59, 51, 43, 35, 27,
  19, 11, 3, 60, 52, 44, 36,
  63, 55, 47, 39, 31, 23, 15,
  7, 62, 54, 46, 38, 30, 22,
  14, 6, 61, 53, 45, 37, 29,
  21, 13, 5, 28, 20, 12, 4
];

// Tabla PC2 para generar subclaves
export const PC2_TABLE = [
  [14, 17, 11, 24, 1, 5],
  [3, 28, 15, 6, 21, 10],
  [23, 19, 12, 4, 26, 8],
  [16, 7, 27, 20, 13, 2],
  [41, 52, 31, 37, 47, 55],
  [30, 40, 51, 45, 33, 48],
  [44, 49, 39, 56, 34, 53],
  [46, 42, 50, 36, 29, 32]
];

// Esquema de desplazamiento para las 16 subclaves
export const SHIFT_SCHEDULE = [1, 1, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 1];

// S-Boxes
export const SBOXES = [
  // SBOX1
  [
    [14, 4, 13, 1, 2, 15, 11, 8, 3, 10, 6, 12, 5, 9, 0, 7],
    [0, 15, 7, 4, 14, 2, 13, 1, 10, 6, 12, 11, 9, 5, 3, 8],
    [4, 1, 14, 8, 13, 6, 2, 11, 15, 12, 9, 7, 3, 10, 5, 0],
    [15, 12, 8, 2, 4, 9, 1, 7, 5, 11, 3, 14, 10, 0, 6, 13]
  ],
  // SBOX2
  [
    [15, 1, 8, 14, 6, 11, 3, 4, 9, 7, 2, 13, 12, 0, 5, 10],
    [3, 13, 4, 7, 15, 2, 8, 14, 12, 0, 1, 10, 6, 9, 11, 5],
    [0, 14, 7, 11, 10, 4, 13, 1, 5, 8, 12, 6, 9, 3, 2, 15],
    [13, 8, 10, 1, 3, 15, 4, 2, 11, 6, 7, 12, 0, 5, 14, 9]
  ],
  // SBOX3
  [
    [10, 0, 9, 14, 6, 3, 15, 5, 1, 13, 12, 7, 11, 4, 2, 8],
    [13, 7, 0, 9, 3, 4, 6, 10, 2, 8, 5, 14, 12, 11, 15, 1],
    [13, 6, 4, 9, 8, 15, 3, 0, 11, 1, 2, 12, 5, 10, 14, 7],
    [1, 10, 13, 0, 6, 9, 8, 7, 4, 15, 14, 3, 11, 5, 2, 12]
  ],
  // SBOX4
  [
    [7, 13, 14, 3, 0, 6, 9, 10, 1, 2, 8, 5, 11, 12, 4, 15],
    [13, 8, 11, 5, 6, 15, 0, 3, 4, 7, 2, 12, 1, 10, 14, 9],
    [10, 6, 9, 0, 12, 11, 7, 13, 15, 1, 3, 14, 5, 2, 8, 4],
    [3, 15, 0, 6, 10, 1, 13, 8, 9, 4, 5, 11, 12, 7, 2, 14]
  ],
  // SBOX5
  [
    [2, 12, 4, 1, 7, 10, 11, 6, 8, 5, 3, 15, 13, 0, 14, 9],
    [14, 11, 2, 12, 4, 7, 13, 1, 5, 0, 15, 10, 3, 9, 8, 6],
    [4, 2, 1, 11, 10, 13, 7, 8, 15, 9, 12, 5, 6, 3, 0, 14],
    [11, 8, 12, 7, 1, 14, 2, 13, 6, 15, 0, 9, 10, 4, 5, 3]
  ],
  // SBOX6
  [
    [12, 1, 10, 15, 9, 2, 6, 8, 0, 13, 3, 4, 14, 7, 5, 11],
    [10, 15, 4, 2, 7, 12, 9, 5, 6, 1, 13, 14, 0, 11, 3, 8],
    [9, 14, 15, 5, 2, 8, 12, 3, 7, 0, 4, 10, 1, 13, 11, 6],
    [4, 3, 2, 12, 9, 5, 15, 10, 11, 14, 1, 7, 6, 0, 8, 13]
  ],
  // SBOX7
  [
    [4, 11, 2, 14, 15, 0, 8, 13, 3, 12, 9, 7, 5, 10, 6, 1],
    [13, 0, 11, 7, 4, 9, 1, 10, 14, 3, 5, 12, 2, 15, 8, 6],
    [1, 4, 11, 13, 12, 3, 7, 14, 10, 15, 6, 8, 0, 5, 9, 2],
    [6, 11, 13, 8, 1, 4, 10, 7, 9, 5, 0, 15, 14, 2, 3, 12]
  ],
  // SBOX8
  [
    [13, 2, 8, 4, 6, 15, 11, 1, 10, 9, 3, 14, 5, 0, 12, 7],
    [1, 15, 13, 8, 10, 3, 7, 4, 12, 5, 6, 11, 0, 14, 9, 2],
    [7, 11, 4, 1, 9, 12, 14, 2, 0, 6, 10, 13, 15, 3, 5, 8],
    [2, 1, 14, 7, 4, 10, 8, 13, 15, 12, 9, 0, 3, 5, 6, 11]
  ]
];

// Convierte un carácter a su representación binaria de 8 bits
export function charToBinary(char: string): string {
  const code = char.charCodeAt(0);
  return code.toString(2).padStart(8, '0');
}

// Convierte texto a matriz de 8x8
export function textToBinaryMatrix(text: string): string[][] {
  // Asegurar que el texto tenga exactamente 8 caracteres (padding con null bytes)
  const paddedText = text.padEnd(8, '\0');
  const limited = paddedText.substring(0, 8);
  
  const matrix: string[][] = [];
  for (let i = 0; i < 8; i++) {
    const binary = charToBinary(limited[i]);
    matrix.push(binary.split(''));
  }
  return matrix;
}

// Genera L0 (columnas impares desde abajo)
export function generateL0(matrix: string[][]): string {
  const result: string[] = [];
  // Columnas impares: 1, 3, 5, 7 (índices) desde abajo
  for (let col = 1; col < 8; col += 2) {
    for (let row = 7; row >= 0; row--) {
      result.push(matrix[row][col]);
    }
  }
  return result.join('');
}

// Genera R0 (columnas pares desde abajo)
export function generateR0(matrix: string[][]): string {
  const result: string[] = [];
  // Columnas pares: 0, 2, 4, 6 (índices) desde abajo
  for (let col = 0; col < 8; col += 2) {
    for (let row = 7; row >= 0; row--) {
      result.push(matrix[row][col]);
    }
  }
  return result.join('');
}

// Genera PE0 aplicando la tabla de expansión a R0
export function generatePE0(r0: string): string[][] {
  const matrix: string[][] = [];
  for (let i = 0; i < EXPANSION_TABLE.length; i++) {
    const row: string[] = [];
    for (let j = 0; j < EXPANSION_TABLE[i].length; j++) {
      const index = EXPANSION_TABLE[i][j] - 1; // Convertir de 1-indexed a 0-indexed
      row.push(r0[index]);
    }
    matrix.push(row);
  }
  return matrix;
}

// Genera matriz de clave para visualización (8 bits completos)
export function generateKeyMatrix(key: string): string[][] {
  const paddedKey = key.padEnd(8, '\0');
  const limited = paddedKey.substring(0, 8);
  
  const matrix: string[][] = [];
  for (let i = 0; i < 8; i++) {
    const binary = charToBinary(limited[i]);
    // Mostrar todos los 8 bits
    matrix.push(binary.split(''));
  }
  return matrix;
}

// Genera la clave completa de 64 bits (8x8) para aplicar PC1
function generateFullKeyBits(key: string): string {
  const paddedKey = key.padEnd(8, '\0');
  const limited = paddedKey.substring(0, 8);
  
  let fullBits = '';
  for (let i = 0; i < 8; i++) {
    fullBits += charToBinary(limited[i]);
  }
  return fullBits;
}

// Aplica la tabla PC1 a la clave completa de 64 bits
export function applyPC1(key: string): string[][] {
  const fullKeyBits = generateFullKeyBits(key);
  const result: string[] = [];
  
  console.log('=== APPLY PC1 DEBUG ===');
  console.log('Full Key Bits length:', fullKeyBits.length, 'Content:', fullKeyBits);
  console.log('PC1_TABLE length:', PC1_TABLE.length);
  
  for (let i = 0; i < PC1_TABLE.length; i++) {
    const index = PC1_TABLE[i];
    const bit = fullKeyBits[index - 1]; // Convertir de 1-indexed a 0-indexed
    console.log(`PC1[${index}] → KeyBit[${index}] = ${bit}`);
    result.push(bit);
  }
  
  console.log('PC1 result length:', result.length, 'Content:', result.join(''));
  
  // Convertir a matriz de 8x7
  const matrix: string[][] = [];
  for (let i = 0; i < 8; i++) {
    const row = result.slice(i * 7, (i + 1) * 7);
    console.log(`Row ${i + 1}:`, row.join(''), 'Length:', row.length);
    matrix.push(row);
  }
  console.log('=== END PC1 DEBUG ===');
  return matrix;
}

// Divide PC1 en C y D (28 bits cada uno)
export function splitCD(pc1Matrix: string[][]): { c: string; d: string } {
  const flat = pc1Matrix.flat().join('');
  return {
    c: flat.substring(0, 28),
    d: flat.substring(28, 56)
  };
}

// Desplaza bits circulamente a la izquierda
export function leftShift(bits: string, positions: number): string {
  return bits.substring(positions) + bits.substring(0, positions);
}

// Genera todas las 16 subclaves
export function generateSubkeys(c: string, d: string): Array<{ c: string; d: string }> {
  const subkeys: Array<{ c: string; d: string }> = [];
  let currentC = c;
  let currentD = d;
  
  for (let i = 0; i < 16; i++) {
    currentC = leftShift(currentC, SHIFT_SCHEDULE[i]);
    currentD = leftShift(currentD, SHIFT_SCHEDULE[i]);
    subkeys.push({ c: currentC, d: currentD });
  }
  
  return subkeys;
}

// Aplica la tabla PC2 a una subclave
export function applyPC2(cd: string): string[][] {
  const result: string[][] = [];
  
  for (let i = 0; i < PC2_TABLE.length; i++) {
    const row: string[] = [];
    for (let j = 0; j < PC2_TABLE[i].length; j++) {
      const index = PC2_TABLE[i][j] - 1; // Convertir de 1-indexed a 0-indexed
      row.push(cd[index]);
    }
    result.push(row);
  }
  
  return result;
}

// XOR entre dos strings de bits
export function xorBits(a: string, b: string): string {
  let result = '';
  for (let i = 0; i < a.length; i++) {
    result += a[i] === b[i] ? '0' : '1';
  }
  return result;
}

// Divide el resultado XOR en bloques de 6 bits y extrae filas y columnas
export function extractRowsAndColumns(xorResult: string): Array<{ row: number; col: number }> {
  const results: Array<{ row: number; col: number }> = [];
  
  for (let i = 0; i < xorResult.length; i += 6) {
    const block = xorResult.substring(i, i + 6);
    const rowBits = block[0] + block[5];
    const colBits = block.substring(1, 5);
    
    const row = parseInt(rowBits, 2);
    const col = parseInt(colBits, 2);
    
    results.push({ row, col });
  }
  
  return results;
}

// Aplica los S-Boxes
export function applySBoxes(rowsAndCols: Array<{ row: number; col: number }>): number[] {
  const results: number[] = [];
  
  for (let i = 0; i < rowsAndCols.length; i++) {
    const { row, col } = rowsAndCols[i];
    const value = SBOXES[i][row][col];
    results.push(value);
  }
  
  return results;
}

// Convierte números decimales a binario de 4 bits y los concatena
export function sboxResultsToBinary(results: number[]): string {
  return results.map(n => n.toString(2).padStart(4, '0')).join('');
}

// Obtiene el carácter especial correspondiente al código ASCII
export function getSpecialCharacter(charCode: number): string {
  const specialChars: Record<number, string> = {
    0: '␀', 1: '☺', 2: '☻', 3: '♥', 4: '♦', 5: '♣', 6: '♠', 7: '•', 8: '◘', 9: '○',
    10: '◙', 11: '♂', 12: '♀', 13: '♪', 14: '♫', 15: '☼', 16: '►', 17: '◄', 18: '↕', 19: '‼',
    20: '¶', 21: '§', 22: '▬', 23: '↨', 24: '↑', 25: '↓', 26: '→', 27: '←', 28: '∟', 29: '↔',
    30: '▲', 31: '▼', 32: ' ', 33: '!', 34: '"', 35: '#', 36: '$', 37: '%', 38: '&', 39: "'",
    40: '(', 41: ')', 42: '*', 43: '+', 44: ',', 45: '-', 46: '.', 47: '/', 48: '0', 49: '1',
    50: '2', 51: '3', 52: '4', 53: '5', 54: '6', 55: '7', 56: '8', 57: '9', 58: ':', 59: ';',
    60: '<', 61: '=', 62: '>', 63: '?', 64: '@', 65: 'A', 66: 'B', 67: 'C', 68: 'D', 69: 'E',
    70: 'F', 71: 'G', 72: 'H', 73: 'I', 74: 'J', 75: 'K', 76: 'L', 77: 'M', 78: 'N', 79: 'O',
    80: 'P', 81: 'Q', 82: 'R', 83: 'S', 84: 'T', 85: 'U', 86: 'V', 87: 'W', 88: 'X', 89: 'Y',
    90: 'Z', 91: '[', 92: '\\', 93: ']', 94: '^', 95: '_', 96: '`', 97: 'a', 98: 'b', 99: 'c',
    100: 'd', 101: 'e', 102: 'f', 103: 'g', 104: 'h', 105: 'i', 106: 'j', 107: 'k', 108: 'l', 109: 'm',
    110: 'n', 111: 'o', 112: 'p', 113: 'q', 114: 'r', 115: 's', 116: 't', 117: 'u', 118: 'v', 119: 'w',
    120: 'x', 121: 'y', 122: 'z', 123: '{', 124: '|', 125: '}', 126: '~', 127: '⌂'
  };
  
  return specialChars[charCode] || `[${charCode}]`;
}

// Función principal de cifrado
export interface EncryptionResult {
  textMatrix: string[][];
  l0: string;
  r0: string;
  pe0: string[][];
  keyMatrix: string[][];
  pc1: string[][];
  c: string;
  d: string;
  subkeys: Array<{ c: string; d: string }>;
  selectedSubkey: number;
  pc2: string[][];
  pe0Flat: string;
  pc2Flat: string;
  xorResult: string;
  rowsAndCols: Array<{ row: number; col: number }>;
  sboxResults: number[];
  finalBinary: string;
}

export function encrypt(text: string, key: string, selectedSubkeyIndex: number): EncryptionResult {
  // Paso 1: Convertir texto a matriz binaria
  const textMatrix = textToBinaryMatrix(text);
  
  // Paso 2: Generar L0 y R0
  const l0 = generateL0(textMatrix);
  const r0 = generateR0(textMatrix);
  
  // Paso 3: Generar PE0
  const pe0 = generatePE0(r0);
  
  // Paso 4: Procesar la clave
  const keyMatrix = generateKeyMatrix(key); // Solo para visualización (7 bits)
  const pc1 = applyPC1(key); // Usa la clave completa (64 bits)
  const { c, d } = splitCD(pc1);
  
  // Paso 5: Generar todas las subclaves
  const subkeys = generateSubkeys(c, d);
  
  // Paso 6: Usar la subclave seleccionada
  const selectedSubkey = subkeys[selectedSubkeyIndex];
  const cd = selectedSubkey.c + selectedSubkey.d;
  const pc2 = applyPC2(cd);
  
  // Paso 7: Aplanar PE0 y PC2
  const pe0Flat = pe0.map(row => row.join('')).join('');
  const pc2Flat = pc2.map(row => row.join('')).join('');
  
  // Paso 8: XOR
  const xorResult = xorBits(pe0Flat, pc2Flat);
  
  // Paso 9: Extraer filas y columnas
  const rowsAndCols = extractRowsAndColumns(xorResult);
  
  // Paso 10: Aplicar S-Boxes
  const sboxResults = applySBoxes(rowsAndCols);
  
  // Paso 11: Convertir a binario
  const finalBinary = sboxResultsToBinary(sboxResults);
  
  return {
    textMatrix,
    l0,
    r0,
    pe0,
    keyMatrix,
    pc1,
    c,
    d,
    subkeys,
    selectedSubkey: selectedSubkeyIndex,
    pc2,
    pe0Flat,
    pc2Flat,
    xorResult,
    rowsAndCols,
    sboxResults,
    finalBinary
  };
}
