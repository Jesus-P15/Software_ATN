import {

    evaluarFuncion,
    mostrarResultado,
    mostrarError,
    redondear

}
from "../utils.js";

export function resolverSegunda(){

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

    const resultadoDiv = document.getElementById("resultadoSegunda");

    try{

        const resultado =

        (
            evaluarFuncion(funcion, x + h)
            -
            2 *
            evaluarFuncion(funcion, x)
            +
            evaluarFuncion(funcion, x - h)
        )
        / (h * h);

        mostrarResultado(

            resultadoDiv,

            "Segunda Derivada",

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