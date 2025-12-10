// Registro de actividades con manejo de errores
// Escribe una función registrarActividad(actividad) que reciba un objeto que debe contener
// {nombre, fecha}.
// • Usa un try...catch para validar que ambas propiedades existan.
// • Si falta alguna, lanza un error indicando que la actividad no es válida.
// • Si todo está correcto, muestra un mensaje confirmando el registro.

//  Implementación de la función registrarActividad
function registrarActividad(actividad) {
    // Validación y registro de la actividad
    //  el try...catch para manejar errores
    try {
        const { nombre, fecha } = actividad;
        if (!nombre || !fecha) {
            throw new Error('La actividad no es válida. Debe contener nombre y fecha.');
        }
        console.log(`Actividad "${nombre}" registrada para la fecha ${fecha}.`);
    } catch (error) {
        console.error(error.message);
    }
}

module.exports = { registrarActividad };

