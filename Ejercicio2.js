// Control de inventario con inmutabilidad y spread
// Partiendo del arreglo inicial:
// const inventario = ["cámara", "trípode", "micrófono"];
// Crea una función agregarInventario(lista, nuevoItem) que devuelva una nueva lista sin
// modificar la original y que registre un mensaje indicando cuántos ítems tiene ahora el
// inventario.

const agregarInventario = require('./funciones/agregarInventario.js');
const inventario = ["cámara", "trípode", "micrófono"];
const nuevoItem = "luz LED";
const inventarioActualizado = agregarInventario(inventario, nuevoItem);
console.log(inventarioActualizado);
console.log(inventario);


