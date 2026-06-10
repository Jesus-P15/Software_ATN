// =====================================
// EVALUAR FUNCIÓN
// =====================================

export function evaluarFuncion(funcion, x){

    try{

        return math.evaluate(funcion, { x });

    }catch(error){

        throw new Error(
            "La función ingresada no es válida."
        );

    }

}

// =====================================
// VALIDAR NÚMEROS
// =====================================

export function esNumero(valor){

    return !isNaN(valor) && valor !== "";

}

// =====================================
// MOSTRAR RESULTADOS
// =====================================

export function mostrarResultado(
    elemento,
    titulo,
    contenido
){

    elemento.innerHTML = `
    
        <h3>${titulo}</h3>

        <div>
            ${contenido}
        </div>

    `;

}

// =====================================
// MOSTRAR ERROR
// =====================================

export function mostrarError(
    elemento,
    mensaje
){

    elemento.innerHTML = `
    
        <h3 style="color:#ef4444;">
            Error
        </h3>

        <p>${mensaje}</p>

    `;

}

// =====================================
// REDONDEAR
// =====================================

export function redondear(
    valor,
    decimales = 6
){

    return Number(valor.toFixed(decimales));

}