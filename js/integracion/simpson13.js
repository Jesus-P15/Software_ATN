import {

    evaluarFuncion,
    mostrarResultado,
    mostrarError,
    redondear,
    esNumero

}
from "../utils.js";

export function resolverSimpson13(){

    const funcion =
    document.getElementById(
        "funcionIntegracion"
    ).value;

    const a = parseFloat(
        document.getElementById("a").value
    );

    const b = parseFloat(
        document.getElementById("b").value
    );

    const n = parseInt(
        document.getElementById("n").value
    );

    const resultadoDiv = document.getElementById("resultadoSimpson13");

    // =========================
    // VALIDACIONES
    // =========================

    if(
        !funcion ||
        !esNumero(a) ||
        !esNumero(b) ||
        !esNumero(n)
    ){

        mostrarError(
            resultadoDiv,
            "Complete todos los campos."
        );

        return;

    }

    if(n % 2 !== 0){

        mostrarError(
            resultadoDiv,
            "Simpson 1/3 requiere n PAR."
        );

        return;

    }

    try{

        const h = (b - a) / n;

        let sumaPar = 0;
        let sumaImpar = 0;

        let tabla = "";

        for(let i = 1; i < n; i++){

            const x = a + i * h;

            const fx =
            evaluarFuncion(funcion, x);

            tabla += `
            
                <tr>
                    <td>${i}</td>
                    <td>${redondear(x)}</td>
                    <td>${redondear(fx)}</td>
                </tr>

            `;

            if(i % 2 === 0){

                sumaPar += fx;

            }else{

                sumaImpar += fx;

            }

        }

        const fa =
        evaluarFuncion(funcion, a);

        const fb =
        evaluarFuncion(funcion, b);

        const resultado =

        (h / 3) *

        (
            fa +
            4 * sumaImpar +
            2 * sumaPar +
            fb
        );

        mostrarResultado(

            resultadoDiv,

            "Método Simpson 1/3",

            `

            <p>
                <strong>h:</strong>
                ${redondear(h)}
            </p>

            <p>
                <strong>Resultado:</strong>
                ${redondear(resultado)}
            </p>

            <br>

            <table border="1"
            cellpadding="10">

                <tr>
                    <th>i</th>
                    <th>x</th>
                    <th>f(x)</th>
                </tr>

                ${tabla}

            </table>

            `

        );

    }catch(error){

        mostrarError(
            resultadoDiv,
            error.message
        );

    }

}