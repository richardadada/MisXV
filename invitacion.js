// invitacion.js

const elemento = (id) => document.getElementById(id);

const mensajeAmigos =
  "A mis amigos: gracias por cada risa, cada abrazo y por estar siempre ahí. Ustedes hacen que mi mundo sea más bonito. Espero que sigamos creciendo juntos y creando recuerdos inolvidables. ¡Los quiero muchísimo! 🥰🎂";

const mensajePadres =
  "Hoy el tiempo nos regaló uno de los momentos más lindos: verte florecer, cumpliendo 15 primaveras. Eres nuestra alegría más grande, nuestro orgullo infinito. Verte crecer ha sido el regalo más hermoso de nuestras vidas. Que la vida siempre te sonría, que nunca pierdas esa luz que llevas dentro, y recuerda: donde quiera que vayas, siempre estaremos aquí, con los brazos abiertos y el corazón lleno de amor, apoyándote en cada paso que des. ¡Felices 15 años, princesa! Te amamos con el alma. 🎂🥹🙏";

const mensajeRegalos =
  "Tu presencia es el regalo más bonito que puedo recibir. Pero si deseas hacerme un detalle, con mucho cariño te digo: tu gesto será muy apreciado y lo recibiré con el corazón lleno de gratitud. ¡Gracias por acompañarme! 🥰🎂";

function escribir(id, texto) {
  const nodo = elemento(id);
  nodo.textContent = texto || "";
  nodo.hidden = !texto;
}

function mostrarEnlace(id, direccion) {
  const enlace = elemento(id);
  enlace.hidden = true;

  if (!direccion) return false;

  try {
    const url = new URL(direccion);
    if (!["https:", "http:"].includes(url.protocol)) return false;

    enlace.href = url.href;
    enlace.hidden = false;
    return true;
  } catch {
    return false;
  }
}

// MÚSICA

function prepararMusica() {
  const audio = elemento("audio");
  const botonPlay = elemento("reproducir");
  const botonSilencio = elemento("silencio");
  const aviso = elemento("aviso-audio");

  function actualizarPlay() {
    const sonando = !audio.paused && !audio.ended;
    const etiqueta = sonando ? "Pausar canción" : "Reproducir canción";

    elemento("icono-play").toggleAttribute("hidden", sonando);
    elemento("icono-pausa").toggleAttribute("hidden", !sonando);
    botonPlay.title = etiqueta;
    botonPlay.setAttribute("aria-label", etiqueta);
  }

  function actualizarSilencio() {
    const etiqueta = audio.muted ? "Activar sonido" : "Silenciar canción";

    elemento("ondas").toggleAttribute("hidden", audio.muted);
    elemento("cruz").toggleAttribute("hidden", !audio.muted);
    botonSilencio.title = etiqueta;
    botonSilencio.setAttribute("aria-label", etiqueta);
    botonSilencio.setAttribute("aria-pressed", String(audio.muted));
  }

  botonPlay.addEventListener("click", async () => {
    if (!audio.paused && !audio.ended) {
      audio.pause();
      return;
    }

    try {
      await audio.play();
      aviso.textContent = "";
    } catch (error) {
      if (error.name !== "AbortError") {
        aviso.textContent = "Toca ▶ para volver a intentar.";
      }
    }
  });

  elemento("reiniciar").addEventListener("click", () => {
    audio.currentTime = 0;
  });

  botonSilencio.addEventListener("click", () => {
    audio.muted = !audio.muted;
  });

  for (const evento of ["play", "pause", "ended"]) {
    audio.addEventListener(evento, actualizarPlay);
  }

  audio.addEventListener("volumechange", actualizarSilencio);
  actualizarPlay();
  actualizarSilencio();
}

// TARJETAS PARA LOS MENSAJES

function prepararEstilos() {
  const estilo = document.createElement("style");

  estilo.textContent = `
    #invitacion .dedicatoria-xv {
      box-sizing: border-box;
      width: 100%;
      margin: 0;
      padding: clamp(14px, 4vw, 22px);
      border: 1px solid #c3a775;
      border-radius: 14px;
      background: rgba(255, 250, 241, 0.95);
      color: #29445e;
      font-family: Georgia, serif;
      font-size: clamp(1rem, 3.8vw, 1.1rem);
      line-height: 1.55;
      text-align: center;
      overflow-wrap: break-word;
    }

    #invitacion .dedicatoria-xv strong {
      display: block;
      margin-bottom: 8px;
      font-size: 1.12em;
    }

    #invitacion .dedicatoria-xv p {
      margin: 0;
    }

    #invitacion .marco-farol.con-mensaje-xv,
    #invitacion #familia.con-mensaje-xv {
      height: auto;
      aspect-ratio: auto;
      row-gap: 16px;
    }

    #invitacion #familia.con-mensaje-xv {
      padding-inline: 12%;
    }
  `;

  document.head.append(estilo);
}

function crearTarjeta(texto, titulo = "") {
  const tarjeta = document.createElement("div");
  tarjeta.className = "dedicatoria-xv";

  if (titulo) {
    const encabezado = document.createElement("strong");
    encabezado.textContent = titulo;
    tarjeta.append(encabezado);
  }

  const parrafo = document.createElement("p");
  parrafo.textContent = texto;
  tarjeta.append(parrafo);

  return tarjeta;
}

// FOTO PRINCIPAL

function prepararPortada() {
  escribir("nombre", datos.nombre);

  if (datos.nombre) {
    document.title = datos.nombre + " · Mis XV";
  }

  const portada = document.querySelector("#invitacion header.marco-farol");
  const foto = portada.querySelector(".foto-enmarcada");

  portada.classList.add("con-mensaje-xv");
  foto.after(crearTarjeta(mensajeAmigos, "✨ ¡Hoy cumplo 15 años! ✨"));

  elemento("mensaje").hidden = true;
}

// PADRES

function prepararFamilia() {
  const familia = elemento("familia");
  const firma = elemento("padres");
  const nombres = (datos.padres || []).filter(Boolean).join("\n");

  escribir("padres", nombres);
firma.after(crearTarjeta(mensajePadres));

  familia.classList.add("con-mensaje-xv");
  familia.hidden = false;
}

// REGALOS Y UBICACIÓN

function prepararRegalos() {
  const seccion = elemento("ceremonia");
  const marco = seccion.querySelector(".marco-farol");
  const foto = marco.querySelector(".foto-enmarcada");

  elemento("ceremonia-titulo").textContent = "Regalos";
  foto.alt = "Foto de Kiara";
  marco.classList.add("con-mensaje-xv");

  const tarjeta = crearTarjeta(mensajeRegalos);
  foto.after(tarjeta);
  seccion.hidden = false;

  if (mostrarEnlace("lista-regalos", datos.listaRegalos)) {
    tarjeta.after(elemento("lista-regalos"));
  }

  elemento("regalos").hidden = true;

  // La dirección y el enlace del mapa están en datos.ceremonia.
  const sede = datos.ceremonia || {};
  const ubicacion = seccion.querySelector(".sede");

  escribir("ceremonia-hora", sede.hora);
  escribir("ceremonia-lugar", sede.lugar);
  escribir("ceremonia-direccion", sede.direccion);

  let mapa = sede.mapa;
  if (!mapa && sede.direccion) {
    mapa = "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(sede.direccion);
  }

  const tieneMapa = mostrarEnlace("ceremonia-mapa", mapa);
  ubicacion.hidden = !(sede.hora || sede.lugar || sede.direccion || tieneMapa);

  // La hora, dirección y mapa aparecen debajo de «¡Te esperamos!».
  const teEsperamos = elemento("esperamos-titulo").closest("section");
  teEsperamos.after(ubicacion);
}

// CALENDARIO Y CUENTA REGRESIVA

function actualizarReloj(inicio) {
  const restante = Math.max(0, Math.ceil((inicio - Date.now()) / 1000));

  const valores = {
    dias: Math.floor(restante / 86400),
    horas: Math.floor(restante / 3600) % 24,
    minutos: Math.floor(restante / 60) % 60,
    segundos: restante % 60
  };

  for (const [id, valor] of Object.entries(valores)) {
    elemento(id).textContent = String(valor).padStart(2, "0");
  }

  if (restante > 0) return true;

  elemento("faltan").textContent = "¡Llegó el momento!";
  elemento("reloj").hidden = true;
  return false;
}

function prepararFecha() {
  const iso = datos.inicio || "";
  const inicio = Date.parse(iso);
  const fechaLocal = iso.slice(0, 10);
  const dia = new Date(fechaLocal + "T00:00:00Z");

  const formatoCorrecto =
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?(Z|[+-]\d{2}:\d{2})$/.test(iso);

  if (
    !formatoCorrecto ||
    !Number.isFinite(inicio) ||
    !Number.isFinite(dia.getTime()) ||
    dia.toISOString().slice(0, 10) !== fechaLocal
  ) {
    escribir("fecha-larga", datos.fecha);
    elemento("hoja").hidden = true;
    elemento("fecha").hidden = !datos.fecha;
    return;
  }

  const anio = dia.getUTCFullYear();
  const mes = dia.getUTCMonth();
  const calendario = elemento("calendario");

  elemento("fecha").hidden = false;

  escribir("mes", dia.toLocaleDateString("es-PE", {
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  }));

  escribir("fecha-larga", dia.toLocaleDateString("es-PE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  }));

  for (const letra of ["L", "M", "M", "J", "V", "S", "D"]) {
    const etiqueta = document.createElement("b");
    etiqueta.textContent = letra;
    calendario.append(etiqueta);
  }

  const primerDia = new Date(Date.UTC(anio, mes, 1)).getUTCDay();
  const diasDelMes = new Date(Date.UTC(anio, mes + 1, 0)).getUTCDate();

  for (let numero = 1; numero <= diasDelMes; numero++) {
    const celda = document.createElement("span");
    celda.textContent = numero;

    if (numero === 1) {
      celda.style.gridColumnStart = (primerDia + 6) % 7 + 1;
    }

    if (numero === dia.getUTCDate()) {
      celda.className = "elegido";
    }

    calendario.append(celda);
  }

  elemento("cuenta").hidden = false;

  if (actualizarReloj(inicio)) {
    const intervalo = setInterval(() => {
      if (!actualizarReloj(inicio)) {
        clearInterval(intervalo);
      }
    }, 1000);
  }
}

prepararMusica();
prepararEstilos();
prepararPortada();
prepararFamilia();
prepararRegalos();
prepararFecha();

elemento("nota-muestra").hidden = !datos.mostrarNotaDeMuestra;