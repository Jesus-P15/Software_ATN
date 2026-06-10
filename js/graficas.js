// ===============================
// GRÁFICAS COMPARATIVAS
// ===============================

import { evaluarFuncion, redondear } from "./utils.js";

// ===============================
// MODAL
// ===============================

function abrirModal(titulo, chartCallback) {
    // Eliminar modal anterior si existe
    const modalAnterior = document.getElementById("modalGrafica");
    if (modalAnterior) modalAnterior.remove();

    const modal = document.createElement("div");
    modal.id = "modalGrafica";
    modal.className = "modal-grafica";

    modal.innerHTML = `
        <div class="modal-contenido">
            <div class="modal-header">
                <h3>${titulo}</h3>
                <button class="modal-cerrar" id="cerrarModal">&times;</button>
            </div>
            <div class="modal-body">
                <canvas id="canvasGrafica"></canvas>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Cerrar con botón
    document.getElementById("cerrarModal").addEventListener("click", () => modal.remove());

    // Cerrar clickando fuera
    modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.remove();
    });

    // Renderizar gráfica después de que el DOM esté listo
    requestAnimationFrame(() => {
        const canvas = document.getElementById("canvasGrafica");
        chartCallback(canvas);
    });
}

// ===============================
// COLORES POR MÉTODO
// ===============================

const COLORES = {
    curva:      { borde: "#94a3b8", fondo: "rgba(148,163,184,0.08)" },
    trapecio:   { borde: "#60a5fa", fondo: "rgba(96,165,250,0.15)" },
    simpson13:  { borde: "#34d399", fondo: "rgba(52,211,153,0.15)" },
    simpson38:  { borde: "#f59e0b", fondo: "rgba(245,158,11,0.15)" },
    adelante:   { borde: "#60a5fa", fondo: "rgba(96,165,250,0.8)"  },
    atras:      { borde: "#34d399", fondo: "rgba(52,211,153,0.8)"  },
    central:    { borde: "#f59e0b", fondo: "rgba(245,158,11,0.8)"  },
    segunda:    { borde: "#f87171", fondo: "rgba(248,113,113,0.8)" },
};

// ===============================
// GENERAR PUNTOS DE LA CURVA
// ===============================

function generarCurva(funcion, desde, hasta, pasos = 200) {
    const labels = [];
    const valores = [];
    const paso = (hasta - desde) / pasos;

    for (let i = 0; i <= pasos; i++) {
        const x = desde + i * paso;
        try {
            const y = evaluarFuncion(funcion, x);
            labels.push(redondear(x, 4));
            valores.push(redondear(y, 6));
        } catch {
            labels.push(redondear(x, 4));
            valores.push(null);
        }
    }

    return { labels, valores };
}

// ===============================
// GRÁFICA — INTEGRACIÓN
// ===============================

export function graficarIntegracion(funcion, a, b, n) {
    abrirModal("Comparación — Integración Numérica", (canvas) => {

        const margen = (b - a) * 0.3;
        const { labels, valores } = generarCurva(funcion, a - margen, b + margen);

        // Calcular área bajo la curva para cada método (puntos representativos)

        // Trapecio
        const puntosTrapecios = [];
        const hT = (b - a) / n;
        for (let i = 0; i <= n; i++) {
            const x = a + i * hT;
            try { puntosTrapecios.push({ x: redondear(x, 4), y: redondear(evaluarFuncion(funcion, x), 6) }); }
            catch { puntosTrapecios.push({ x: redondear(x, 4), y: null }); }
        }

        // Simpson 1/3 (n par)
        const nS13 = n % 2 === 0 ? n : n + 1;
        const puntosSimpson13 = [];
        const hS13 = (b - a) / nS13;
        for (let i = 0; i <= nS13; i++) {
            const x = a + i * hS13;
            try { puntosSimpson13.push({ x: redondear(x, 4), y: redondear(evaluarFuncion(funcion, x), 6) }); }
            catch { puntosSimpson13.push({ x: redondear(x, 4), y: null }); }
        }

        // Simpson 3/8 (n múltiplo de 3)
        const nS38 = Math.round(n / 3) * 3 || 3;
        const puntosSimpson38 = [];
        const hS38 = (b - a) / nS38;
        for (let i = 0; i <= nS38; i++) {
            const x = a + i * hS38;
            try { puntosSimpson38.push({ x: redondear(x, 4), y: redondear(evaluarFuncion(funcion, x), 6) }); }
            catch { puntosSimpson38.push({ x: redondear(x, 4), y: null }); }
        }

        new Chart(canvas, {
            type: "line",
            data: {
                labels,
                datasets: [
                    {
                        label: "f(x)",
                        data: valores,
                        borderColor: COLORES.curva.borde,
                        backgroundColor: COLORES.curva.fondo,
                        borderWidth: 2,
                        pointRadius: 0,
                        fill: false,
                        tension: 0.4,
                        order: 0,
                    },
                    {
                        label: "Trapecio",
                        data: puntosTrapecios.map(p => ({ x: p.x, y: p.y })),
                        borderColor: COLORES.trapecio.borde,
                        backgroundColor: COLORES.trapecio.fondo,
                        borderWidth: 2,
                        pointRadius: 5,
                        pointStyle: "circle",
                        fill: false,
                        showLine: true,
                        tension: 0,
                        order: 1,
                    },
                    {
                        label: `Simpson 1/3 (n=${nS13})`,
                        data: puntosSimpson13.map(p => ({ x: p.x, y: p.y })),
                        borderColor: COLORES.simpson13.borde,
                        backgroundColor: COLORES.simpson13.fondo,
                        borderWidth: 2,
                        pointRadius: 5,
                        pointStyle: "triangle",
                        fill: false,
                        showLine: true,
                        tension: 0,
                        order: 2,
                    },
                    {
                        label: `Simpson 3/8 (n=${nS38})`,
                        data: puntosSimpson38.map(p => ({ x: p.x, y: p.y })),
                        borderColor: COLORES.simpson38.borde,
                        backgroundColor: COLORES.simpson38.fondo,
                        borderWidth: 2,
                        pointRadius: 5,
                        pointStyle: "rectRot",
                        fill: false,
                        showLine: true,
                        tension: 0,
                        order: 3,
                    },
                ],
            },
            options: {
                responsive: true,
                interaction: { mode: "nearest", intersect: false },
                plugins: {
                    legend: {
                        labels: { color: "#e2e8f0", font: { size: 13 } },
                    },
                    tooltip: {
                        backgroundColor: "#1e293b",
                        titleColor: "#60a5fa",
                        bodyColor: "#e2e8f0",
                        borderColor: "#334155",
                        borderWidth: 1,
                    },
                    annotation: {
                        annotations: {
                            lineA: {
                                type: "line",
                                xMin: a, xMax: a,
                                borderColor: "rgba(255,255,255,0.25)",
                                borderWidth: 1,
                                borderDash: [5, 5],
                                label: { content: "a", display: true, color: "#94a3b8", position: "end" }
                            },
                            lineB: {
                                type: "line",
                                xMin: b, xMax: b,
                                borderColor: "rgba(255,255,255,0.25)",
                                borderWidth: 1,
                                borderDash: [5, 5],
                                label: { content: "b", display: true, color: "#94a3b8", position: "end" }
                            },
                        }
                    }
                },
                scales: {
                    x: {
                        type: "linear",
                        title: { display: true, text: "x", color: "#94a3b8" },
                        ticks: { color: "#94a3b8", maxTicksLimit: 10 },
                        grid: { color: "rgba(148,163,184,0.1)" },
                    },
                    y: {
                        title: { display: true, text: "f(x)", color: "#94a3b8" },
                        ticks: { color: "#94a3b8" },
                        grid: { color: "rgba(148,163,184,0.1)" },
                    },
                },
            },
        });
    });
}

// ===============================
// GRÁFICA — DERIVACIÓN
// ===============================

export function graficarDerivacion(funcion, x, h) {
    abrirModal("Comparación — Derivación Numérica", (canvas) => {

        const margen = Math.max(Math.abs(h) * 8, 1);
        const { labels, valores } = generarCurva(funcion, x - margen, x + margen);

        // Calcular derivadas
        let dAdelante, dAtras, dCentral, dSegunda;
        try { dAdelante = (evaluarFuncion(funcion, x + h) - evaluarFuncion(funcion, x)) / h; } catch { dAdelante = null; }
        try { dAtras    = (evaluarFuncion(funcion, x) - evaluarFuncion(funcion, x - h)) / h; } catch { dAtras = null; }
        try { dCentral  = (evaluarFuncion(funcion, x + h) - evaluarFuncion(funcion, x - h)) / (2 * h); } catch { dCentral = null; }
        try { dSegunda  = (evaluarFuncion(funcion, x + h) - 2 * evaluarFuncion(funcion, x) + evaluarFuncion(funcion, x - h)) / (h * h); } catch { dSegunda = null; }

        const fx = evaluarFuncion(funcion, x);

        // Construir rectas tangentes aproximadas (pendiente * (t - x) + f(x))
        const rangoX = [x - margen, x + margen];

        function rectaTangente(pendiente) {
            if (pendiente === null) return [];
            return rangoX.map(t => ({ x: t, y: pendiente * (t - x) + fx }));
        }

        new Chart(canvas, {
            type: "line",
            data: {
                labels,
                datasets: [
                    {
                        label: "f(x)",
                        data: valores,
                        borderColor: COLORES.curva.borde,
                        backgroundColor: COLORES.curva.fondo,
                        borderWidth: 2.5,
                        pointRadius: 0,
                        fill: false,
                        tension: 0.4,
                        order: 0,
                    },
                    {
                        label: `Adelante (f'≈${redondear(dAdelante)})`,
                        data: rectaTangente(dAdelante),
                        borderColor: COLORES.adelante.borde,
                        borderWidth: 1.5,
                        borderDash: [6, 3],
                        pointRadius: 0,
                        fill: false,
                        tension: 0,
                        order: 1,
                        parsing: false,
                    },
                    {
                        label: `Atrás (f'≈${redondear(dAtras)})`,
                        data: rectaTangente(dAtras),
                        borderColor: COLORES.atras.borde,
                        borderWidth: 1.5,
                        borderDash: [4, 4],
                        pointRadius: 0,
                        fill: false,
                        tension: 0,
                        order: 2,
                        parsing: false,
                    },
                    {
                        label: `Central (f'≈${redondear(dCentral)})`,
                        data: rectaTangente(dCentral),
                        borderColor: COLORES.central.borde,
                        borderWidth: 2,
                        borderDash: [2, 2],
                        pointRadius: 0,
                        fill: false,
                        tension: 0,
                        order: 3,
                        parsing: false,
                    },
                    {
                        label: `Segunda Deriv. (f''≈${redondear(dSegunda)})`,
                        data: [{ x, y: fx }],
                        borderColor: COLORES.segunda.borde,
                        backgroundColor: COLORES.segunda.fondo,
                        borderWidth: 0,
                        pointRadius: 8,
                        pointStyle: "star",
                        fill: false,
                        order: 4,
                    },
                    // Punto x marcado
                    {
                        label: `Punto x=${x}`,
                        data: [{ x, y: fx }],
                        borderColor: "#ffffff",
                        backgroundColor: "#ffffff",
                        borderWidth: 0,
                        pointRadius: 6,
                        pointStyle: "circle",
                        fill: false,
                        order: 5,
                    },
                ],
            },
            options: {
                responsive: true,
                interaction: { mode: "nearest", intersect: false },
                plugins: {
                    legend: {
                        labels: { color: "#e2e8f0", font: { size: 12 } },
                    },
                    tooltip: {
                        backgroundColor: "#1e293b",
                        titleColor: "#60a5fa",
                        bodyColor: "#e2e8f0",
                        borderColor: "#334155",
                        borderWidth: 1,
                        callbacks: {
                            label: (ctx) => ` ${ctx.dataset.label}`,
                        }
                    },
                },
                scales: {
                    x: {
                        type: "linear",
                        title: { display: true, text: "x", color: "#94a3b8" },
                        ticks: { color: "#94a3b8", maxTicksLimit: 10 },
                        grid: { color: "rgba(148,163,184,0.1)" },
                    },
                    y: {
                        title: { display: true, text: "f(x)", color: "#94a3b8" },
                        ticks: { color: "#94a3b8" },
                        grid: { color: "rgba(148,163,184,0.1)" },
                    },
                },
            },
        });
    });
}