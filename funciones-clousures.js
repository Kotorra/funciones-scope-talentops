/*Ejercicio: Crea un sistema de gestión de tareas (todo list) 
usando closures para mantener el estado privado. 
Implementa funciones para agregar tareas, marcar como completadas, 
filtrar por estado, y obtener estadísticas. 
Usa arrow functions donde sea apropiado y parámetros avanzados.*/

const gestorTareas = function () {
    let registro = {};

    return {
        agregarTarea: function (nombre, estado) {

            let duplicados = false;
            for (let nombreTarea of Object.keys(registro)) {
                if (nombre === nombreTarea) {
                    console.log(`Tarea '${nombre}' ya se encontraba registrada.`);
                    duplicados = true;
                    break;
                }
            }

            if (duplicados === false) {
                let aux = Object.keys(registro).length + 1;
                registro[nombre || `Tarea ${aux}`] = estado || 'Pendiente';
                if (!nombre) {
                    console.log(`Tarea 'Tarea ${aux}' registrada exitosamente.`);
                } else {
                    console.log(`Tarea '${nombre}' registrada exitosamente.`);
                }
            }

        },

        mostrarTareas: function () {
            let array = Object.entries(registro);
            console.log('\nListado de tareas:')
            for (let [nombre, estado] of array) {
                console.log(`Tarea: '${nombre}' - Estado: '${estado}'.`)
            }
            if (array.length === 0) {
                console.log('No hay tareas registradas.')
            }
        },

        filtrarEstado: function (comparador) {
            let array = Object.entries(registro);
            console.log('\nFiltro de estado:');
            let aux = true;
            for (let [nombre, estado] of array) {
                if (estado === comparador) {
                    console.log(`La tarea '${nombre}' tiene un estado '${estado}'.`);
                    aux = false;
                }
            }
            if (aux === true) {
                console.log('El estado ingresado no es válido.');
            }
        },

        marcarCompletada: function (comparador) {
            let array = Object.keys(registro);
            let aux = true;
            console.log('\nMarcar tarea completada')
            for (let nombre of array) {
                if (nombre === comparador) {
                    registro[nombre] = 'Finalizado';
                    console.log(`La tarea '${nombre}' ha sido marcada como finalizada.`);
                    aux = false;
                    break;
                }
            }
            if (aux === true) {
                console.log(`La tarea '${comparador}' no está registrada`);
            }
        },

        obtenerEstadisticas: () => {
            let array = Object.entries(registro);
            let numeroTareas = array.length;
            console.log(`\nHay ${numeroTareas} tareas registradas.`);
            let listaEstados = Object.values(registro);
            let listaEstadosUnicos = [...new Set(listaEstados)];

            let contadorEstados = function (estado, listaEstados) {
                let nEstados = 0;
                for (let item of listaEstados) {
                    if (estado === item) {
                        nEstados++;
                    }
                }
                return nEstados;
            }
            for (let estado of listaEstadosUnicos) {
                let contador = contadorEstados(estado, listaEstados);
                let porcentaje = ((contador / numeroTareas) * 100);
                porcentaje = porcentaje.toFixed(2);
                console.log(`Hay un %${porcentaje} de tareas con estado ${estado}.`)
            }
        }
    }
};

let tareas = gestorTareas();
tareas.agregarTarea('Barrer', 'Pendiente',);
tareas.agregarTarea('Barrer', 'Pendiente',);
tareas.agregarTarea('Cocinar', 'Pendiente',);
tareas.agregarTarea('Lavar', 'Finalizado',);
tareas.agregarTarea('Programar', 'En proceso')
tareas.agregarTarea();
tareas.agregarTarea('', 'Finalizado');
tareas.mostrarTareas();
tareas.filtrarEstado('Pendiente');
tareas.marcarCompletada('Barrer');
tareas.obtenerEstadisticas();