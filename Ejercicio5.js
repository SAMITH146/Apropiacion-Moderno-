
const {agregarItems} = require ('./funciones/agregarItems');
const {obtenerinfo} = require ('./funciones/obtenerInfo');
let inventario = [
    { id: 1, nombre: 'Laptop', precio: 1200 }
];
inventario = agregarItems(inventario,
    { id: 2, nombre: 'Mouse', precio: 25 },
    { id: 3, nombre: 'Teclado', precio: 45 }
);

console.log('Inventario actualizado:');
console.log(inventario);

obtenerinfo(inventario[0]);
obtenerinfo({ id: 4, nombre: "USB" });

