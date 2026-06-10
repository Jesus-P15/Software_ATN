import {

    evaluarFuncion,
    mostrarResultado,
    mostrarError,
    redondear

}
from "../utils.js";

export function resolverAdelante(){

    const funcion =
    document.getElementById(
        "funcionDerivacion"
    ).value;

    const x = parseFloat(
        document.getElementById("x").value
    );

    const h = parseFloat(
        document.getElementById("h").value
    );

    const resultadoDiv = document.getElementById("resultadoAdelante");

    try{

        const resultado =

        (
            evaluarFuncion(funcion, x + h)
            -
            evaluarFuncion(funcion, x)
        )
        / h;

        mostrarResultado(

            resultadoDiv,

            "Diferencia Hacia Adelante",

            `

            <p>
                <strong>Resultado:</strong>
                ${redondear(resultado)}
            </p>

            `

        );

    }catch(error){

        mostrarError(
            resultadoDiv,
            error.message
        );

    }

}