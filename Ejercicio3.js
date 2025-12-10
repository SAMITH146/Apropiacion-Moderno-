// Registro de actividades con manejo de errores
// Escribe una función registrarActividad(actividad) que reciba un objeto que debe contener
// {nombre, fecha}.
// • Usa un try...catch para validar que ambas propiedades existan.
// • Si falta alguna, lanza un error indicando que la actividad no es válida.
// • Si todo está correcto, muestra un mensaje confirmando el registro.

import { registrarActividad } from './funciones/registrarActividad.js';

// Ejemplos de uso:
registrarActividad({ nombre: "Reunión de equipo", fecha: "2024-07-01" });
// Debería mostrar: Actividad "Reunión de equipo" registrada para la fecha 2024-07-01.
registrarActividad({ nombre: "Revisión de proyecto" });
// Debería mostrar un error: La actividad no es válida. Debe contener nombre y fecha.
registrarActividad({ fecha: "2024-07-02" });
// Debería mostrar un error: La actividad no es válida. Debe contener nombre y fecha.
registrarActividad({ nombre: "Planificación", fecha: "2024-07-03" });
// Debería mostrar: Actividad "Planificación" registrada para la fecha 2024-07-03.  

