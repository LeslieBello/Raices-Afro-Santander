const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

const tramitesData = {
  autorreconocimiento: {
    titulo: "Certificado de Autorreconocimiento Afrocolombiano",
    entidad: "Ministerio del Interior (DACNRP)",
    tiempo: "3 a 5 días hábiles • 100% Gratuito",
    pasos: [
      "Ingresa a la Ventanilla Única del Ministerio del Interior en la sección de Autorreconocimiento.",
      "Crea tu usuario y diligencia el formulario con tus datos personales y de residencia en Santander.",
      "Adjunta en formato PDF tu documento de identidad (cédula, tarjeta de identidad o registro civil).",
      "Una vez validado, descarga tu certificado oficial desde la plataforma."
    ],
    url: "https://datos.mininterior.gov.co/Ventanillaunica/Dacnrp/Auto-Reconocimiento/Registro",
    textoBoton: "Ir a Ventanilla Única MinInterior"
  },
  icetex: {
    titulo: "Fondo Especial de Créditos Educativos (FECECN)",
    entidad: "ICETEX y Ministerio del Interior",
    tiempo: "Según calendario semestral • Crédito 100% condonable",
    pasos: [
      "Obtén previamente tu Certificado de Autorreconocimiento del Ministerio del Interior.",
      "Estar admitido o matriculado en una Institución de Educación Superior (ej. UIS, UNAB, etc.).",
      "Formular un proyecto o trabajo comunitario que desarrollarás durante tus estudios para condonar la deuda.",
      "Postularse en las fechas de convocatoria en el portal oficial del ICETEX."
    ],
    url: "https://web.icetex.gov.co/",
    textoBoton: "Consultar Convocatoria en ICETEX"
  },
  militar: {
    titulo: "Exoneración de Servicio Militar y Cuota de Compensación",
    entidad: "Ministerio del Interior y Comando de Reclutamiento",
    tiempo: "Trámite virtual • Sin costo",
    pasos: [
      "Solicita tu Certificado de Autorreconocimiento en la Ventanilla Única del Ministerio del Interior.",
      "Descarga el certificado específico dirigido a autoridades militares disponible en tu perfil del MinInterior.",
      "Regístrate en el portal de reclutamiento (libretamilitar.mil.co) y adjunta el certificado étnico.",
      "Agenda tu cita de validación para expedición sin costo."
    ],
    url: "https://www.mininterior.gov.co/direccion-de-asuntos-para-comunidades-negras-afrocolombianas-raizales-y-palenqueras/",
    textoBoton: "Ver Orientación en MinInterior"
  },
  organizacion: {
    titulo: "Registro de Consejo Comunitario u Organización de Base",
    entidad: "Ministerio del Interior (DACNRP)",
    tiempo: "Trámite institucional • Gratis",
    pasos: [
      "Realizar asamblea constitutiva con mínimo 15 miembros autorreconocidos y levantar el acta formal.",
      "Aprobar estatutos internos y elegir la junta directiva o representante legal.",
      "Radicar la solicitud de inscripción en el Registro Público Único Nacional a través de la Ventanilla Única del MinInterior.",
      "Obtener la resolución de registro para participar en espacios departamentales y convocatorias."
    ],
    url: "https://www.mininterior.gov.co/direccion-de-asuntos-para-comunidades-negras-afrocolombianas-raizales-y-palenqueras/",
    textoBoton: "Ir al Portal de Organizaciones MinInterior"
  }
};

const tramiteSelect = document.getElementById('tramiteSelect');
const tramiteResultado = document.getElementById('tramiteResultado');

function renderTramite(key) {
  const data = tramitesData[key];
  const pasosHTML = data.pasos.map(paso => `<li>${paso}</li>`).join('');
  
  tramiteResultado.innerHTML = `
    <h3>${data.titulo}</h3>
    <p><strong>Entidad responsable:</strong> ${data.entidad} | <strong>Condiciones:</strong> ${data.tiempo}</p>
    <ol class="step-list">
      ${pasosHTML}
    </ol>
    <a href="${data.url}" target="_blank" rel="noopener" class="btn btn-primary">${data.textoBoton} →</a>
  `;
}

renderTramite('autorreconocimiento');
tramiteSelect.addEventListener('change', (e) => {
  renderTramite(e.target.value);
});
