// Teclado telefónico: cada tecla tiene un grupo fijo de letras
const TECLADO = {
  2: 'abc', 3: 'def', 4: 'ghi', 5: 'jkl',
  6: 'mno', 7: 'pqrs', 8: 'tuv', 9: 'wxyz',
};

// Armamos UNA sola vez un mapa letra {tecla, veces}
// Ej: 'c' -> { tecla: '2', veces: 3 }
const MAPA = {};
for (const [tecla, letras] of Object.entries(TECLADO)) {
  [...letras].forEach((letra, i) => {
    MAPA[letra] = { tecla, veces: i + 1 }; // posición en el grupo = pulsaciones
  });
}

function calcularPulsaciones(palabra) {
  const secuencia = [];
  let total = 0;

  // Recorremos letra por letra, así las repetidas (RR) se procesan cada una
  for (const letra of palabra.toLowerCase()) {
    const info = MAPA[letra];
    if (!info) throw new Error(`Carácter no válido: "${letra}"`);
    secuencia.push(info.tecla.repeat(info.veces)); // Por ejemplo, para la 'r' -> '777'
    total += info.veces;
  }

  return { secuencia: secuencia.join(' - '), total };
}

const palabra = process.argv[2] || 'perro';
const resultado = calcularPulsaciones(palabra);
console.log(`Palabra: ${palabra.toUpperCase()}`);
console.log(`Secuencia: ${resultado.secuencia}`);
console.log(`Total de pulsaciones: ${resultado.total}`);

module.exports = { calcularPulsaciones };