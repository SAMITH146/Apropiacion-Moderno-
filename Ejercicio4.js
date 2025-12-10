// Crea una función actualizarNotas(estudiante, ...nuevasNotas) que:
// 1. Reciba un objeto como:
// const estudiante = {
// nombre: "Laura",
// notas: [4.0, 3.8]
// };
// 2. Use spread para crear un nuevo arreglo que combine las notas anteriores y las
// nuevas.
// 3. Devuelva un nuevo objeto (no mutar el original).
// 4. Verifica en consola que el objeto inicial no se modificó.

const {actualizarNotas} = require('./funciones/actualizarNotas.js');

// Datos de ejemplo
const estudiante= {
    nombre: "Laura",
    notas: [4.0, 3.8]
};
// Nuevas notas a agregar
const nuevasNotas = [4.5, 3.9, 4.2];
// Actualización de las notas del estudiante
const estudianteActualizado = actualizarNotas(estudiante, ...nuevasNotas);

// Verificación en consola
console.log('Estudiante original:', estudiante);
console.log('Estudiante actualizado:', estudianteActualizado);
