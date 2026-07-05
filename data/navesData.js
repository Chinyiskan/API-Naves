// Los datos viven en memoria, en un array normal.
// Cuando el servidor se reinicia, este array vuelve a su estado original —
// eso es justo lo que hace que este ejemplo sea bueno para la demo en vivo:
// si algo sale mal probando, reinicias el servidor y vuelves a empezar limpio.
let naves = [
  { id: 1, nombre: "Halcón de Bit", clase: "Interceptor", integridad: 100 },
  { id: 2, nombre: "Centinela IX",  clase: "Fragata",     integridad: 80  },
];
 
module.exports = naves;