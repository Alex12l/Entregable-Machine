//Funciones compartidas por los 4 ejercicios

//Muestra un mensaje en el recuadro #estado (tipo: "", "ok" o "error")
function mostrarEstado(texto, tipo = ""){
  const caja = document.getElementById("estado")
  if (!caja) return
  caja.textContent = texto
  caja.className = "estado " + tipo
}

//Validación: la cámara solo funciona en HTTPS o en localhost
function validarCamara(){
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
    mostrarEstado("Tu navegador no permite acceder a la cámara. Usa HTTPS (GitHub Pages) o localhost.", "error")
    return false
  }
  return true
}

//Valida que realmente existe una cámara disponible y se otorgó el permiso
async function probarPermisoCamara(){
  if (!validarCamara()) return false
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true })
    stream.getTracks().forEach(t => t.stop()) //Liberamos; p5 la volverá a abrir
    return true
  } catch (e) {
    mostrarEstado("No se pudo acceder a la cámara: permiso denegado o no hay cámara conectada.", "error")
    return false
  }
}
