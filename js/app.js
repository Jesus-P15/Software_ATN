// ===============================
// IMPORTACIONES
// ===============================

import { graficarIntegracion } from "./graficas.js";
import { graficarDerivacion }  from "./graficas.js";

import { resolverTrapecio }   from "./integracion/trapecio.js";
import { resolverSimpson13 }  from "./integracion/simpson13.js";
import { resolverSimpson38 }  from "./integracion/simpson38.js";

import { resolverAdelante }   from "./derivacion/adelante.js";
import { resolverAtras }      from "./derivacion/atras.js";
import { resolverCentral }    from "./derivacion/central.js";
import { resolverSegunda }    from "./derivacion/segunda.js";

// ===============================
// BOTONES INTEGRACIÓN
// ===============================

document.getElementById("btnResolverIntegracion")
    .addEventListener("click", () => {
        resolverTrapecio();
        resolverSimpson13();
        resolverSimpson38();
        document.getElementById("btnGraficaIntegracion").disabled = false;
    });

// ===============================
// BOTONES DERIVACIÓN
// ===============================

document.getElementById("btnResolverDerivacion")
    .addEventListener("click", () => {
        resolverAdelante();
        resolverAtras();
        resolverCentral();
        resolverSegunda();
        document.getElementById("btnGraficaDerivacion").disabled = false;
    });

// ===============================
// BOTONES GRÁFICAS
// ===============================

document.getElementById("btnGraficaIntegracion")
    .addEventListener("click", () => {
        const funcion = document.getElementById("funcionIntegracion").value;
        const a = parseFloat(document.getElementById("a").value);
        const b = parseFloat(document.getElementById("b").value);
        const n = parseInt(document.getElementById("n").value);
        if (!funcion || isNaN(a) || isNaN(b) || isNaN(n)) {
            alert("Completa todos los campos de integración primero.");
            return;
        }
        graficarIntegracion(funcion, a, b, n);
    });

document.getElementById("btnGraficaDerivacion")
    .addEventListener("click", () => {
        const funcion = document.getElementById("funcionDerivacion").value;
        const x = parseFloat(document.getElementById("x").value);
        const h = parseFloat(document.getElementById("h").value);
        if (!funcion || isNaN(x) || isNaN(h)) {
            alert("Completa todos los campos de derivación primero.");
            return;
        }
        graficarDerivacion(funcion, x, h);
    });