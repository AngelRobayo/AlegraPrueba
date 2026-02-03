function registrar_opinion() {
  // GRUPO 1: Captura y limpieza de datos
  var nombreInput = document.getElementById("Nombre_Usuario");
  var comentarioInput = document.getElementById("Comentario");
  var select = document.getElementById("Producto");
  
  var nombre = nombreInput.value.trim();
  var comentario = comentarioInput.value.trim();
  var servicio = select.options[select.selectedIndex].text;

  // GRUPO 2: Validación de seguridad
  if (nombre === "" || comentario === "" || servicio === "-" || servicio === "Seleccione un producto") {
    alert("Por favor complete todos los campos");
    return;
  }

  // Deshabilitar botón para evitar múltiples envíos (Opcional pero recomendado)
  const boton = document.querySelector("button"); 
  if(boton) boton.disabled = true;

  // GRUPO 3: Configuración del destino (Google Apps Script)
  const URL_GOOGLE = "https://script.google.com/macros/s/AKfycbznF5h6mcj_ektkxZPkqWTZTGMFt0C36dlFGA-ssCrPU_LZFpS1tzUNiwF82nZLYE3DAA/exec";

  // GRUPO 4: Protocolo de envío (Optimizado para GitHub Pages)
  fetch(URL_GOOGLE, {
    method: "POST",
    mode: "no-cors", // Evita bloqueos de seguridad en GitHub
    headers: {
      "Content-Type": "text/plain;charset=utf-8" // Formato compatible para Apps Script
    },
    body: JSON.stringify({
      nombre: nombre,
      comentario: comentario,
      servicio: servicio
    })
  })
  // GRUPO 5: Confirmación y restauración
  .then(() => {
    alert("¡Opinión enviada! Gracias por tus comentarios.");
    
    // Limpieza de campos
    nombreInput.value = "";
    comentarioInput.value = "";
    select.selectedIndex = 0;
  })
  .catch(err => {
    console.error("Error en la conexión:", err);
    alert("Hubo un error al conectar con el servidor.");
  })
  .finally(() => {
    // Reactivar el botón al terminar
    if(boton) boton.disabled = false;
  });
}