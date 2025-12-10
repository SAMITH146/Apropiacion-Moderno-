// 1. Gestión de pedidos con rest y destructuración
// Crea una función procesarPedido(pedido, ...extras) donde pedido es un objeto con {cliente,
// producto, cantidad}.
// • Usa destructuración para obtener sus propiedades.
// • Usa parámetros rest para almacenar los extras del pedido.
// La función debe retornar un objeto final con toda la información consolidada.

const { procesarPedido } = require('./funciones/procesarpedido.js');

const pedido = {
    cliente: 'Juan Pérez',
    producto: 'Laptop',
    cantidad: 2
};
const extras = ['Envío rápido', 'Embalaje de regalo'];

const pedidoFinal = procesarPedido(pedido, ...extras);
console.log(pedidoFinal);

