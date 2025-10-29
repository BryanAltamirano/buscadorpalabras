import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Referencias a elementos del DOM
const texto = document.querySelector("#texto");
const busqueda = document.querySelector("#busqueda");
const btnBuscar = document.querySelector("#btnBuscar");
const btnLimpiar = document.querySelector("#btnLimpiar");
const resultado = document.querySelector("#resultado");

// Evento principal: buscar y reemplazar
btnBuscar.addEventListener("click", () => {
  const textoVal = texto.value.trim();
  const buscar = busqueda.value.trim();

  if (!textoVal || !buscar) {
    Swal.fire({
      icon: "error",
      title: "Campos vacíos",
      text: "Por favor ingrese texto y palabra a buscar.",
      confirmButtonColor: "#d33"
    });
    resultado.innerHTML = "";
    return;
  }

  const regex = new RegExp(`(${buscar})`, "gi");
  const coincidencias = textoVal.match(regex);

  if (!coincidencias) {
    Swal.fire({
      icon: "info",
      title: "Sin coincidencias",
      text: `No se encontraron coincidencias de "${buscar}".`,
      confirmButtonColor: "#00b4d8"
    });
    resultado.innerHTML = textoVal;
    return;
  }

  // Mostrar opciones
  Swal.fire({
    title: "Coincidencias encontradas",
    text: `Se encontraron ${coincidencias.length} coincidencias de "${buscar}".`,
    icon: "success",
    showCancelButton: true,
    confirmButtonText: "Reemplazar",
    cancelButtonText: "Solo resaltar",
    confirmButtonColor: "#0077b6",
    cancelButtonColor: "#6c757d"
  }).then((res) => {
    if (res.isConfirmed) {
      pedirReemplazo(textoVal, buscar, regex);
    } else {
      mostrarResaltado(textoVal, buscar);
    }
  });
});

// Función moderna con template literals y arrow function
const mostrarResaltado = (textoVal, buscar) => {
  resultado.innerHTML = resaltarCoincidencias(textoVal, buscar);
};

// Solicitar texto de reemplazo
const pedirReemplazo = (textoVal, buscar, regex) => {
  Swal.fire({
    title: "Reemplazar coincidencias",
    input: "text",
    inputPlaceholder: "Nuevo texto",
    showCancelButton: true,
    confirmButtonText: "Reemplazar",
    cancelButtonText: "Cancelar",
    confirmButtonColor: "#0077b6",
    cancelButtonColor: "#6c757d",
    inputValidator: (value) => {
      if (!value.trim()) return "Debe ingresar un valor para reemplazar.";
    }
  }).then((res) => {
    if (res.isConfirmed) {
      const nuevoTexto = textoVal.replace(regex, res.value);
      resultado.innerHTML = `
        <b>Texto original:</b><br>${resaltarCoincidencias(textoVal, buscar)}<br><br>
        <b>Texto modificado:</b><br>${nuevoTexto}
      `;
      Swal.fire({
        icon: "success",
        title: "Reemplazo realizado",
        text: `Todas las coincidencias de "${buscar}" fueron reemplazadas.`,
        confirmButtonColor: "#00b4d8"
      });
    }
  });
};

// Resalta coincidencias en texto
const resaltarCoincidencias = (texto, termino) =>
  texto.replace(new RegExp(`(${termino})`, "gi"), '<span class="resaltado">$1</span>');

// Limpiar
btnLimpiar.addEventListener("click", () => {
  texto.value = "";
  busqueda.value = "";
  resultado.innerHTML = "";
});
