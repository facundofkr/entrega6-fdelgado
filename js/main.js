// Arreglo base de estudiantes evaluados
const estudiantesEvaluados = ["Ana", "Bruno", "Carla", "Diego", "Elena"];

// Definición de la clase Estudiante
class Estudiante {
    constructor(id, nombre, materia, cantidadExamenes, sumaNotas) {
        this.id = id;
        this.nombre = nombre;
        this.materia = materia;
        this.cantidadExamenes = cantidadExamenes;
        this.sumaNotas = sumaNotas;
        this.promedio = 0;
        this.condicion = "Sin evaluar";
    }

    calcularEvaluacion() {
        this.promedio = calcularPromedio(this.sumaNotas, this.cantidadExamenes);
        this.condicion = evaluarCondicion(this.promedio);
    }

    agregarExamenes(cantidadNueva, sumaNueva) {
        this.cantidadExamenes += cantidadNueva;
        this.sumaNotas += sumaNueva;
        this.calcularEvaluacion();
    }

    obtenerResumen() {
        return (
            "ID: " + this.id +
            " | Estudiante: " + this.nombre +
            " | Materia: " + this.materia +
            " | Exámenes: " + this.cantidadExamenes +
            " | Promedio: " + this.promedio.toFixed(2) +
            " | Condición: " + this.condicion
        );
    }
}

// Funciones auxiliares, validaciones y cálculos
function pedirNumeroValido(mensaje, minimo, maximo) {
    let datoValido = false;
    let numero = 0;

    while (!datoValido) {
        const entrada = prompt(mensaje);

        if (entrada === null) {
            return null;
        }

        numero = Number(entrada.trim());

        if (entrada.trim() === "" || isNaN(numero)) {
            alert("Error: solo se permiten números. No ingreses letras ni campos vacíos.");
        } else if (numero % 1 !== 0 || numero < minimo || numero > maximo) {
            alert("Error: ingresá un número entero entre " + minimo + " y " + maximo + ".");
        } else {
            datoValido = true;
        }
    }

    return numero;
}

function obtenerMateria(opcionMateria) {
    let materia = "";

    switch (opcionMateria) {
        case 1:
            materia = "Matemática";
            break;
        case 2:
            materia = "Programación";
            break;
        case 3:
            materia = "Historia";
            break;
        case 4:
            materia = "Inglés";
            break;
        default:
            materia = "Materia general";
            break;
    }

    return materia;
}

const calcularPromedio = (sumaTotal, cantidad) => sumaTotal / cantidad;

const evaluarCondicion = (promedio) => {
    if (promedio >= 7) {
        return "Promocionado";
    } else if (promedio >= 4) {
        return "Aprobado (rinde final)";
    } else {
        return "Desaprobado";
    }
};

const cargarNotas = (nombreEstudiante, materia, cantidadExamenes) => {
    let sumaNotas = 0;
    let cargaCancelada = false;

    for (let i = 1; i <= cantidadExamenes && !cargaCancelada; i++) {
        const nota = pedirNumeroValido(
            "Nota del examen #" + i + " de " + materia + " para " + nombreEstudiante + " (1 a 10):",
            1,
            10
        );

        if (nota === null) {
            cargaCancelada = true;
        } else {
            sumaNotas += nota;
        }
    }

    if (cargaCancelada) {
        return null;
    }

    return sumaNotas;
};

const mostrarMensaje = (textoAlerta, textoConsola) => {
    alert(textoAlerta);
    console.log(textoConsola);
};

// Métodos de orden superior aplicados sobre el array de objetos
const buscarEstudianteObjeto = (listaObjetos, nombreBuscado) =>
    listaObjetos.find((estudiante) => estudiante.nombre.toLowerCase() === nombreBuscado.toLowerCase()) || null;

function listarEstudiantes(listaNombres, listaObjetos) {
    let detalle = "HISTORIAL DE ESTUDIANTES EVALUADOS:\n";

    if (listaNombres.length === 0) {
        detalle = "No hay estudiantes registrados.\n";
    } else {
        for (const estudiante of listaNombres) {
            detalle += "Estudiante: " + estudiante + "\n";
        }
        detalle += "Total registrados: " + listaNombres.length + "\n";
    }

    detalle += "\nOBJETOS INSTANCIADOS (CLASE ESTUDIANTE):\n";
    listaObjetos.forEach((objetoEstudiante) => {
        detalle += objetoEstudiante.obtenerResumen() + "\n";
    });

    console.log(detalle);
}

function mostrarBoletin(estudiante, estadoRegistro, estudianteEliminado) {
    const { id, nombre, materia, cantidadExamenes, promedio, condicion } = estudiante;

    const textoAlerta =
        "BOLETÍN DE CALIFICACIONES\nID: " + id +
        "\nEstudiante: " + nombre +
        "\nMateria: " + materia +
        "\nExámenes evaluados: " + cantidadExamenes +
        "\nPromedio final: " + promedio.toFixed(2) +
        "\nCondición: " + condicion;

    const textoConsola =
        estudiante.obtenerResumen() +
        " | Registro: " + estadoRegistro +
        " | Eliminado con pop: " + estudianteEliminado;

    mostrarMensaje(textoAlerta, textoConsola);
}

function consultarEstudiante(listaObjetos) {
    const entrada = prompt("BUSCAR ESTUDIANTE (find)\nIngresá el nombre o el ID del estudiante:");

    if (entrada === null) {
        alert("Búsqueda cancelada.");
        return;
    }

    const consulta = entrada.trim();

    if (consulta === "") {
        alert("Error: debés ingresar un nombre o un ID válido.");
        return;
    }

    const idBuscado = Number(consulta);
    const encontrado = listaObjetos.find(
        (estudiante) =>
            estudiante.nombre.toLowerCase() === consulta.toLowerCase() ||
            (!isNaN(idBuscado) && estudiante.id === idBuscado)
    );

    if (encontrado !== undefined) {
        mostrarMensaje(
            "ESTUDIANTE ENCONTRADO:\n" + encontrado.obtenerResumen(),
            "Búsqueda (find) | " + encontrado.obtenerResumen()
        );
    } else {
        mostrarMensaje(
            "No se encontró ningún estudiante con: " + consulta,
            "Búsqueda (find) | Sin resultados para: " + consulta
        );
    }
}

function filtrarEstudiantesPorPromedio(listaObjetos) {
    const promedioMinimo = pedirNumeroValido(
        "FILTRAR ESTUDIANTES (some + filter + map)\nIngresá el promedio mínimo a consultar (1 a 10):",
        1,
        10
    );

    if (promedioMinimo === null) {
        alert("Filtro cancelado.");
        return;
    }

    const hayResultados = listaObjetos.some((estudiante) => estudiante.promedio >= promedioMinimo);

    if (!hayResultados) {
        mostrarMensaje(
            "Ningún estudiante alcanza un promedio mínimo de " + promedioMinimo + ".",
            "Filtro (some/filter) | Sin coincidencias para promedio >= " + promedioMinimo
        );
        return;
    }

    const estudiantesFiltrados = listaObjetos.filter((estudiante) => estudiante.promedio >= promedioMinimo);
    const resumenesFiltrados = estudiantesFiltrados.map((estudiante) => estudiante.obtenerResumen());

    const reporte =
        "ESTUDIANTES CON PROMEDIO >= " + promedioMinimo + " (" + estudiantesFiltrados.length + "):\n" +
        resumenesFiltrados.join("\n");

    mostrarMensaje(reporte, reporte);
}

function mostrarEstadisticasCurso(listaObjetos) {
    const totalExamenes = listaObjetos.reduce((acumulador, estudiante) => acumulador + estudiante.cantidadExamenes, 0);
    const sumaPromedios = listaObjetos.reduce((acumulador, estudiante) => acumulador + estudiante.promedio, 0);
    const promedioGeneral = calcularPromedio(sumaPromedios, listaObjetos.length);
    const promocionados = listaObjetos.filter((estudiante) => estudiante.condicion === "Promocionado");
    const listadoCorto = listaObjetos.map(
        (estudiante) => estudiante.nombre + " (" + estudiante.promedio.toFixed(2) + ")"
    );

    const reporte =
        "ESTADÍSTICAS GENERALES DEL CURSO (reduce + filter + map)\n" +
        "Total de estudiantes: " + listaObjetos.length + "\n" +
        "Total de exámenes evaluados: " + totalExamenes + "\n" +
        "Promedio general del curso: " + promedioGeneral.toFixed(2) + "\n" +
        "Promocionados: " + promocionados.length + "\n" +
        "Detalle: " + listadoCorto.join(" | ");

    mostrarMensaje(reporte, reporte);
}

// Instanciación inicial de objetos con new y spread operator
const estudianteUno = new Estudiante(1, "Ana", "Matemática", 2, 16);
const estudianteDos = new Estudiante(2, "Bruno", "Programación", 2, 11);
const estudianteTres = new Estudiante(3, "Carla", "Historia", 2, 6);

estudianteUno.calcularEvaluacion();
estudianteDos.calcularEvaluacion();
estudianteTres.calcularEvaluacion();

const registrosIniciales = [estudianteUno, estudianteDos, estudianteTres];
const estudiantesObjetos = [...registrosIniciales];
let proximoId = estudiantesObjetos.length + 1;

listarEstudiantes(estudiantesEvaluados, estudiantesObjetos);

// Flujo de evaluación de estudiantes
function evaluarEstudiante() {
    const nombresActuales = estudiantesObjetos.map((estudiante) => estudiante.nombre).join(", ");
    const nombreIngresado = prompt(
        "SIMULADOR DE CALIFICACIONES\nObjetos cargados: " + nombresActuales +
        "\nIngresá el nombre del estudiante (existente para sumar exámenes o uno nuevo):"
    );

    if (nombreIngresado === null) {
        alert("Carga cancelada.");
        return;
    }

    const nombreEstudiante = nombreIngresado.trim();

    if (nombreEstudiante === "") {
        alert("Error: debés ingresar un nombre válido.");
        return;
    }

    const estudianteExistente = buscarEstudianteObjeto(estudiantesObjetos, nombreEstudiante);
    let estudianteActual = null;

    if (estudianteExistente !== null) {
        const examenesNuevos = pedirNumeroValido(
            estudianteExistente.nombre + " ya cursa " + estudianteExistente.materia +
            " (Promedio actual: " + estudianteExistente.promedio.toFixed(2) + ")." +
            "\n¿Cuántos exámenes nuevos querés sumar? (1 a 10):",
            1,
            10
        );

        if (examenesNuevos === null) {
            alert("Carga cancelada.");
            return;
        }

        const sumaNueva = cargarNotas(estudianteExistente.nombre, estudianteExistente.materia, examenesNuevos);

        if (sumaNueva === null) {
            alert("Carga de notas cancelada.");
            return;
        }

        estudianteExistente.agregarExamenes(examenesNuevos, sumaNueva);
        estudianteActual = estudianteExistente;
    } else {
        const opcionMateria = pedirNumeroValido(
            "Elegí la materia para " + nombreEstudiante + ":\n1 - Matemática\n2 - Programación\n3 - Historia\n4 - Inglés",
            1,
            4
        );

        if (opcionMateria === null) {
            alert("Carga cancelada.");
            return;
        }

        const materia = obtenerMateria(opcionMateria);

        const cantidadExamenes = pedirNumeroValido(
            "¿Cuántos exámenes rindió " + nombreEstudiante + " en " + materia + "? (1 a 10):",
            1,
            10
        );

        if (cantidadExamenes === null) {
            alert("Carga cancelada.");
            return;
        }

        const sumaNotas = cargarNotas(nombreEstudiante, materia, cantidadExamenes);

        if (sumaNotas === null) {
            alert("Carga de notas cancelada.");
            return;
        }

        const nuevoEstudiante = new Estudiante(proximoId, nombreEstudiante, materia, cantidadExamenes, sumaNotas);
        nuevoEstudiante.calcularEvaluacion();
        proximoId++;

        estudiantesObjetos.push(nuevoEstudiante);
        estudianteActual = nuevoEstudiante;
    }

    let estadoRegistro = "Nuevo ingreso";
    if (estudiantesEvaluados.includes(estudianteActual.nombre)) {
        const indiceExistente = estudiantesEvaluados.indexOf(estudianteActual.nombre);
        estadoRegistro = "Ya figuraba en posición " + indiceExistente;
    }

    estudiantesEvaluados.unshift(estudianteActual.nombre);
    const estudianteEliminado = estudiantesEvaluados.pop();

    estudiantesEvaluados.splice(
        0,
        1,
        estudianteActual.nombre + " - " + estudianteActual.materia + " (" + estudianteActual.condicion + ")"
    );

    mostrarBoletin(estudianteActual, estadoRegistro, estudianteEliminado);
    listarEstudiantes(estudiantesEvaluados, estudiantesObjetos);
}

// Menú principal del simulador
function ejecutarMenu() {
    const opcion = pedirNumeroValido(
        "SIMULADOR DE CALIFICACIONES\nElegí una opción:\n" +
        "1 - Evaluar estudiante (nuevo o sumar exámenes)\n" +
        "2 - Buscar estudiante por nombre o ID\n" +
        "3 - Filtrar estudiantes por promedio mínimo\n" +
        "4 - Ver estadísticas generales del curso\n" +
        "5 - Salir",
        1,
        5
    );

    if (opcion === null) {
        alert("Simulador cancelado.");
        return false;
    }

    switch (opcion) {
        case 1:
            evaluarEstudiante();
            return true;
        case 2:
            consultarEstudiante(estudiantesObjetos);
            return true;
        case 3:
            filtrarEstudiantesPorPromedio(estudiantesObjetos);
            return true;
        case 4:
            mostrarEstadisticasCurso(estudiantesObjetos);
            return true;
        case 5:
            alert("Fin del simulador de calificaciones.");
            return false;
        default:
            alert("Opción no válida.");
            return true;
    }
}

// Ejecución del simulador
let seguirEnSimulador = true;

do {
    seguirEnSimulador = ejecutarMenu();
} while (seguirEnSimulador);