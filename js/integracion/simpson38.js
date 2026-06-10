import {

    evaluarFuncion,
    mostrarResultado,
    mostrarError,
    redondear,
    esNumero

}
from "../utils.js";

export function resolverSimpson38(){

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

   const resultadoDiv = document.getElementById("resultadoSimpson38");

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

    if(n % 3 !== 0){

        mostrarError(
            resultadoDiv,
            "Simpson 3/8 requiere múltiplos de 3."
        );

        return;

    }

    try{

        const h = (b - a) / n;

        let suma3 = 0;
        let suma2 = 0;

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

            if(i % 3 === 0){

                suma2 += fx;

            }else{

                suma3 += fx;

            }

        }

        const fa =
        evaluarFuncion(funcion, a);

        const fb =
        evaluarFuncion(funcion, b);

        const resultado =

        (3 * h / 8) *

        (
            fa +
            3 * suma3 +
            2 * suma2 +
            fb
        );

        mostrarResultado(

            resultadoDiv,

            "Método Simpson 3/8",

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