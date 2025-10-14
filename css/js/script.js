// Botón del inicio
document.getElementById("btnCita")?.addEventListener("click", () => {
    alert("Reserva tu sesión escribiéndonos en la sección de Contacto 📸");
  });
  
  // Validación del formulario
  const form = document.getElementById("formContacto");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.getElementById("nombre").value;
      alert(`¡Gracias por contactarte, ${nombre}! Te responderemos pronto.`);
      form.reset();
    });
  }