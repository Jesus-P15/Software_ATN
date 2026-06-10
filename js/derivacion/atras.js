import {

    evaluarFuncion,
    mostrarResultado,
    mostrarError,
    redondear

}
from "../utils.js";

export function resolverAtras(){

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

   const resultadoDiv = document.getElementById("resultadoAtras");

    try{

        const resultado =

        (
            evaluarFuncion(funcion, x)
            -
            evaluarFuncion(funcion, x - h)
        )
        / h;

        mostrarResultado(

            resultadoDiv,

            "Diferencia Hacia Atrás",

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