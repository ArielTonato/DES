Objetivo: Crear una aplicación de cifrado que implemente un algoritmo tipo DES simplificado.
Proceso de Cifrado
1. Entrada del Usuario
Texto: Exactamente 8 caracteres (si es menor, rellenar con null bytes 0x00)
Clave: 8 caracteres
El usuario podrá seleccionar qué subclave usar (de 1 a 16) para el cifrado
2. Conversión del Texto a Matriz 8x8
Convertir cada carácter a su representación binaria de 8 bits:
Ejemplo: "karenpaz"
k → 01001011
a → 01000001
r → 01010010
e → 01000101
n → 01001110
p → 01010000
a → 01000001
z → 01011010
3. Generación de L0 y R0
L0: Concatenar columnas PARES de abajo hacia arriba
L0 = 11111111 10100100 00011000 01001011
R0: Concatenar columnas IMPARES de abajo hacia arriba
R0 = 00000000 00000000 10010001 10010101
4. Expansión y Permutación de R0 (PE0)
Aplicar la tabla de expansión a R0 para crear una matriz de 8x6 (48 bits):
Tabla de expansión:
32  1  2  3  4  5
 4  5  6  7  8  9
 8  9 10 11 12 13
12 13 14 15 16 17
16 17 18 19 20 21
20 21 22 23 24 25
24 25 26 27 28 29
28 29 30 31 32  1
Resultado PE0 (matriz 8x6):
1 0 0 0 0 0
0 0 0 0 0 0
0 0 0 0 0 0
0 0 0 0 0 1
0 1 0 0 1 0
1 0 0 0 1 1
1 1 0 0 1 0
1 0 1 0 1 0
5. Procesamiento de la Clave
5.1 Convertir clave a binario (sin el último bit de cada byte)
Ejemplo: "PAZKAREN" → matriz de 8x7 (56 bits)
P → 0101000
A → 0100000
Z → 0101101
K → 0100101
A → 0100000
R → 0101001
E → 0100010
N → 0100111
5.2 Aplicar Permutación PC-1
Reorganizar los 56 bits usando esta tabla:
57 49 41 33 25 17  9
 1 58 50 42 34 26 18
10  2 59 51 43 35 27
19 11  3 60 52 44 36
63 55 47 39 31 23 15
 7 62 54 46 38 30 22
14  6 61 53 45 37 29
21 13  5 28 20 12  4
Resultado PC1 (matriz 8x7):
0 0 0 0 0 0 1
0 1 0 1 0 1 1
0 1 0 1 0 0 0
1 0 0 1 0 1 0
0 1 0 1 0 1 0
0 0 1 0 0 1 0
0 0 0 0 0 1 0
1 0 0 1 0 0 1
5.3 Dividir PC1 en C y D
C: Primeros 28 bits
D: Últimos 28 bits
6. Generación de las 16 Subclaves
Tabla de rotaciones (left shift) por ronda:
Ronda:     1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16
Rotación:  1  1  2  2  2  2  2  2  1  2  2  2  2  2  2  1
Para cada ronda:
Rotar C y D según la tabla (mover bits al final)
Mostrar todas las subclaves al usuario
Permitir seleccionar una subclave (ejemplo: subclave 15)
6.1 Aplicar Permutación PC-2 a la subclave seleccionada
Concatenar C y D de la subclave elegida, luego aplicar:
Tabla PC-2 (8x6):
14 17 11 24  1  5
 3 28 15  6 21 10
23 19 12  4 26  8
16  7 27 20 13  2
41 52 31 37 47 55
30 40 51 45 33 48
44 49 39 56 34 53
46 42 50 36 29 32
7. Función de Cifrado (Ronda)
7.1 XOR entre PC-2 y PE0
Convertir ambas matrices a secuencias de 6 bits y aplicar XOR bit a bit.
Ejemplo resultado:
010000 011001 111011 000001 011010 101001 101010 111000
7.2 Extracción de Filas y Columnas
Para cada grupo de 6 bits:
Fila: Bits extremos (primero y último) → convertir a decimal
Columna: Bits centrales (del 2 al 5) → convertir a decimal
7.3 Aplicar S-Boxes
Usar las 8 S-Boxes proporcionadas. Para cada grupo:
Buscar S-Box[fila][columna]
Convertir el resultado decimal a binario de 4 bits
8. Salida Final
Mostrar:
Todas las matrices intermedias generadas
Las 16 subclaves disponibles
El resultado del cifrado con la subclave seleccionada
Valores finales de las S-Boxes