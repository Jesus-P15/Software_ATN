import {

    evaluarFuncion,
    esNumero,
    mostrarResultado,
    mostrarError,
    redondear

}
from "../utils.js";

export function resolverTrapecio(){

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

   const resultadoDiv = document.getElementById("resultadoTrapecio");

    // ==========================
    // VALIDACIONES
    // ==========================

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

    if(n <= 0){

        mostrarError(
            resultadoDiv,
            "n debe ser mayor que cero."
        );

        return;

    }

    try{

        const h = (b - a) / n;

        let suma = 0;

        let tabla = "";

        for(let i = 1; i < n; i++){

            const x = a + i * h;

            const fx =
            evaluarFuncion(funcion, x);

            suma += fx;

            tabla += `
            
                <tr>
                    <td>${i}</td>
                    <td>${redondear(x)}</td>
                    <td>${redondear(fx)}</td>
                </tr>

            `;

        }

        const fa =
        evaluarFuncion(funcion, a);

        const fb =
        evaluarFuncion(funcion, b);

        const resultado =
        (h / 2) *
        (
            fa +
            2 * suma +
            fb
        );

        mostrarResultado(

            resultadoDiv,

            "Método del Trapecio",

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