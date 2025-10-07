Necesito crear una aplicación que me permita realizar el siguiente proceso:

Un usuario ingresa un texto y una clave

El texto entonces se transforma a una matriz de 8x8 que es el texto a binario ejemplo para el texto
k 01001011
a 01000001
r 01010010
e 01000101
n 01001110
p 01010000
a 01000001
z 01011010

Una vez formada esta matriz lo que haremos ahora será crear L0 y RO

L0 será entonces la unión de columnas pares empezando desde abajo

L0 = 11111111 10100100 00011000 01001011

Ahora R0 será la unión de las columnas impares empezando desde abajo

R0 = 00000000 00000000 10010001 10010101

Una vez hecho esto generaremos otra matriz de 6x8 bajo el esquema de la siguiente matriz

32  1  2  3  4  5
4  5  6  7  8  9
8  9 10 11 12 13
12 13 14 15 16 17
16 17 18 19 20 21
20 21 22 23 24 25
24 25 26 27 28 29
28 29 30 31 32  1

Bajo el esquema de esa matriz empezamos 1, 2, 3, 4, 5, 6 … hasta el 32 de R0 lo cual nos deja la siguiente matriz que llamaremos PE0

| 1 | 0 | 0 | 0 | 0 | 0 |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 0 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 | 0 |

Una vez hecho la matriz PE0 ahora generaremos la matriz para la clave  PAZKAREN la diferencia es que suprimiremos la ultima columna

| Letra | b1 | b2 | b3 | b4 | b5 | b6 | b7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| P | 0 | 1 | 0 | 1 | 0 | 0 | 0 |
| A | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Z | 0 | 1 | 0 | 1 | 1 | 0 | 1 |
| K | 0 | 1 | 0 | 0 | 1 | 0 | 1 |
| A | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| R | 0 | 1 | 0 | 1 | 0 | 0 | 1 |
| E | 0 | 1 | 0 | 0 | 0 | 1 | 0 |
| N | 0 | 1 | 0 | 0 | 1 | 1 | 1 |

Una vez generada esa matriz tendremos que pasarla por el siguiente esquema, si la matriz es de 56 bits el bit 57 sera el primero y el 58 sera el segundo bit y asi sucesivamente 

```
		57, 49, 41, 33, 25, 17, 9,
    1, 58, 50, 42, 34, 26, 18,
    10, 2, 59, 51, 43, 35, 27,
    19, 11, 3, 60, 52, 44, 36,
    63, 55, 47, 39, 31, 23, 15,
    7, 62, 54, 46, 38, 30, 22,
    14, 6, 61, 53, 45, 37, 29,
    21, 13, 5, 28, 20, 12, 4
```

Una vez pasada la matriz por ese esquema obtendremos la siguiente matriz PC1:

| 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 1 | 0 | 1 | 0 | 1 | 1 |
| 0 | 1 | 0 | 1 | 0 | 0 | 0 |
| 1 | 0 | 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 | 1 | 0 |
| 0 | 0 | 1 | 0 | 0 | 1 | 0 |
| 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 0 | 0 | 1 |

Con esa matriz PC1 obtendremos C y D, C serán los primeros 28 bits y D los 28 bits siguientes

C = 0000001 0101011 0101000 1001010

D = 0101010  0010010 0000010 1001001

Bien ahora con C y D generaremos las 16 subclaves bajo el siguiente esquema 

1	2	3	4	5	6	7	8	9	10	11	12	13	14	15	16
1	1	2	2	2	2	2	2	1	2	2	2	2	2	2	1

Para la subclave 1 seria mover un elemento al final y desplazar los otros bits

C1 = 0000010 1010110 1010001 0010100

D1 = 1010100 0100100 0000101 0010010

y asi para las otras subclaves pero usando la subclave anterior para la subclave 2 seria 

C2 = 0000101 0101101 0100010 0101000

D2 = 0101000 1001000 0001010 0100101

Y asi continuamos con las otras subclaves todo en base al esquema, el usuario podra visualizar todas las subclaves y elegir una para cifrar el mensaje, en este ejemplo usaremos la subclave 15

C15 =  0000000 1010101 1010100 0100101

D15 = 1010101 0001001 0000001 0100100

Ahora con la subclave elegida en este caso la 15 uniremos C y D obtendremos:

 0000000 1010101 1010100 0100101  1010101 0001001 0000001 0100100

a partir del índice (Que empieza desde 1) de la unión de C y D crearemos la matriz que debe pasarse por el siguiente esquema:

| 14 | 17 | 11 | 24 | 1 | 5 |
| --- | --- | --- | --- | --- | --- |
| 3 | 28 | 15 | 6 | 21 | 10 |
| 23 | 19 | 12 | 4 | 26 | 8 |
| 16 | 7 | 27 | 20 | 13 | 2 |
| 41 | 52 | 31 | 37 | 47 | 55 |
| 30 | 40 | 51 | 45 | 33 | 48 |
| 44 | 49 | 39 | 56 | 34 | 53 |
| 46 | 42 | 50 | 36 | 29 | 32 |

Pasada por ese esquema la matriz queda de la siguiente forma:

| 1 | 1 | 0 | 0 | 0 | 0 |
| --- | --- | --- | --- | --- | --- |
| 0 | 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 | 1 | 1 |
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 0 | 0 |
| 0 | 1 | 0 | 0 | 1 | 0 |

Bien con esa matriz resultante ahora la pondremos en fila 

110000 011001 111011 000000 001000 001010 011000 010010

y haremos lo mismo con la matriz PE0

100000 000000 000000 000001 010010	100011 110010 101010

Y haremos un calculo XOR bit a bit , lo que nos dejara con lo siguiente:

010000 011001 111011 000001 011010 101001 101010 111000

Una vez hecho ese proceso XOR ahora obtendremos las filas y columnas, Las filas se obtiene de los extremos y las columnas de lo queda en medio quitando los extremos

**Filas:** 00, 01, 11, 01, 00, 11, 10, 10
**Columnas:** 1000, 1100, 1101, 0000, 1101, 0100, 0101, 1100

Una vez obtenidas las filas y las columnas obtendremos las equivalencias, es decir transformar de binario a decimal

Filas: 0, 1, 3, 1, 0, 3, 2, 2 

Columnas: 8, 12, 13, 0, 13, 4, 5, 12

Bien ahora con esto deberemos pasarlo por los S - BOXES que son 8 S - Boxes  1 para cada fila y columna

| SBOX1 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 14 | 4 | 13 | 1 | 2 | 15 | 11 | 8 | 3 | 10 | 6 | 12 | 5 | 9 | 0 | 7 |
| 1 | 0 | 15 | 7 | 4 | 14 | 2 | 13 | 1 | 10 | 6 | 12 | 11 | 9 | 5 | 3 | 8 |
| 2 | 4 | 1 | 14 | 8 | 13 | 6 | 2 | 11 | 15 | 12 | 9 | 7 | 3 | 10 | 5 | 0 |
| 3 | 15 | 12 | 8 | 2 | 4 | 9 | 1 | 7 | 5 | 11 | 3 | 14 | 10 | 0 | 6 | 13 |

| SBOX2 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 15 | 1 | 8 | 14 | 6 | 11 | 3 | 4 | 9 | 7 | 2 | 13 | 12 | 0 | 5 | 10 |
| 1 | 3 | 13 | 4 | 7 | 15 | 2 | 8 | 14 | 12 | 0 | 1 | 10 | 6 | 9 | 11 | 5 |
| 2 | 0 | 14 | 7 | 11 | 10 | 4 | 13 | 1 | 5 | 8 | 12 | 6 | 9 | 3 | 2 | 15 |
| 3 | 13 | 8 | 10 | 1 | 3 | 15 | 4 | 2 | 11 | 6 | 7 | 12 | 0 | 5 | 14 | 9 |

| SBOX3 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 10 | 0 | 9 | 14 | 6 | 3 | 15 | 5 | 1 | 13 | 12 | 7 | 11 | 4 | 2 | 8 |
| 1 | 13 | 7 | 0 | 9 | 3 | 4 | 6 | 10 | 2 | 8 | 5 | 14 | 12 | 11 | 15 | 1 |
| 2 | 13 | 6 | 4 | 9 | 8 | 15 | 3 | 0 | 11 | 1 | 2 | 12 | 5 | 10 | 14 | 7 |
| 3 | 1 | 10 | 13 | 0 | 6 | 9 | 8 | 7 | 4 | 15 | 14 | 3 | 11 | 5 | 2 | 12 |

| SBOX4 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 7 | 13 | 14 | 3 | 0 | 6 | 9 | 10 | 1 | 2 | 8 | 5 | 11 | 12 | 4 | 15 |
| 1 | 13 | 8 | 11 | 5 | 6 | 15 | 0 | 3 | 4 | 7 | 2 | 12 | 1 | 10 | 14 | 9 |
| 2 | 10 | 6 | 9 | 0 | 12 | 11 | 7 | 13 | 15 | 1 | 3 | 14 | 5 | 2 | 8 | 4 |
| 3 | 3 | 15 | 0 | 6 | 10 | 1 | 13 | 8 | 9 | 4 | 5 | 11 | 12 | 7 | 2 | 14 |

| SBOX5 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 2 | 12 | 4 | 1 | 7 | 10 | 11 | 6 | 8 | 5 | 3 | 15 | 13 | 0 | 14 | 9 |
| 1 | 14 | 11 | 2 | 12 | 4 | 7 | 13 | 1 | 5 | 0 | 15 | 10 | 3 | 9 | 8 | 6 |
| 2 | 4 | 2 | 1 | 11 | 10 | 13 | 7 | 8 | 15 | 9 | 12 | 5 | 6 | 3 | 0 | 14 |
| 3 | 11 | 8 | 12 | 7 | 1 | 14 | 2 | 13 | 6 | 15 | 0 | 9 | 10 | 4 | 5 | 3 |

| SBOX6 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 12 | 1 | 10 | 15 | 9 | 2 | 6 | 8 | 0 | 13 | 3 | 4 | 14 | 7 | 5 | 11 |
| 1 | 10 | 15 | 4 | 2 | 7 | 12 | 9 | 5 | 6 | 1 | 13 | 14 | 0 | 11 | 3 | 8 |
| 2 | 9 | 14 | 15 | 5 | 2 | 8 | 12 | 3 | 7 | 0 | 4 | 10 | 1 | 13 | 11 | 6 |
| 3 | 4 | 3 | 2 | 12 | 9 | 5 | 15 | 10 | 11 | 14 | 1 | 7 | 6 | 0 | 8 | 13 |

| SBOX7 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 4 | 11 | 2 | 14 | 15 | 0 | 8 | 13 | 3 | 12 | 9 | 7 | 5 | 10 | 6 | 1 |
| 1 | 13 | 0 | 11 | 7 | 4 | 9 | 1 | 10 | 14 | 3 | 5 | 12 | 2 | 15 | 8 | 6 |
| 2 | 1 | 4 | 11 | 13 | 12 | 3 | 7 | 14 | 10 | 15 | 6 | 8 | 0 | 5 | 9 | 2 |
| 3 | 6 | 11 | 13 | 8 | 1 | 4 | 10 | 7 | 9 | 5 | 0 | 15 | 14 | 2 | 3 | 12 |

| SBOX8 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 13 | 2 | 8 | 4 | 6 | 15 | 11 | 1 | 10 | 9 | 3 | 14 | 5 | 0 | 12 | 7 |
| 1 | 1 | 15 | 13 | 8 | 10 | 3 | 7 | 4 | 12 | 5 | 6 | 11 | 0 | 14 | 9 | 2 |
| 2 | 7 | 11 | 4 | 1 | 9 | 12 | 14 | 2 | 0 | 6 | 10 | 13 | 15 | 3 | 5 | 8 |
| 3 | 2 | 1 | 14 | 7 | 4 | 10 | 8 | 13 | 15 | 12 | 9 | 0 | 3 | 5 | 6 | 11 |

Una vez pasado por cada S-BOX nos queda lo siguiente: 

- **S1[0][8] = 3**
- **S2[1][12] = 6**
- **S3[3][13] = 5**
- **S4[1][0] = 13**
- **S5[0][13] = 0**
- **S6[3][4] = 10**
- **S7[2][5] = 3**
- **S8[2][12] = 15**

Nota: si el usuario no ingresa justamente 8 caracteres entonces usa **null bytes (`0x00`)** como padding