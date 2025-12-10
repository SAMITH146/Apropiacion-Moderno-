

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


function actualizarNotas(estudiante, ...nuevasNotas) {
    // Combina las notas anteriores con las nuevas usando spread
    const todasLasNotas = [...estudiante.notas, ...nuevasNotas];
    // Devuelve un nuevo objeto con las notas actualizadas
    return {
        ...estudiante,
        notas: todasLasNotas
    };
}
module.exports = { actualizarNotas };
