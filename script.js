
document.addEventListener('DOMContentLoaded', function () {
  // Scroll suave al hacer clic en el botón "Ingresar"
  const boton = document.querySelector('.boton-ingresar');
  const destino = document.getElementById('textura');

  if (boton && destino) {
    boton.addEventListener('click', function (e) {
      e.preventDefault();
      destino.scrollIntoView({ behavior: 'smooth' });
    });
  }

  function PlayAudio() {
    const audio = document.getElementById("musica1");
    audio.play().catch((error) => {
        console.error("Error al intentar reproducir el audio:", error);
    });
}

// Agregar el evento de clic al documento para iniciar el audio
document.body.addEventListener("click", PlayAudio);
 
  // Cuenta regresiva para el 20 de septiembre de 2025
  function iniciarCuentaRegresiva2() {
    const destino = new Date('2025-09-20T00:00:00').getTime();

    const cuenta = setInterval(() => {
      const ahora = new Date().getTime();
      const diferencia = destino - ahora;

      if (diferencia <= 0) {
        clearInterval(cuenta);
        const contenedor = document.querySelector('.contenido-cuenta');
        if (contenedor) {
          contenedor.innerHTML = '<h2>¡Ya es el gran día!</h2>';
        }
        return;
      }

      const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
      const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
      const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

      document.getElementById('dias2').textContent = dias;
      document.getElementById('horas2').textContent = horas;
      document.getElementById('minutos2').textContent = minutos;
      document.getElementById('segundos2').textContent = segundos;
    }, 1000);
  }

  // Animación del recuadro al hacer scroll
  function animarRecuadroAlHacerScroll() {
    const elementos = document.querySelectorAll('.animado-scroll');
  
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('mostrar');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
  
    elementos.forEach(el => observer.observe(el));
  }


  function iniciarCarruselRetratos() {
    const imagenes = [
      "gre.jpeg",
      "gre1.jpeg",
      "gre2.jpeg",
      "gre3.jpeg",
      "gre4.jpeg",
      "gre5.jpeg",
      "gre6.jpeg",
      "gre7.jpeg",
    ];
  
    let indice = 0;
    const imagen = document.getElementById("imagen-carrusel");
  
    if (!imagen) return;
  
    setInterval(() => {
      indice = (indice + 1) % imagenes.length;
      imagen.style.opacity = 0;
      setTimeout(() => {
        imagen.src = imagenes[indice];
        imagen.style.opacity = 1;
      }, 300);
    }, 3000); // Cambia cada 3 segundos
  }


  // Ejecutar funciones al cargar
  iniciarCuentaRegresiva2();
  animarRecuadroAlHacerScroll();
  iniciarCarruselRetratos();


  const form = document.querySelector('.rsvp form');
  const mensajeExito = document.getElementById('mensaje-exito');
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
  
    // Captura de datos
    const nombre = form.querySelector('input[type="text"]').value.trim();
    const acompanantes = form.querySelector('input[type="number"]').value;
    const mensaje = form.querySelector('textarea').value.trim();
  
    if (!nombre || isNaN(acompanantes)) {
      alert('Por favor completa correctamente los campos.');
      return;
    }
  
    try {
      const res = await fetch('https://cyayeykoiuqaytcjuwio.supabase.co/rest/v1/rsvp', {
        method: 'POST',
        headers: {
          'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN5YXlleWtvaXVxYXl0Y2p1d2lvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ2NTI1NTMsImV4cCI6MjA3MDIyODU1M30.mgoBZNnJMnHPgiNSDkd4kIQZL1EeA20Na1Mct6Mtass',
          'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN5YXlleWtvaXVxYXl0Y2p1d2lvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ2NTI1NTMsImV4cCI6MjA3MDIyODU1M30.mgoBZNnJMnHPgiNSDkd4kIQZL1EeA20Na1Mct6Mtass',
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          nombre,
          acompanantes: parseInt(acompanantes),
          mensaje
        })
      });
  
      if (res.ok) {
        const resumen = `
          <strong>¡Gracias por confirmar, ${nombre}!</strong><br><br>
          <u>Resumen de tu confirmación:</u><br>
          👤 <strong>Nombre:</strong> ${nombre}<br>
          👥 <strong>Acompañantes:</strong> ${acompanantes}<br>
          ✉️ <strong>Mensaje:</strong> ${mensaje || "Sin dedicatoria"}<br><br>
          ¡Estamos felices de contar contigo en este día tan especial!
        `;
  
        mensajeExito.innerHTML = resumen;
        mensajeExito.style.display = 'block';
        form.reset();
      } else {
        const error = await res.json();
        console.error('Error al enviar:', error);
        alert('Hubo un error. Intenta más tarde.');
      }
  
    } catch (err) {
      console.error('Error inesperado:', err);
      alert('No se pudo enviar tu confirmación. Revisa tu conexión.');
    }
  });
  
});

