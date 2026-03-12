// Cada función que ella puede ejecutar → mensaje que quieres decirle
const FUNCIONES = [
  {
    id: "pedirOtraOportunidad",
    name: "pedirOtraOportunidad()",
    message: "Te pido otra oportunidad. No porque crea que lo merezco así como así, sino porque estoy dispuesto a demostrarte que esta vez va en serio. Si me la das, no te vas a arrepentir.",
  },
  {
    id: "hacerteFeliz",
    name: "hacerteLaMujerMasFeliz()",
    message: "Si me das esta oportunidad, voy a hacerte la mujer más feliz del mundo. No es un eslogan: es la meta que me pongo cada día. Con detalles, con presencia, con hechos.",
  },
  {
    id: "nuncaFallar",
    name: "nuncaVolverAFallarte()",
    message: "Sé que tienes miedo a que te vuelva a fallar. Te digo con toda la verdad: no es así. Yo nunca más te voy a fallar. Voy a ser el hombre en quien puedas confiar de nuevo.",
  },
  {
    id: "mejorHombre",
    name: "serElMejorHombre()",
    message: "Quiero ser el mejor hombre que pueda existir para ti. No el perfecto, porque eso no existe, pero sí el que se esfuerza cada día por ser tu paz, tu apoyo y tu compañía de verdad.",
  },
  {
    id: "entenderMiedo",
    name: "entenderTuMiedo()",
    message: "Entiendo tu miedo. Yo te fallé y duele. Lo que te pido es que me des la chance de mostrarte que aprendí, que cambié y que tú vales más que cualquier excusa que haya puesto antes.",
  },
  {
    id: "palabrasYHechos",
    name: "palabrasYHechos()",
    message: "No quiero quedarme solo en palabras. Esta página es una forma de decirte algo, pero lo que importa es lo que haga después: estar, escuchar, cuidarte y no repetir los mismos errores.",
  },
  {
    id: "unSoloLenguaje",
    name: "elUnicoLenguajeQueSé()",
    message: "El código es el único lenguaje en el que me sé expresar bien. Por eso te escribí esto así: para que veas que me esforcé en decirte, con lo que sé hacer, todo lo que siento.",
  },
  {
    id: "mereces",
    name: "loQueTeMereces()",
    message: "Tú te mereces a alguien que te elija todos los días, que te respete, que te haga reír y que no te haga dudar. Quiero ser esa persona. Dame la oportunidad de demostrarlo.",
  },
  {
    id: "compromiso",
    name: "miCompromiso()",
    message: "Mi compromiso es claro: no volver a fallarte. Escucharte, hablarte con la verdad, estar cuando me necesites y construir contigo algo que valga la pena.",
  },
  {
    id: "ultimaOportunidad",
    name: "pedirUnaUltimaOportunidad()",
    message: "Esta es mi forma de pedirte una última oportunidad. No para perder el tiempo ni para hacerte daño otra vez, sino para ser el hombre que tú tanto te mereces. Confía en mí una vez más.",
  },
  {
    id: "hackeo",
    name: "comoHackeasteMiCorazon()",
    message: "Tú hackeaste mi corazón de la manera más bonita. Entraste sin permiso, te quedaste para siempre y no quiero que te vayas. Por eso estoy aquí, pidiendo otra oportunidad.",
  },
];

const functionList = document.getElementById("function-list");
const outputPanel = document.getElementById("output-panel");
const outputPlaceholder = document.getElementById("output-placeholder");
const outputContent = document.getElementById("output-content");
const terminalBody = document.getElementById("terminal-body");
const typedCommand = document.getElementById("typed-command");
const btnAceptar = document.getElementById("btn-aceptar");
const overlay = document.getElementById("overlay");
const overlayClose = document.getElementById("overlay-close");
const statusCount = document.getElementById("status-count");
const statusPending = document.getElementById("status-pending");

let ejecutadas = new Set();

function renderFunctionList() {
  functionList.innerHTML = "";
  FUNCIONES.forEach((fn) => {
    const li = document.createElement("li");
    li.className = "function-item" + (ejecutadas.has(fn.id) ? " executed" : "");
    li.dataset.id = fn.id;
    li.innerHTML = `<span class="fn-name">${fn.name}</span>`;
    li.addEventListener("click", () => ejecutarFuncion(fn));
    functionList.appendChild(li);
  });
  statusCount.textContent = ejecutadas.size;
  statusPending.textContent = FUNCIONES.length - ejecutadas.size;
}

function logTerminal(text, type = "command") {
  const line = document.createElement("div");
  line.className = "terminal-line" + (type === "output" ? " terminal-output" : "");
  const prompt = type === "output" ? "" : '<span class="prompt">PS C:\\love\\otra_oportunidad&gt;</span>';
  const content = type === "output"
    ? `<span class="output-line">${escapeHtml(text)}</span>`
    : `<span class="command">${escapeHtml(text)}</span>`;
  line.innerHTML = prompt + content;
  terminalBody.appendChild(line);
  terminalBody.scrollTop = terminalBody.scrollHeight;
}

function escapeHtml(s) {
  const div = document.createElement("div");
  div.textContent = s;
  return div.innerHTML;
}

function typeInTerminal(text, speed = 40) {
  return new Promise((resolve) => {
    typedCommand.textContent = "";
    let i = 0;
    const interval = setInterval(() => {
      typedCommand.textContent = text.slice(0, i);
      i++;
      if (i > text.length) {
        clearInterval(interval);
        logTerminal(text);
        typedCommand.textContent = "";
        resolve();
      }
    }, speed);
  });
}

function mostrarOutput(fn, message) {
  outputPlaceholder.classList.add("hidden");
  const block = document.createElement("div");
  block.className = "output-block";
  block.innerHTML = `
    <div class="output-call">
      <span class="prompt">></span>
      <span class="fn-call">${escapeHtml(fn.name)}</span>
    </div>
    <div class="output-result">
      <span class="result-label">// return</span>
      <p class="result-message">${escapeHtml(message)}</p>
    </div>
  `;
  outputContent.appendChild(block);
  outputPanel.scrollTop = outputPanel.scrollHeight;
}

async function ejecutarFuncion(fn) {
  if (ejecutadas.has(fn.id)) {
    mostrarOutput(fn, fn.message);
    outputPanel.scrollTop = outputPanel.scrollHeight;
    return;
  }

  await typeInTerminal(fn.name);
  logTerminal("Running...", "output");
  await new Promise((r) => setTimeout(r, 400));
  logTerminal('"' + fn.message.replace(/"/g, '\\"').slice(0, 60) + (fn.message.length > 60 ? "..." : "") + '"', "output");

  ejecutadas.add(fn.id);
  mostrarOutput(fn, fn.message);
  renderFunctionList();
}

btnAceptar.addEventListener("click", () => {
  typeInTerminal("node segunda_oportunidad.js");
  setTimeout(() => logTerminal("Compilando nueva versión de mí para amarte mejor...", "output"), 1200);
  setTimeout(() => overlay.classList.add("visible"), 2800);
});

overlayClose.addEventListener("click", () => overlay.classList.remove("visible"));
overlay.addEventListener("click", (e) => {
  if (e.target === overlay) overlay.classList.remove("visible");
});

const introBanner = document.getElementById("intro-banner");
const introClose = document.getElementById("intro-close");
if (introClose) {
  introClose.addEventListener("click", () => {
    if (introBanner) introBanner.classList.add("intro-hidden");
  });
}

renderFunctionList();

setTimeout(() => {
  typeInTerminal("// Ejecuta las funciones del panel para leer cada mensaje.");
}, 600);
