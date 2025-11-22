const gestorTareas=function(){
    let registro={};

    return{
        agregarTarea:function(nombre,estado){
            registro[nombre]=estado || 'Pendiente';
        },

        mostrarTareas:function(){
            let array=Object.entries(registro);
            console.log('\nListado de tareas:')
            for (let [nombre,estado] of array){
                console.log(`Tarea: '${nombre}' - Estado: '${estado}'.`)
            }
            if (array.length===0){
                console.log('No hay tareas registradas.')
            }
        },

        filtrarEstado:function(comparador){
            let array=Object.entries(registro);
            console.log('\nFiltro de estado:');
            let aux=true;
            for (let[nombre,estado] of array){
                if (estado===comparador){
                    console.log(`La tarea '${nombre}' tiene un estado '${estado}'.`);
                    aux=false;
                }
            }
            if (aux===true){
                console.log('El estado ingresado no es válido.');
            }
        },

        marcarCompletada: function(comparador){
            let array=Object.keys(registro);
            let aux=true;
            for (let nombre of array){
                if (nombre===comparador){
                    registro[nombre]='Finalizado';
                    console.log(`La tarea '${nombre}' ha sido marcada como finalizada.`);
                    aux=false;
                    break;
                }
            }
            if (aux===true){
                console.log(`La tarea '${comparador}' no está registrada`);
            }
        },

        obtenerEstadisticas:()=>{
            let array=Object.entries(registro);
            let numeroTareas=array.length;
            console.log(`Hay ${numeroTareas} tareas registradas.`)
        }
    }
};

let tareas=gestorTareas();
tareas.agregarTarea('Elpepe','Pendiente',)
tareas.mostrarTareas();
tareas.filtrarEstado('Pendiente');
tareas.marcarCompletada('Elpepexd');
tareas.obtenerEstadisticas();