// --- Intro pantalla ---
function ocultarIntro() {
  const intro = document.getElementById('intro');
  if (intro) {
    intro.style.display = 'none';
    window.removeEventListener('click', ocultarIntro);
    window.removeEventListener('touchstart', ocultarIntro);
    window.removeEventListener('keydown', ocultarIntro);
  }
}

window.addEventListener('click', ocultarIntro);
window.addEventListener('touchstart', ocultarIntro);
window.addEventListener('keydown', ocultarIntro);

// --- Jugadores arrastrables ---
const jugadores = document.querySelectorAll(".jugador");
const campo = document.getElementById("campo");

jugadores.forEach(jugador => {
  let offsetX, offsetY;

  const mover = (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    const campoRect = campo.getBoundingClientRect();

    let x = touch.clientX - offsetX;
    let y = touch.clientY - offsetY;

    const mitadW = jugador.offsetWidth / 2;
    const mitadH = jugador.offsetHeight / 2;

    const minX = campoRect.left + mitadW;
    const maxX = campoRect.right - mitadW - 2;
    const minY = campoRect.top + mitadH;
    const maxY = campoRect.bottom - mitadH;

    x = Math.max(minX, Math.min(x, maxX));
    y = Math.max(minY, Math.min(y, maxY));

    jugador.style.left = (x - campoRect.left) + "px";
    jugador.style.top = (y - campoRect.top) + "px";
  };

  jugador.addEventListener("touchstart", (e) => {
    const touch = e.touches[0];
    const rect = jugador.getBoundingClientRect();
    offsetX = touch.clientX - rect.left;
    offsetY = touch.clientY - rect.top;
    document.body.addEventListener("touchmove", mover, { passive: false });
  });

  jugador.addEventListener("touchend", () => {
    document.body.removeEventListener("touchmove", mover);
  });
});

// --- Crear inputs y activar acordeón ---
function crearInputs() {
  const idsRojos = ["r1", "r2", "r3", "r4", "r5"];
  const idsAzules = ["a1", "a2", "a3", "a4", "a5"];
  const columnaR = document.querySelector("#columna-rojos .contenido");
  const columnaA = document.querySelector("#columna-azules .contenido");

  if (!columnaR || !columnaA) {
    console.warn("Columnas de edición no encontradas.");
    return;
  }

  const crearFila = (id, columna) => {
    const jugador = document.getElementById(id);
    const fila = document.createElement("div");
    fila.className = "fila";

    const nombreInput = document.createElement("input");
    const notaInput = document.createElement("input");
    nombreInput.placeholder = "Nombre";
    notaInput.placeholder = "Nota";
    nombreInput.type = "text";
    notaInput.type = "number";
    notaInput.step = "0.1";
    notaInput.min = "0";
    notaInput.max = "10";

    nombreInput.addEventListener("input", () => {
      jugador.querySelector(".nombre").innerText = nombreInput.value;
    });

    notaInput.addEventListener("input", () => {
      jugador.querySelector(".nota").innerText = notaInput.value;
    });

    fila.appendChild(nombreInput);
    fila.appendChild(notaInput);
    columna.appendChild(fila);
  };

  idsRojos.forEach(id => crearFila(id, columnaR));
  idsAzules.forEach(id => crearFila(id, columnaA));
}

crearInputs();

document.querySelectorAll(".toggle-header").forEach(boton => {
  boton.addEventListener("click", () => {
    const columna = boton.closest(".columna");
    columna.classList.toggle("abierto");
  });
});

// --- Marcador ---
let golesRojo = 0;
let golesAzul = 0;

const rojoDisplay = document.getElementById("goles-rojo");
const azulDisplay = document.getElementById("goles-azul");

function actualizarMarcador() {
  rojoDisplay.innerText = golesRojo.toString().padStart(2, "0");
  azulDisplay.innerText = golesAzul.toString().padStart(2, "0");
}

document.getElementById("sumar-rojo").addEventListener("click", () => {
  golesRojo++;
  actualizarMarcador();
});

document.getElementById("sumar-azul").addEventListener("click", () => {
  golesAzul++;
  actualizarMarcador();
});

document.getElementById("reiniciar").addEventListener("click", () => {
  golesRojo = 0;
  golesAzul = 0;
  actualizarMarcador();
});

actualizarMarcador();
function ocultarIntro() {
  const intro = document.getElementById('intro');
  if (intro) {
    intro.style.transition = 'opacity 0.5s ease';
    intro.style.opacity = '0';
    setTimeout(() => {
      intro.style.display = 'none';
    }, 500);

    // Quitar listeners para evitar múltiples disparos
    window.removeEventListener('click', ocultarIntro);
    window.removeEventListener('keydown', ocultarIntro);
    window.removeEventListener('touchstart', ocultarIntro);
  }
}

window.addEventListener('click', ocultarIntro);
window.addEventListener('keydown', ocultarIntro);
window.addEventListener('touchstart', ocultarIntro);
