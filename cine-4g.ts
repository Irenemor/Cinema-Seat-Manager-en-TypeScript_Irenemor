// ============================================================
// Gestor de reservas de asientos de un cine
// Punto de partida: la sala de la imagen del ejercicio.
// Solo se usa un arreglo bidimensional: 0 = libre, 1 = ocupado
// Filas y columnas se numeran desde 0, igual que en la imagen.
// Sin objetos ni clases.
// ============================================================

const FILAS = 8;
const COLUMNAS = 10;

// Estado de la sala tal y como aparece en la imagen (0 = L, 1 = X)
const DISTRIBUCION_INICIAL: number[][] = [
  [0, 1, 0, 0, 1, 1, 0, 0, 1, 0],
  [1, 0, 0, 1, 0, 0, 1, 1, 0, 1],
  [0, 0, 1, 0, 1, 0, 0, 0, 1, 0],
  [0, 1, 0, 0, 0, 1, 1, 0, 0, 1],
  [1, 0, 0, 1, 1, 0, 0, 1, 0, 0],
  [0, 0, 1, 0, 0, 1, 0, 0, 1, 1],
  [0, 1, 0, 0, 1, 0, 1, 0, 0, 0],
  [1, 0, 0, 1, 0, 0, 0, 1, 1, 0],
];


// 1a. Crea una sala vacía de filas x columnas (todo a 0).
// La usamos para los escenarios de prueba.

function crearSalaVacia(filas: number, columnas: number): number[][] {
  const sala: number[][] = [];
  for (let i = 0; i < filas; i++) {
    const fila: number[] = [];
    for (let j = 0; j < columnas; j++) {
      fila.push(0);
    }
    sala.push(fila);
  }
  return sala;
}


// 1b. Inicializa la sala de 8 x 10 con el estado de la imagen.
// Copia valor a valor para no modificar la distribución original al reservar.

function inicializarSala(): number[][] {
  const sala = crearSalaVacia(FILAS, COLUMNAS);
  for (let f = 0; f < FILAS; f++) {
    for (let c = 0; c < COLUMNAS; c++) {
      sala[f][c] = DISTRIBUCION_INICIAL[f][c];
    }
  }
  return sala;
}


// 2. Muestra la sala en consola.
// X = ocupado, L = libre, con números de fila y columna.

function mostrarSala(sala: number[][]): void {
  // Cabecera con los números de columna
  let cabecera = "         ";
  for (let c = 0; c < sala[0].length; c++) {
    cabecera += String(c).padStart(3, " ");
  }
  console.log(cabecera);
  console.log("         " + "---".repeat(sala[0].length));

  // Una línea por fila, con su número al principio
  for (let f = 0; f < sala.length; f++) {
    let linea = "Fila " + String(f).padStart(2, " ") + "  |";
    for (let c = 0; c < sala[f].length; c++) {
      const simbolo = sala[f][c] === 1 ? "X" : "L";
      linea += "  " + simbolo;
    }
    console.log(linea);
  }
}


// 3. Reserva un asiento (fila y columna desde 0).
// Valida que exista y que no esté ocupado.
// Devuelve un mensaje indicando si tuvo éxito o falló.

function reservarAsiento(sala: number[][], fila: number, columna: number): string {
  // Validar que la posición existe en la sala
  if (fila < 0 || fila >= sala.length || columna < 0 || columna >= sala[0].length) {
    return `❌ Error: el asiento (fila ${fila}, columna ${columna}) no existe en la sala.`;
  }

  if (sala[fila][columna] === 1) {
    return `❌ El asiento (fila ${fila}, columna ${columna}) ya está ocupado.`;
  } else {
    sala[fila][columna] = 1;
    return `✅ Reserva confirmada: asiento (fila ${fila}, columna ${columna}).`;
  }
}


// 4. Cuenta los asientos de toda la sala.
// Devuelve un arreglo: [ocupados, disponibles]

function contarAsientos(sala: number[][]): number[] {
  let ocupados = 0;
  let disponibles = 0;

  for (let f = 0; f < sala.length; f++) {
    for (let c = 0; c < sala[f].length; c++) {
      if (sala[f][c] === 1) {
        ocupados++;
      } else {
        disponibles++;
      }
    }
  }
  return [ocupados, disponibles];
}


// 5. (Avanzado) Busca el primer par de asientos libres contiguos en horizontal (misma fila, columnas vecinas).
// Recorre fila por fila, de izquierda a derecha.
// Devuelve [[fila, col], [fila, col]] o null si no hay.

function buscarAsientosContiguos(sala: number[][]): number[][] | null {
  for (let f = 0; f < sala.length; f++) {
    // Llegamos hasta length - 1 porque comparamos con el siguiente
    for (let c = 0; c < sala[f].length - 1; c++) {
      if (sala[f][c] === 0 && sala[f][c + 1] === 0) {
        return [
          [f, c],
          [f, c + 1],
        ];
      }
    }
  }
  return null;
}


// Funciones auxiliares de salida por consola
// Imprime el resumen de ocupación

function mostrarResumen(sala: number[][]): void {
  const [ocupados, disponibles] = contarAsientos(sala);
  console.log(`📊 Ocupados: ${ocupados} | Disponibles: ${disponibles}`);
}

// Busca y muestra el resultado de los asientos contiguos
function mostrarContiguos(sala: number[][]): void {
  const par = buscarAsientosContiguos(sala);
  if (par === null) {
    console.log("🔎 No hay dos asientos contiguos disponibles.");
  } else {
    console.log(
      `🔎 Asientos contiguos encontrados: (fila ${par[0][0]}, columna ${par[0][1]}) y ` +
        `(fila ${par[1][0]}, columna ${par[1][1]})`
    );
  }
}

function titulo(texto: string): void {
  console.log("\n" + "=".repeat(50));
  console.log(texto);
  console.log("=".repeat(50));
}


// PRUEBAS

// Escenario 1 (punto de partida): la sala de la imagen
titulo("ESCENARIO 1: Sala de la imagen (parcialmente ocupada)");
const salaImagen = inicializarSala();
mostrarSala(salaImagen);
mostrarResumen(salaImagen);
mostrarContiguos(salaImagen);

// Escenario 2: reservas sobre la sala de la imagen
titulo("ESCENARIO 2: Reservas sobre la sala de la imagen");
console.log(reservarAsiento(salaImagen, 0, 2)); // libre -> éxito
console.log(reservarAsiento(salaImagen, 0, 3)); // libre -> éxito
console.log(reservarAsiento(salaImagen, 0, 1)); // ocupado -> falla
console.log(reservarAsiento(salaImagen, 8, 0)); // fila inexistente
console.log(reservarAsiento(salaImagen, 2, 10)); // columna inexistente
mostrarSala(salaImagen);
mostrarResumen(salaImagen);
// Tras ocupar (0,2) y (0,3), el primer par libre pasa a ser otro
mostrarContiguos(salaImagen);

// Escenario 3: sala vacía
titulo("ESCENARIO 3: Sala vacía");
const salaVacia = crearSalaVacia(FILAS, COLUMNAS);
mostrarSala(salaVacia);
mostrarResumen(salaVacia);
mostrarContiguos(salaVacia);

// Escenario 4: casi llena, solo asientos sueltos (patrón de tablero)
titulo("ESCENARIO 4: Casi llena, solo asientos sueltos");
const salaSueltos = crearSalaVacia(FILAS, COLUMNAS);
for (let f = 0; f < FILAS; f++) {
  for (let c = 0; c < COLUMNAS; c++) {
    // Se ocupan los asientos con (f + c) impar: los libres quedan alternados
    if ((f + c) % 2 === 1) {
      reservarAsiento(salaSueltos, f, c);
    }
  }
}
mostrarSala(salaSueltos);
mostrarResumen(salaSueltos);
mostrarContiguos(salaSueltos);

// Escenario 5: sala completamente llena
titulo("ESCENARIO 5: Sala llena");
const salaLlena = crearSalaVacia(FILAS, COLUMNAS);
for (let f = 0; f < FILAS; f++) {
  for (let c = 0; c < COLUMNAS; c++) {
    reservarAsiento(salaLlena, f, c);
  }
}
mostrarSala(salaLlena);
mostrarResumen(salaLlena);
console.log(reservarAsiento(salaLlena, 3, 3)); // intento de reserva en sala llena
mostrarContiguos(salaLlena);