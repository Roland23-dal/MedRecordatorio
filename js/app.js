/**
 * ==========================================================================
 * MedRecordatorio - Lógica y Datos Compartidos (js/app.js)
 * Sistema de recordatorio de medicamentos y citas médicas
 * ==========================================================================
 */

// ==========================================================================
// 1. DATOS DE EJEMPLO (Estructura lista para conectar a API Flask)
// ==========================================================================

/**
 * Usuarios predefinidos para autenticación y pruebas
 */
const USUARIOS_SISTEMA = [
  {
    usuario: "admin",
    clave: "1234",
    rol: "personal_salud",
    nombreCompleto: "Dr. Carlos Rivas",
    cargo: "Médico Geriatra",
    redireccion: "panel.html"
  },
  {
    usuario: "45871236",
    clave: "1234",
    rol: "paciente",
    nombreCompleto: "Rosa Quispe",
    edad: 72,
    dni: "45871236",
    diagnosticos: ["Hipertensión Arterial (HTA)", "Diabetes Mellitus Tipo 2 (DM2)"],
    redireccion: "agenda.html"
  },
  {
    usuario: "cuidador",
    clave: "1234",
    rol: "cuidador",
    nombreCompleto: "María Quispe",
    parentesco: "Hija y cuidadora principal",
    pacienteAsignado: "Rosa Quispe",
    redireccion: "cuidador.html"
  }
];

/**
 * Datos estadísticos y operacionales para el Panel Principal (panel.html)
 */
const DATOS_PANEL = {
  kpis: [
    {
      id: "pacientes-activos",
      titulo: "Pacientes activos",
      valor: 128,
      icono: "bi-people-fill",
      claseBorde: "kpi-borde-primario",
      claseIcono: "kpi-icono-primario"
    },
    {
      id: "tomas-confirmadas",
      titulo: "Tomas confirmadas hoy",
      valor: 312,
      icono: "bi-check2-circle",
      claseBorde: "kpi-borde-exito",
      claseIcono: "kpi-icono-exito"
    },
    {
      id: "dosis-omitidas",
      titulo: "Dosis omitidas hoy",
      valor: 9,
      icono: "bi-exclamation-octagon-fill",
      claseBorde: "kpi-borde-peligro",
      claseIcono: "kpi-icono-peligro"
    },
    {
      id: "citas-hoy",
      titulo: "Citas de hoy",
      valor: 14,
      icono: "bi-calendar2-check-fill",
      claseBorde: "kpi-borde-advertencia",
      claseIcono: "kpi-icono-advertencia"
    }
  ],
  adherenciaSemanal: {
    dias: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
    valores: [88, 90, 85, 87, 82, 79, 86],
    metaPorcentaje: 85
  },
  estadoTomas: {
    etiquetas: ["A tiempo", "Con retraso", "Omitidas"],
    porcentajes: [77, 8, 15],
    colores: ["#2E8B57", "#D99A00", "#C0392B"],
    adherenciaTotal: 85
  },
  dosisOmitidasRecientes: [
    { paciente: "Julio Mamani", medicamento: "Losartán 50 mg", hora: "13:00", estado: "Omitida hace 2 h" },
    { paciente: "Manuel Flores", medicamento: "Losartán 50 mg", hora: "12:00", estado: "Omitida hace 3 h" },
    { paciente: "Gloria Soto", medicamento: "Metformina 850 mg", hora: "08:00", estado: "Omitida hoy mañana" }
  ],
  proximasCitasHoy: [
    { hora: "15:00", paciente: "Elena Paz", especialidad: "Endocrinología", consultorio: "Consultorio 12" },
    { hora: "15:30", paciente: "Andrés Vega", especialidad: "Cardiología", consultorio: "Consultorio 4" },
    { hora: "16:00", paciente: "Teresa Huamán", especialidad: "Medicina general", consultorio: "Consultorio 8" }
  ]
};

/**
 * Catálogo maestro de pacientes para la gestión (CRUD) en pacientes.html
 */
let LISTA_PACIENTES_GESTION = [
  {
    id: 1,
    dni: "45871236",
    nombre: "Rosa Quispe",
    edad: 72,
    fechaNacimiento: "1954-04-12",
    diagnostico: "HTA y DM2",
    telefono: "987654321",
    cuidadorNombre: "Luis Quispe",
    cuidadorParentesco: "Hijo",
    cuidadorTelefono: "987112233",
    adherencia: 93,
    medicamentos: [
      { nombre: "Losartán", dosis: "50 mg", horario: "08:00", frecuencia: "Cada 24 horas" },
      { nombre: "Metformina", dosis: "850 mg", horario: "13:00", frecuencia: "Cada 12 horas" },
      { nombre: "Atorvastatina", dosis: "20 mg", horario: "21:00", frecuencia: "Cada 24 horas" }
    ]
  },
  {
    id: 2,
    dni: "32145698",
    nombre: "Julio Mamani",
    edad: 68,
    fechaNacimiento: "1958-08-20",
    diagnostico: "HTA",
    telefono: "984123456",
    cuidadorNombre: "Ana Mamani",
    cuidadorParentesco: "Hija",
    cuidadorTelefono: "984998877",
    adherencia: 78,
    medicamentos: [
      { nombre: "Losartán", dosis: "50 mg", horario: "08:00", frecuencia: "Cada 24 horas" },
      { nombre: "Amlodipino", dosis: "5 mg", horario: "20:00", frecuencia: "Cada 24 horas" }
    ]
  },
  {
    id: 3,
    dni: "27896541",
    nombre: "Carmen Ruiz",
    edad: 75,
    fechaNacimiento: "1951-02-14",
    diagnostico: "Dislipidemia",
    telefono: "971234567",
    cuidadorNombre: "Pedro Ruiz",
    cuidadorParentesco: "Hijo",
    cuidadorTelefono: "971556677",
    adherencia: 88,
    medicamentos: [
      { nombre: "Atorvastatina", dosis: "20 mg", horario: "21:00", frecuencia: "Cada 24 horas" },
      { nombre: "Omega 3", dosis: "1000 mg", horario: "13:00", frecuencia: "Cada 24 horas" }
    ]
  },
  {
    id: 4,
    dni: "40125879",
    nombre: "Elena Paz",
    edad: 70,
    fechaNacimiento: "1956-11-05",
    diagnostico: "DM2",
    telefono: "965874123",
    cuidadorNombre: "María Paz",
    cuidadorParentesco: "Hija",
    cuidadorTelefono: "965332211",
    adherencia: 95,
    medicamentos: [
      { nombre: "Metformina", dosis: "850 mg", horario: "08:00", frecuencia: "Cada 12 horas" },
      { nombre: "Glibenclamida", dosis: "5 mg", horario: "08:00", frecuencia: "Cada 24 horas" }
    ]
  },
  {
    id: 5,
    dni: "18965423",
    nombre: "Manuel Flores",
    edad: 81,
    fechaNacimiento: "1945-06-18",
    diagnostico: "HTA e ICC",
    telefono: "954789632",
    cuidadorNombre: "Rosa Flores",
    cuidadorParentesco: "Hija",
    cuidadorTelefono: "954665544",
    adherencia: 64,
    medicamentos: [
      { nombre: "Enalapril", dosis: "10 mg", horario: "08:00", frecuencia: "Cada 12 horas" },
      { nombre: "Furosemida", dosis: "40 mg", horario: "08:00", frecuencia: "Cada 24 horas" },
      { nombre: "Espironolactona", dosis: "25 mg", horario: "14:00", frecuencia: "Cada 24 horas" }
    ]
  },
  {
    id: 6,
    dni: "43217896",
    nombre: "Teresa Huamán",
    edad: 66,
    fechaNacimiento: "1960-03-30",
    diagnostico: "Hipotiroidismo",
    telefono: "945123789",
    cuidadorNombre: "José Huamán",
    cuidadorParentesco: "Hijo",
    cuidadorTelefono: "945887766",
    adherencia: 90,
    medicamentos: [
      { nombre: "Levotiroxina", dosis: "50 mcg", horario: "07:00", frecuencia: "En ayunas" },
      { nombre: "Calcio + Vit D", dosis: "600 mg", horario: "14:00", frecuencia: "Cada 24 horas" }
    ]
  },
  {
    id: 7,
    dni: "29874561",
    nombre: "Andrés Vega",
    edad: 73,
    fechaNacimiento: "1953-09-09",
    diagnostico: "HTA",
    telefono: "932145698",
    cuidadorNombre: "Lucía Vega",
    cuidadorParentesco: "Esposa",
    cuidadorTelefono: "932445566",
    adherencia: 84,
    medicamentos: [
      { nombre: "Losartán", dosis: "50 mg", horario: "08:00", frecuencia: "Cada 24 horas" },
      { nombre: "Aspirina 100", dosis: "100 mg", horario: "13:00", frecuencia: "Cada 24 horas" }
    ]
  },
  {
    id: 8,
    dni: "36521478",
    nombre: "Gloria Soto",
    edad: 77,
    fechaNacimiento: "1949-12-25",
    diagnostico: "DM2 y HTA",
    telefono: "921456987",
    cuidadorNombre: "Carlos Soto",
    cuidadorParentesco: "Hijo",
    cuidadorTelefono: "921778899",
    adherencia: 71,
    medicamentos: [
      { nombre: "Metformina", dosis: "850 mg", horario: "12:00", frecuencia: "Cada 12 horas" },
      { nombre: "Losartán", dosis: "50 mg", horario: "08:00", frecuencia: "Cada 24 horas" }
    ]
  }
];

// ==========================================================================
// 2. GESTIÓN DE SESIÓN (sessionStorage)
// ==========================================================================

const CLAVE_SESION = "medrecordatorio_sesion_activa";

function guardarSesion(datosUsuario) {
  sessionStorage.setItem(CLAVE_SESION, JSON.stringify(datosUsuario));
}

function obtenerSesion() {
  const datos = sessionStorage.getItem(CLAVE_SESION);
  return datos ? JSON.parse(datos) : null;
}

function cerrarSesion() {
  sessionStorage.removeItem(CLAVE_SESION);
  window.location.href = "login.html";
}

function protegerRuta(rolesPermitidos = []) {
  const sesion = obtenerSesion();
  if (!sesion) {
    window.location.href = "login.html";
    return null;
  }
  if (rolesPermitidos.length > 0 && !rolesPermitidos.includes(sesion.rol)) {
    if (sesion.rol === "paciente") window.location.href = "agenda.html";
    else if (sesion.rol === "cuidador") window.location.href = "cuidador.html";
    else window.location.href = "panel.html";
    return null;
  }
  return sesion;
}

// ==========================================================================
// 3. ENRUTADOR Y EVENTOS GLOBALES
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  // Login
  const formularioLogin = document.getElementById("formulario-login");
  if (formularioLogin) {
    inicializarVistaLogin(formularioLogin);
  }

  // Panel Principal
  const vistaPanel = document.getElementById("vista-panel-salud");
  if (vistaPanel) {
    inicializarPanelSalud();
  }

  // Gestión de Pacientes
  const vistaPacientes = document.getElementById("vista-pacientes-salud");
  if (vistaPacientes) {
    inicializarGestionPacientes();
  }

  // Registro de Tratamientos
  const vistaTratamientos = document.getElementById("vista-tratamientos-salud");
  if (vistaTratamientos) {
    inicializarRegistroTratamientos();
  }

  // Agenda del Paciente (agenda.html)
  const vistaAgendaPaciente = document.getElementById("vista-agenda-paciente");
  if (vistaAgendaPaciente) {
    inicializarAgendaPaciente();
  }

  // Vista del Cuidador (cuidador.html)
  const vistaCuidador = document.getElementById("vista-cuidador-principal");
  if (vistaCuidador) {
    inicializarVistaCuidador();
  }
});

// ==========================================================================
// 4. CONTROLADOR DE LOGIN (login.html)
// ==========================================================================

function inicializarVistaLogin(formulario) {
  const inputUsuario = document.getElementById("input-usuario");
  const inputClave = document.getElementById("input-clave");
  const btnToggleClave = document.getElementById("btn-toggle-clave");
  const btnIngresar = document.getElementById("btn-ingresar");
  const contenedorAlerta = document.getElementById("contenedor-alerta");

  const errorUsuario = document.getElementById("error-usuario");
  const errorClave = document.getElementById("error-clave");

  if (btnToggleClave && inputClave) {
    btnToggleClave.addEventListener("click", () => {
      const tipoActual = inputClave.getAttribute("type");
      const icono = btnToggleClave.querySelector("i");

      if (tipoActual === "password") {
        inputClave.setAttribute("type", "text");
        btnToggleClave.setAttribute("aria-label", "Ocultar contraseña");
        if (icono) {
          icono.classList.remove("bi-eye");
          icono.classList.add("bi-eye-slash");
        }
      } else {
        inputClave.setAttribute("type", "password");
        btnToggleClave.setAttribute("aria-label", "Mostrar contraseña");
        if (icono) {
          icono.classList.remove("bi-eye-slash");
          icono.classList.add("bi-eye");
        }
      }
    });
  }

  inputUsuario.addEventListener("input", () => {
    limpiarErrorCampo(inputUsuario, errorUsuario);
    ocultarAlerta(contenedorAlerta);
  });

  inputClave.addEventListener("input", () => {
    limpiarErrorCampo(inputClave, errorClave);
    ocultarAlerta(contenedorAlerta);
  });

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    ocultarAlerta(contenedorAlerta);

    const valorUsuario = inputUsuario.value.trim();
    const valorClave = inputClave.value.trim();

    let esValido = true;

    if (!valorUsuario) {
      mostrarErrorCampo(inputUsuario, errorUsuario, "Por favor, ingresa tu DNI o usuario.");
      esValido = false;
    } else {
      limpiarErrorCampo(inputUsuario, errorUsuario);
    }

    if (!valorClave) {
      mostrarErrorCampo(inputClave, errorClave, "Por favor, ingresa tu contraseña.");
      esValido = false;
    } else {
      limpiarErrorCampo(inputClave, errorClave);
    }

    if (!esValido) return;

    activarBotonCarga(btnIngresar);

    setTimeout(() => {
      const usuarioEncontrado = USUARIOS_SISTEMA.find(
        (u) => u.usuario.toLowerCase() === valorUsuario.toLowerCase() && u.clave === valorClave
      );

      if (usuarioEncontrado) {
        guardarSesion({
          usuario: usuarioEncontrado.usuario,
          rol: usuarioEncontrado.rol,
          nombreCompleto: usuarioEncontrado.nombreCompleto,
          cargo: usuarioEncontrado.cargo || null,
          dni: usuarioEncontrado.dni || null,
          fechaIngreso: new Date().toISOString()
        });

        window.location.href = usuarioEncontrado.redireccion;
      } else {
        desactivarBotonCarga(btnIngresar);
        mostrarAlerta(contenedorAlerta, "Usuario o contraseña incorrectos.");
        inputClave.value = "";
        inputClave.focus();
      }
    }, 600);
  });
}

function mostrarErrorCampo(inputElemento, errorElemento, mensaje) {
  inputElemento.classList.add("is-invalid");
  if (errorElemento) {
    errorElemento.textContent = mensaje;
    errorElemento.classList.remove("d-none");
  }
}

function limpiarErrorCampo(inputElemento, errorElemento) {
  inputElemento.classList.remove("is-invalid");
  if (errorElemento) {
    errorElemento.textContent = "";
    errorElemento.classList.add("d-none");
  }
}

function mostrarAlerta(contenedor, mensaje) {
  if (!contenedor) return;
  contenedor.innerHTML = `
    <div class="alerta-med alerta-peligro" role="alert">
      <i class="bi bi-exclamation-triangle-fill flex-shrink-0"></i>
      <div>${mensaje}</div>
    </div>
  `;
  contenedor.classList.remove("d-none");
}

function ocultarAlerta(contenedor) {
  if (!contenedor) return;
  contenedor.innerHTML = "";
  contenedor.classList.add("d-none");
}

function activarBotonCarga(boton) {
  boton.disabled = true;
  boton.dataset.textoOriginal = boton.innerHTML;
  boton.innerHTML = `
    <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
    <span>Ingresando...</span>
  `;
}

function desactivarBotonCarga(boton) {
  boton.disabled = false;
  if (boton.dataset.textoOriginal) {
    boton.innerHTML = boton.dataset.textoOriginal;
  }
}

function rellenarCredencialDemo(usuario, clave) {
  const inputUsuario = document.getElementById("input-usuario");
  const inputClave = document.getElementById("input-clave");
  if (inputUsuario && inputClave) {
    inputUsuario.value = usuario;
    inputClave.value = clave;
    inputUsuario.dispatchEvent(new Event("input"));
    inputClave.dispatchEvent(new Event("input"));
  }
}
window.rellenarCredencialDemo = rellenarCredencialDemo;

// ==========================================================================
// 5. CONTROLADOR DEL PANEL DE SALUD (panel.html)
// ==========================================================================

function inicializarPanelSalud() {
  const sesion = protegerRuta(["personal_salud"]);
  if (!sesion) return;

  const nombreElemento = document.getElementById("usuario-nombre-topbar");
  if (nombreElemento) {
    nombreElemento.textContent = sesion.nombreCompleto || "Dr. Carlos Rivas";
  }

  document.querySelectorAll(".accion-cerrar-sesion").forEach((boton) => {
    boton.addEventListener("click", (e) => {
      e.preventDefault();
      cerrarSesion();
    });
  });

  renderizarTarjetasKPI();
  renderizarGraficoBarras();
  renderizarGraficoDona();
  renderizarListasPanel();
}

function renderizarTarjetasKPI() {
  const contenedorKPIs = document.getElementById("contenedor-kpis");
  if (!contenedorKPIs) return;

  const html = DATOS_PANEL.kpis.map((kpi) => `
    <div class="col-12 col-sm-6 col-xl-3">
      <div class="tarjeta-kpi ${kpi.claseBorde}">
        <div>
          <div class="kpi-titulo">${kpi.titulo}</div>
          <div class="kpi-valor">${kpi.valor}</div>
        </div>
        <div class="kpi-icono ${kpi.claseIcono}" aria-hidden="true">
          <i class="bi ${kpi.icono}"></i>
        </div>
      </div>
    </div>
  `).join("");

  contenedorKPIs.innerHTML = html;
}

function renderizarGraficoBarras() {
  const canvas = document.getElementById("grafico-adherencia-semanal");
  if (!canvas || typeof Chart === "undefined") return;

  const datos = DATOS_PANEL.adherenciaSemanal;
  const ctx = canvas.getContext("2d");

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: datos.dias,
      datasets: [
        {
          label: "Adherencia lograda (%)",
          data: datos.valores,
          backgroundColor: "#1A9AA0",
          borderRadius: 8,
          barPercentage: 0.6,
          order: 2
        },
        {
          label: `Meta (${datos.metaPorcentaje}%)`,
          data: datos.dias.map(() => datos.metaPorcentaje),
          type: "line",
          borderColor: "#C0392B",
          borderWidth: 2,
          borderDash: [6, 6],
          pointRadius: 0,
          fill: false,
          order: 1
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "top",
          labels: {
            font: { family: "Inter", size: 12 },
            usePointStyle: true,
            boxWidth: 8
          }
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              return ` ${context.dataset.label}: ${context.parsed.y}%`;
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: false,
          min: 60,
          max: 100,
          ticks: {
            stepSize: 10,
            callback: (v) => `${v}%`,
            font: { family: "Inter" }
          },
          grid: { color: "#E5E7EB" }
        },
        x: {
          grid: { display: false },
          ticks: { font: { family: "Inter" } }
        }
      }
    }
  });
}

function renderizarGraficoDona() {
  const canvas = document.getElementById("grafico-estado-tomas");
  if (!canvas || typeof Chart === "undefined") return;

  const datos = DATOS_PANEL.estadoTomas;
  const ctx = canvas.getContext("2d");

  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: datos.etiquetas,
      datasets: [
        {
          data: datos.porcentajes,
          backgroundColor: datos.colores,
          borderWidth: 2,
          borderColor: "#FFFFFF",
          hoverOffset: 4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "75%",
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            usePointStyle: true,
            padding: 16,
            font: { family: "Inter", size: 12 }
          }
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              return ` ${context.label}: ${context.parsed}%`;
            }
          }
        }
      }
    }
  });
}

function renderizarListasPanel() {
  const contenedorDosis = document.getElementById("lista-dosis-omitidas");
  if (contenedorDosis) {
    const htmlDosis = DATOS_PANEL.dosisOmitidasRecientes.map((item) => `
      <li class="lista-item-med">
        <div class="d-flex align-items-center gap-3">
          <div class="kpi-icono kpi-icono-peligro rounded-circle" style="width: 40px; height: 40px; font-size: 1.1rem;" aria-hidden="true">
            <i class="bi bi-capsule"></i>
          </div>
          <div>
            <div class="fw-bold text-dark">${item.paciente}</div>
            <div class="small text-muted">${item.medicamento}</div>
          </div>
        </div>
        <div class="text-end">
          <span class="badge-omitida">${item.hora}</span>
          <div class="small text-muted mt-1" style="font-size: 0.75rem;">${item.estado}</div>
        </div>
      </li>
    `).join("");

    contenedorDosis.innerHTML = htmlDosis;
  }

  const contenedorCitas = document.getElementById("lista-citas-hoy");
  if (contenedorCitas) {
    const htmlCitas = DATOS_PANEL.proximasCitasHoy.map((item) => `
      <li class="lista-item-med">
        <div class="d-flex align-items-center gap-3">
          <div class="kpi-icono kpi-icono-primario rounded-circle" style="width: 40px; height: 40px; font-size: 1.1rem;" aria-hidden="true">
            <i class="bi bi-calendar-event"></i>
          </div>
          <div>
            <div class="fw-bold text-dark">${item.paciente}</div>
            <div class="small text-muted">${item.especialidad} &bull; ${item.consultorio}</div>
          </div>
        </div>
        <div class="text-end">
          <span class="badge-cita">${item.hora}</span>
        </div>
      </li>
    `).join("");

    contenedorCitas.innerHTML = htmlCitas;
  }
}

// ==========================================================================
// 6. CONTROLADOR DE GESTIÓN DE PACIENTES (pacientes.html)
// ==========================================================================

// Variables de estado para la vista de pacientes
let estadoPacientes = {
  terminoBusqueda: "",
  filtroDiagnostico: "Todos",
  paginaActual: 1,
  pacientesPorPagina: 8,
  pacienteSeleccionadoEliminar: null,
  modalFormularioInstancia: null,
  modalDetalleInstancia: null,
  modalEliminarInstancia: null
};

/**
 * Inicializa la vista de pacientes: eventos, filtros, modales y renderizado
 */
function inicializarGestionPacientes() {
  const sesion = protegerRuta(["personal_salud"]);
  if (!sesion) return;

  const nombreElemento = document.getElementById("usuario-nombre-topbar");
  if (nombreElemento) {
    nombreElemento.textContent = sesion.nombreCompleto || "Dr. Carlos Rivas";
  }

  // Cerrar sesión
  document.querySelectorAll(".accion-cerrar-sesion").forEach((boton) => {
    boton.addEventListener("click", (e) => {
      e.preventDefault();
      cerrarSesion();
    });
  });

  // Inicializar instancias de modales Bootstrap
  const elModalForm = document.getElementById("modal-paciente-form");
  if (elModalForm && typeof bootstrap !== "undefined") {
    estadoPacientes.modalFormularioInstancia = new bootstrap.Modal(elModalForm);
  }

  const elModalDetalle = document.getElementById("modal-paciente-detalle");
  if (elModalDetalle && typeof bootstrap !== "undefined") {
    estadoPacientes.modalDetalleInstancia = new bootstrap.Modal(elModalDetalle);
  }

  const elModalEliminar = document.getElementById("modal-confirmar-eliminar");
  if (elModalEliminar && typeof bootstrap !== "undefined") {
    estadoPacientes.modalEliminarInstancia = new bootstrap.Modal(elModalEliminar);
  }

  // Buscador en tiempo real
  const inputBusqueda = document.getElementById("input-busqueda-paciente");
  if (inputBusqueda) {
    inputBusqueda.addEventListener("input", (e) => {
      estadoPacientes.terminoBusqueda = e.target.value.trim().toLowerCase();
      estadoPacientes.paginaActual = 1; // Reiniciar a primera página al filtrar
      renderizarTablaPacientes();
    });
  }

  // Filtro de diagnóstico
  const selectFiltro = document.getElementById("select-filtro-diagnostico");
  if (selectFiltro) {
    selectFiltro.addEventListener("change", (e) => {
      estadoPacientes.filtroDiagnostico = e.target.value;
      estadoPacientes.paginaActual = 1;
      renderizarTablaPacientes();
    });
  }

  // Botón "+ Nuevo paciente"
  const btnNuevoPaciente = document.getElementById("btn-nuevo-paciente");
  if (btnNuevoPaciente) {
    btnNuevoPaciente.addEventListener("click", () => {
      abrirModalFormulario(null); // null = Modo Creación
    });
  }

  // Formulario de paciente (Guardar/Crear)
  const formPaciente = document.getElementById("form-paciente");
  if (formPaciente) {
    formPaciente.addEventListener("submit", procesarFormularioPaciente);
  }

  // Botón confirmar eliminación
  const btnConfirmarEliminar = document.getElementById("btn-confirmar-eliminar");
  if (btnConfirmarEliminar) {
    btnConfirmarEliminar.addEventListener("click", ejecutarEliminacionPaciente);
  }

  // Render inicial de tabla
  renderizarTablaPacientes();
}

/**
 * Devuelve la lista de pacientes filtrada por término de búsqueda y diagnóstico
 */
function obtenerPacientesFiltrados() {
  return LISTA_PACIENTES_GESTION.filter((paciente) => {
    // 1. Filtro por término (DNI o nombre)
    const coincideTermino =
      !estadoPacientes.terminoBusqueda ||
      paciente.dni.toLowerCase().includes(estadoPacientes.terminoBusqueda) ||
      paciente.nombre.toLowerCase().includes(estadoPacientes.terminoBusqueda);

    // 2. Filtro por Diagnóstico
    let coincideDiagnostico = true;
    if (estadoPacientes.filtroDiagnostico !== "Todos") {
      const diag = paciente.diagnostico.toUpperCase();
      const filtro = estadoPacientes.filtroDiagnostico.toUpperCase();

      if (filtro === "OTROS") {
        coincideDiagnostico = !diag.includes("HTA") && !diag.includes("DM2") && !diag.includes("DISLIPIDEMIA");
      } else {
        coincideDiagnostico = diag.includes(filtro);
      }
    }

    return coincideTermino && coincideDiagnostico;
  });
}

/**
 * Genera el badge HTML de adherencia según el umbral de color
 * Verde: >= 85%, Ámbar: 70% - 84%, Rojo: < 70%
 */
function obtenerBadgeAdherencia(adherencia) {
  if (adherencia >= 85) {
    return `<span class="badge-adherencia adherencia-alta"><i class="bi bi-check-circle-fill me-1"></i>${adherencia}%</span>`;
  } else if (adherencia >= 70) {
    return `<span class="badge-adherencia adherencia-media"><i class="bi bi-exclamation-circle-fill me-1"></i>${adherencia}%</span>`;
  } else {
    return `<span class="badge-adherencia adherencia-baja"><i class="bi bi-x-circle-fill me-1"></i>${adherencia}%</span>`;
  }
}

/**
 * Renderiza la tabla y los controles de paginación
 */
function renderizarTablaPacientes() {
  const cuerpoTabla = document.getElementById("tabla-pacientes-cuerpo");
  const contenedorPaginacion = document.getElementById("contenedor-paginacion");
  const infoRegistros = document.getElementById("info-paginacion-registros");

  if (!cuerpoTabla) return;

  const filtrados = obtenerPacientesFiltrados();
  const total = filtrados.length;
  const totalPaginas = Math.ceil(total / estadoPacientes.pacientesPorPagina) || 1;

  if (estadoPacientes.paginaActual > totalPaginas) {
    estadoPacientes.paginaActual = totalPaginas;
  }

  const inicio = (estadoPacientes.paginaActual - 1) * estadoPacientes.pacientesPorPagina;
  const fin = Math.min(inicio + estadoPacientes.pacientesPorPagina, total);
  const pacientesPagina = filtrados.slice(inicio, fin);

  if (pacientesPagina.length === 0) {
    cuerpoTabla.innerHTML = `
      <tr>
        <td colspan="7" class="text-center py-5 text-muted">
          <i class="bi bi-search fs-2 d-block mb-2 text-secondary"></i>
          No se encontraron pacientes con los criterios de búsqueda seleccionados.
        </td>
      </tr>
    `;
    if (infoRegistros) infoRegistros.textContent = "Mostrando 0 de 0 pacientes";
    if (contenedorPaginacion) contenedorPaginacion.innerHTML = "";
    return;
  }

  // Generar filas
  const filasHTML = pacientesPagina.map((p) => `
    <tr>
      <td class="fw-bold" style="color: var(--color-primario);">${p.dni}</td>
      <td>
        <div class="fw-semibold text-dark">${p.nombre}</div>
      </td>
      <td>${p.edad} años</td>
      <td>
        <span class="badge bg-light text-dark border px-2 py-1">${p.diagnostico}</span>
      </td>
      <td>
        <div class="text-dark small fw-medium">${p.cuidadorNombre}</div>
        <div class="text-muted" style="font-size: 0.75rem;">(${p.cuidadorParentesco})</div>
      </td>
      <td>${obtenerBadgeAdherencia(p.adherencia)}</td>
      <td>
        <div class="d-flex align-items-center gap-1 flex-wrap">
          <button class="btn-accion btn-accion-ver" onclick="abrirModalDetalle(${p.id})" title="Ver detalle y tratamientos">
            <i class="bi bi-eye"></i> Ver
          </button>
          <button class="btn-accion btn-accion-editar" onclick="abrirModalFormulario(${p.id})" title="Editar paciente">
            <i class="bi bi-pencil"></i> Editar
          </button>
          <button class="btn-accion btn-accion-eliminar" onclick="abrirModalEliminar(${p.id})" title="Eliminar paciente">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join("");

  cuerpoTabla.innerHTML = filasHTML;

  // Actualizar resumen de registros
  if (infoRegistros) {
    infoRegistros.textContent = `Mostrando ${inicio + 1} a ${fin} de ${total} paciente${total === 1 ? "" : "s"}`;
  }

  // Generar Paginación
  renderizarPaginacion(totalPaginas);
}

/**
 * Renderiza los botones de página
 */
function renderizarPaginacion(totalPaginas) {
  const contenedor = document.getElementById("contenedor-paginacion");
  if (!contenedor) return;

  if (totalPaginas <= 1) {
    contenedor.innerHTML = "";
    return;
  }

  let html = `
    <li class="page-item ${estadoPacientes.paginaActual === 1 ? "disabled" : ""}">
      <button class="page-link" onclick="cambiarPagina(${estadoPacientes.paginaActual - 1})" aria-label="Página anterior">
        &laquo;
      </button>
    </li>
  `;

  for (let i = 1; i <= totalPaginas; i++) {
    html += `
      <li class="page-item ${estadoPacientes.paginaActual === i ? "active" : ""}">
        <button class="page-link" onclick="cambiarPagina(${i})">${i}</button>
      </li>
    `;
  }

  html += `
    <li class="page-item ${estadoPacientes.paginaActual === totalPaginas ? "disabled" : ""}">
      <button class="page-link" onclick="cambiarPagina(${estadoPacientes.paginaActual + 1})" aria-label="Página siguiente">
        &raquo;
      </button>
    </li>
  `;

  contenedor.innerHTML = html;
}

function cambiarPagina(numeroPagina) {
  const total = obtenerPacientesFiltrados().length;
  const totalPaginas = Math.ceil(total / estadoPacientes.pacientesPorPagina) || 1;
  if (numeroPagina >= 1 && numeroPagina <= totalPaginas) {
    estadoPacientes.paginaActual = numeroPagina;
    renderizarTablaPacientes();
  }
}
window.cambiarPagina = cambiarPagina;

/**
 * Abre el modal con la vista de detalle y tratamientos actuales
 */
function abrirModalDetalle(pacienteId) {
  const paciente = LISTA_PACIENTES_GESTION.find((p) => p.id === pacienteId);
  if (!paciente) return;

  document.getElementById("detalle-nombre").textContent = paciente.nombre;
  document.getElementById("detalle-dni").textContent = paciente.dni;
  document.getElementById("detalle-edad").textContent = `${paciente.edad} años`;
  document.getElementById("detalle-nacimiento").textContent = paciente.fechaNacimiento || "No registrada";
  document.getElementById("detalle-telefono").textContent = paciente.telefono || "No registrado";
  document.getElementById("detalle-diagnostico").textContent = paciente.diagnostico;
  document.getElementById("detalle-adherencia-badge").innerHTML = obtenerBadgeAdherencia(paciente.adherencia);

  // Cuidador
  document.getElementById("detalle-cuidador-nombre").textContent = paciente.cuidadorNombre;
  document.getElementById("detalle-cuidador-parentesco").textContent = paciente.cuidadorParentesco;
  document.getElementById("detalle-cuidador-telefono").textContent = paciente.cuidadorTelefono || "No registrado";

  // Tratamientos actuales
  const contenedorTratamientos = document.getElementById("detalle-lista-tratamientos");
  if (contenedorTratamientos) {
    if (paciente.medicamentos && paciente.medicamentos.length > 0) {
      contenedorTratamientos.innerHTML = paciente.medicamentos.map((med) => `
        <li class="lista-item-med">
          <div class="d-flex align-items-center gap-3">
            <div class="kpi-icono kpi-icono-primario rounded-3" style="width: 38px; height: 38px; font-size: 1.1rem;">
              <i class="bi bi-capsule"></i>
            </div>
            <div>
              <div class="fw-bold text-dark">${med.nombre} <span class="badge bg-secondary-subtle text-dark border ms-1">${med.dosis}</span></div>
              <div class="small text-muted">${med.frecuencia || "Tratamiento diario"}</div>
            </div>
          </div>
          <span class="badge-hora"><i class="bi bi-clock me-1"></i>${med.horario}</span>
        </li>
      `).join("");
    } else {
      contenedorTratamientos.innerHTML = `<li class="p-3 text-muted text-center small">No tiene medicamentos registrados actualmente.</li>`;
    }
  }

  if (estadoPacientes.modalDetalleInstancia) {
    estadoPacientes.modalDetalleInstancia.show();
  }
}
window.abrirModalDetalle = abrirModalDetalle;

/**
 * Abre el modal de formulario para Nuevo o Editar
 */
function abrirModalFormulario(pacienteId = null) {
  const form = document.getElementById("form-paciente");
  if (!form) return;

  // Limpiar errores previos
  form.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
  form.querySelectorAll(".mensaje-error").forEach((el) => {
    el.textContent = "";
    el.classList.add("d-none");
  });

  const tituloModal = document.getElementById("modal-paciente-titulo");

  if (pacienteId) {
    // MODO EDITAR
    const p = LISTA_PACIENTES_GESTION.find((item) => item.id === pacienteId);
    if (!p) return;

    tituloModal.innerHTML = `<i class="bi bi-pencil-square me-2"></i>Editar Paciente`;
    document.getElementById("paciente-id").value = p.id;
    document.getElementById("paciente-dni").value = p.dni;
    document.getElementById("paciente-nombre").value = p.nombre;
    document.getElementById("paciente-nacimiento").value = p.fechaNacimiento || "";
    document.getElementById("paciente-diagnostico").value = p.diagnostico;
    document.getElementById("paciente-telefono").value = p.telefono || "";
    document.getElementById("paciente-cuidador-nombre").value = p.cuidadorNombre;
    document.getElementById("paciente-cuidador-parentesco").value = p.cuidadorParentesco;
    document.getElementById("paciente-cuidador-telefono").value = p.cuidadorTelefono || "";
  } else {
    // MODO NUEVO
    tituloModal.innerHTML = `<i class="bi bi-person-plus-fill me-2"></i>Nuevo Paciente`;
    form.reset();
    document.getElementById("paciente-id").value = "";
  }

  if (estadoPacientes.modalFormularioInstancia) {
    estadoPacientes.modalFormularioInstancia.show();
  }
}
window.abrirModalFormulario = abrirModalFormulario;

/**
 * Procesa el envío del formulario (Nuevo / Editar) con validaciones completas
 */
function procesarFormularioPaciente(evento) {
  evento.preventDefault();

  const idVal = document.getElementById("paciente-id").value;
  const esEdicion = !!idVal;

  const inputDni = document.getElementById("paciente-dni");
  const inputNombre = document.getElementById("paciente-nombre");
  const inputNacimiento = document.getElementById("paciente-nacimiento");
  const inputDiagnostico = document.getElementById("paciente-diagnostico");
  const inputTelefono = document.getElementById("paciente-telefono");
  const inputCuidadorNombre = document.getElementById("paciente-cuidador-nombre");
  const inputCuidadorParentesco = document.getElementById("paciente-cuidador-parentesco");
  const inputCuidadorTelefono = document.getElementById("paciente-cuidador-telefono");

  let esValido = true;

  // Validación DNI: 8 dígitos numéricos
  const dniVal = inputDni.value.trim();
  const errorDni = document.getElementById("error-paciente-dni");
  if (!/^\d{8}$/.test(dniVal)) {
    mostrarErrorCampo(inputDni, errorDni, "El DNI debe tener exactamente 8 dígitos numéricos.");
    esValido = false;
  } else {
    // Comprobar DNI duplicado
    const yaExiste = LISTA_PACIENTES_GESTION.some((p) => p.dni === dniVal && p.id !== parseInt(idVal));
    if (yaExiste) {
      mostrarErrorCampo(inputDni, errorDni, "Ya existe un paciente registrado con este DNI.");
      esValido = false;
    } else {
      limpiarErrorCampo(inputDni, errorDni);
    }
  }

  // Validación Nombre
  const nombreVal = inputNombre.value.trim();
  const errorNombre = document.getElementById("error-paciente-nombre");
  if (nombreVal.length < 3) {
    mostrarErrorCampo(inputNombre, errorNombre, "Ingresa el nombre completo (mínimo 3 letras).");
    esValido = false;
  } else {
    limpiarErrorCampo(inputNombre, errorNombre);
  }

  // Validación Fecha de Nacimiento
  const nacimientoVal = inputNacimiento.value;
  const errorNacimiento = document.getElementById("error-paciente-nacimiento");
  if (!nacimientoVal) {
    mostrarErrorCampo(inputNacimiento, errorNacimiento, "Selecciona la fecha de nacimiento.");
    esValido = false;
  } else {
    limpiarErrorCampo(inputNacimiento, errorNacimiento);
  }

  // Validación Diagnóstico
  const diagnosticoVal = inputDiagnostico.value.trim();
  const errorDiagnostico = document.getElementById("error-paciente-diagnostico");
  if (!diagnosticoVal) {
    mostrarErrorCampo(inputDiagnostico, errorDiagnostico, "Ingresa o selecciona al menos un diagnóstico.");
    esValido = false;
  } else {
    limpiarErrorCampo(inputDiagnostico, errorDiagnostico);
  }

  // Validación Teléfono del Paciente (9 dígitos si se ingresa)
  const telefonoVal = inputTelefono.value.trim();
  const errorTelefono = document.getElementById("error-paciente-telefono");
  if (!/^\d{9}$/.test(telefonoVal)) {
    mostrarErrorCampo(inputTelefono, errorTelefono, "El teléfono celular debe tener 9 dígitos.");
    esValido = false;
  } else {
    limpiarErrorCampo(inputTelefono, errorTelefono);
  }

  // Validación Cuidador Nombre
  const cuidadorNombreVal = inputCuidadorNombre.value.trim();
  const errorCuidadorNombre = document.getElementById("error-paciente-cuidador-nombre");
  if (cuidadorNombreVal.length < 3) {
    mostrarErrorCampo(inputCuidadorNombre, errorCuidadorNombre, "Ingresa el nombre del cuidador.");
    esValido = false;
  } else {
    limpiarErrorCampo(inputCuidadorNombre, errorCuidadorNombre);
  }

  // Validación Cuidador Parentesco
  const cuidadorParentescoVal = inputCuidadorParentesco.value.trim();
  const errorCuidadorParentesco = document.getElementById("error-paciente-cuidador-parentesco");
  if (!cuidadorParentescoVal) {
    mostrarErrorCampo(inputCuidadorParentesco, errorCuidadorParentesco, "Indica el parentesco (Ej. Hijo/a, Esposo/a).");
    esValido = false;
  } else {
    limpiarErrorCampo(inputCuidadorParentesco, errorCuidadorParentesco);
  }

  // Validación Cuidador Teléfono
  const cuidadorTelefonoVal = inputCuidadorTelefono.value.trim();
  const errorCuidadorTelefono = document.getElementById("error-paciente-cuidador-telefono");
  if (!/^\d{9}$/.test(cuidadorTelefonoVal)) {
    mostrarErrorCampo(inputCuidadorTelefono, errorCuidadorTelefono, "El teléfono del cuidador debe tener 9 dígitos.");
    esValido = false;
  } else {
    limpiarErrorCampo(inputCuidadorTelefono, errorCuidadorTelefono);
  }

  if (!esValido) return;

  // Calcular edad aproximada según nacimiento
  const anioNac = new Date(nacimientoVal).getFullYear();
  const anioActual = new Date().getFullYear();
  const edadCalculada = Math.max(1, anioActual - anioNac);

  if (esEdicion) {
    // ACTUALIZAR PACIENTE EXISTENTE
    const paciente = LISTA_PACIENTES_GESTION.find((p) => p.id === parseInt(idVal));
    if (paciente) {
      paciente.dni = dniVal;
      paciente.nombre = nombreVal;
      paciente.fechaNacimiento = nacimientoVal;
      paciente.edad = edadCalculada;
      paciente.diagnostico = diagnosticoVal;
      paciente.telefono = telefonoVal;
      paciente.cuidadorNombre = cuidadorNombreVal;
      paciente.cuidadorParentesco = cuidadorParentescoVal;
      paciente.cuidadorTelefono = cuidadorTelefonoVal;

      mostrarToast(`Paciente ${paciente.nombre} actualizado correctamente.`, "exito");
    }
  } else {
    // CREAR NUEVO PACIENTE
    const nuevoId = LISTA_PACIENTES_GESTION.length > 0 ? Math.max(...LISTA_PACIENTES_GESTION.map((p) => p.id)) + 1 : 1;
    const nuevoPaciente = {
      id: nuevoId,
      dni: dniVal,
      nombre: nombreVal,
      fechaNacimiento: nacimientoVal,
      edad: edadCalculada,
      diagnostico: diagnosticoVal,
      telefono: telefonoVal,
      cuidadorNombre: cuidadorNombreVal,
      cuidadorParentesco: cuidadorParentescoVal,
      cuidadorTelefono: cuidadorTelefonoVal,
      adherencia: 100, // Comienza con 100% de adherencia por defecto
      medicamentos: []
    };

    LISTA_PACIENTES_GESTION.unshift(nuevoPaciente);
    mostrarToast(`Paciente ${nuevoPaciente.nombre} registrado con éxito.`, "exito");
  }

  if (estadoPacientes.modalFormularioInstancia) {
    estadoPacientes.modalFormularioInstancia.hide();
  }

  renderizarTablaPacientes();
}

/**
 * Abre el modal de confirmación antes de eliminar
 */
function abrirModalEliminar(pacienteId) {
  const paciente = LISTA_PACIENTES_GESTION.find((p) => p.id === pacienteId);
  if (!paciente) return;

  estadoPacientes.pacienteSeleccionadoEliminar = paciente;
  document.getElementById("eliminar-nombre-paciente").textContent = `${paciente.nombre} (DNI: ${paciente.dni})`;

  if (estadoPacientes.modalEliminarInstancia) {
    estadoPacientes.modalEliminarInstancia.show();
  }
}
window.abrirModalEliminar = abrirModalEliminar;

/**
 * Ejecuta la eliminación en el array en memoria
 */
function ejecutarEliminacionPaciente() {
  if (!estadoPacientes.pacienteSeleccionadoEliminar) return;

  const nombre = estadoPacientes.pacienteSeleccionadoEliminar.nombre;
  LISTA_PACIENTES_GESTION = LISTA_PACIENTES_GESTION.filter(
    (p) => p.id !== estadoPacientes.pacienteSeleccionadoEliminar.id
  );

  estadoPacientes.pacienteSeleccionadoEliminar = null;

  if (estadoPacientes.modalEliminarInstancia) {
    estadoPacientes.modalEliminarInstancia.hide();
  }

  mostrarToast(`Se eliminó al paciente ${nombre}.`, "peligro");
  renderizarTablaPacientes();
}

/**
 * Muestra notificación flotante (Toast)
 */
function mostrarToast(mensaje, tipo = "exito") {
  let toastEl = document.getElementById("toast-sistema-med");
  if (!toastEl) {
    toastEl = document.createElement("div");
    toastEl.id = "toast-sistema-med";
    toastEl.className = "toast toast-notificacion align-items-center text-white border-0";
    toastEl.setAttribute("role", "alert");
    toastEl.setAttribute("aria-live", "assertive");
    toastEl.setAttribute("aria-atomic", "true");
    document.body.appendChild(toastEl);
  }

  toastEl.className = `toast toast-notificacion align-items-center text-white border-0 ${
    tipo === "peligro" ? "bg-danger" : "bg-success"
  }`;
  toastEl.innerHTML = `
    <div class="d-flex">
      <div class="toast-body d-flex align-items-center gap-2">
        <i class="bi ${tipo === "peligro" ? "bi-trash" : "bi-check-circle-fill"} fs-5"></i>
        <span>${mensaje}</span>
      </div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Cerrar"></button>
    </div>
  `;

  if (typeof bootstrap !== "undefined") {
    const bsToast = new bootstrap.Toast(toastEl, { delay: 3500 });
    bsToast.show();
  }
}
window.mostrarToast = mostrarToast;

// ==========================================================================
// 7. CONTROLADOR DE TRATAMIENTOS (tratamientos.html)
// ==========================================================================

/**
 * Catálogo de tratamientos registrados en la sesión
 */
let LISTA_TRATAMIENTOS_REGISTRADOS = [
  {
    id: 1,
    pacienteNombre: "Rosa Quispe",
    medicamento: "Losartán 50 mg",
    dosis: "1 tableta",
    frecuencia: "Cada 24 horas",
    horaInicio: "08:00",
    duracionDias: 30,
    esContinuo: true,
    indicaciones: "Tomar por la mañana con abundante agua",
    toleranciaMinutos: 30,
    recordatorioPaciente: true,
    notificarCuidador: true,
    totalTomas: 30
  },
  {
    id: 2,
    pacienteNombre: "Rosa Quispe",
    medicamento: "Metformina 850 mg",
    dosis: "1 tableta",
    frecuencia: "Cada 12 horas",
    horaInicio: "13:00",
    duracionDias: 30,
    esContinuo: true,
    indicaciones: "Con alimentos durante el almuerzo y cena",
    toleranciaMinutos: 30,
    recordatorioPaciente: true,
    notificarCuidador: true,
    totalTomas: 60
  },
  {
    id: 3,
    pacienteNombre: "Julio Mamani",
    medicamento: "Losartán 50 mg",
    dosis: "1 tableta",
    frecuencia: "Cada 24 horas",
    horaInicio: "08:00",
    duracionDias: 15,
    esContinuo: false,
    indicaciones: "Control de presión arterial diario",
    toleranciaMinutos: 30,
    recordatorioPaciente: true,
    notificarCuidador: true,
    totalTomas: 15
  }
];

let modalTomasInstancia = null;

/**
 * Calcula las horas de toma de un día según la frecuencia y la hora inicial
 * @param {string} frecuencia 
 * @param {string} horaInicio (Formato "HH:mm")
 * @returns {Array<string>} Arreglo de horas en formato "HH:mm"
 */
function calcularHorariosTomas(frecuencia, horaInicio) {
  if (!horaInicio) horaInicio = "08:00";
  const partes = horaInicio.split(":");
  const hBase = parseInt(partes[0], 10) || 0;
  const mBase = partes[1] || "00";

  const formatearHora = (horasSumar) => {
    const horaCalculada = (hBase + horasSumar) % 24;
    return `${String(horaCalculada).padStart(2, "0")}:${mBase}`;
  };

  switch (frecuencia) {
    case "Cada 24 horas":
      return [formatearHora(0)];
    case "Cada 12 horas":
      return [formatearHora(0), formatearHora(12)];
    case "3 veces al día":
      // Ejemplo requerido: desde 08:00 genera 08:00, 14:00 y 20:00 (intervalo de 6 horas)
      return [formatearHora(0), formatearHora(6), formatearHora(12)];
    case "Cada 6 horas":
      return [formatearHora(0), formatearHora(6), formatearHora(12), formatearHora(18)];
    default:
      return [formatearHora(0)];
  }
}
window.calcularHorariosTomas = calcularHorariosTomas;

/**
 * Genera el arreglo de tomas para todo el tratamiento
 * @param {Object} tratamiento 
 * @returns {Array<Object>} Arreglo de objetos { fecha, hora, estado: "PENDIENTE" }
 */
function generarTomas(tratamiento) {
  const tomas = [];
  const horarios = calcularHorariosTomas(tratamiento.frecuencia, tratamiento.horaInicio);
  const dias = tratamiento.esContinuo ? 30 : (parseInt(tratamiento.duracionDias) || 1);

  const fechaBase = new Date();

  for (let dia = 0; dia < dias; dia++) {
    const fecha = new Date(fechaBase);
    fecha.setDate(fechaBase.getDate() + dia);

    const diaStr = String(fecha.getDate()).padStart(2, "0");
    const mesStr = String(fecha.getMonth() + 1).padStart(2, "0");
    const anioStr = fecha.getFullYear();
    const fechaFormato = `${diaStr}/${mesStr}/${anioStr}`;

    horarios.forEach((hora) => {
      tomas.push({
        fecha: fechaFormato,
        hora: hora,
        estado: "PENDIENTE",
        paciente: tratamiento.pacienteNombre,
        medicamento: tratamiento.medicamento,
        dosis: tratamiento.dosis
      });
    });
  }

  return tomas;
}
window.generarTomas = generarTomas;

/**
 * Inicializa la vista de registro de tratamientos
 */
function inicializarRegistroTratamientos() {
  const sesion = protegerRuta(["personal_salud"]);
  if (!sesion) return;

  const nombreElemento = document.getElementById("usuario-nombre-topbar");
  if (nombreElemento) {
    nombreElemento.textContent = sesion.nombreCompleto || "Dr. Carlos Rivas";
  }

  // Cerrar sesión
  document.querySelectorAll(".accion-cerrar-sesion").forEach((boton) => {
    boton.addEventListener("click", (e) => {
      e.preventDefault();
      cerrarSesion();
    });
  });

  // Modal para ver tomas generadas
  const elModalTomas = document.getElementById("modal-ver-tomas-generadas");
  if (elModalTomas && typeof bootstrap !== "undefined") {
    modalTomasInstancia = new bootstrap.Modal(elModalTomas);
  }

  // Cargar lista de pacientes en el selector
  poblarSelectorPacientesTratamiento();

  // Elementos interactivos del formulario
  const selectFrecuencia = document.getElementById("tratamiento-frecuencia");
  const inputHoraInicio = document.getElementById("tratamiento-hora-inicio");
  const inputDuracion = document.getElementById("tratamiento-duracion");
  const checkContinuo = document.getElementById("tratamiento-continuo");
  const formTratamiento = document.getElementById("form-registro-tratamiento");
  const btnCancelar = document.getElementById("btn-cancelar-tratamiento");

  // Eventos de recálculo en tiempo real
  if (selectFrecuencia) selectFrecuencia.addEventListener("change", actualizarResumenHorarios);
  if (inputHoraInicio) inputHoraInicio.addEventListener("input", actualizarResumenHorarios);
  if (inputDuracion) inputDuracion.addEventListener("input", actualizarResumenHorarios);

  if (checkContinuo && inputDuracion) {
    checkContinuo.addEventListener("change", () => {
      if (checkContinuo.checked) {
        inputDuracion.disabled = true;
        inputDuracion.value = 30;
      } else {
        inputDuracion.disabled = false;
        inputDuracion.value = 7;
      }
      actualizarResumenHorarios();
    });
  }

  // Guardar tratamiento
  if (formTratamiento) {
    formTratamiento.addEventListener("submit", procesarGuardarTratamiento);
  }

  // Cancelar / Limpiar formulario
  if (btnCancelar && formTratamiento) {
    btnCancelar.addEventListener("click", () => {
      formTratamiento.reset();
      if (inputDuracion) inputDuracion.disabled = false;
      actualizarResumenHorarios();
    });
  }

  // Cálculo inicial y renderizado de la tabla
  actualizarResumenHorarios();
  renderizarTablaTratamientos();
}

/**
 * Llena el <select> de pacientes con los nombres de la lista de ejemplo
 */
function poblarSelectorPacientesTratamiento() {
  const select = document.getElementById("tratamiento-paciente");
  if (!select) return;

  const html = `
    <option value="" selected disabled>Selecciona un paciente...</option>
    ${LISTA_PACIENTES_GESTION.map(
      (p) => `<option value="${p.nombre}">${p.nombre} (DNI: ${p.dni} - ${p.edad} años)</option>`
    ).join("")}
  `;

  select.innerHTML = html;
}

/**
 * Recalcula en tiempo real los chips de horarios y el total de tomas
 */
function actualizarResumenHorarios() {
  const selectFrecuencia = document.getElementById("tratamiento-frecuencia");
  const inputHoraInicio = document.getElementById("tratamiento-hora-inicio");
  const inputDuracion = document.getElementById("tratamiento-duracion");
  const checkContinuo = document.getElementById("tratamiento-continuo");
  const contenedorChips = document.getElementById("contenedor-chips-horarios");
  const textoTotalTomas = document.getElementById("texto-total-tomas");

  if (!selectFrecuencia || !inputHoraInicio || !contenedorChips) return;

  const frecuencia = selectFrecuencia.value || "Cada 24 horas";
  const horaInicio = inputHoraInicio.value || "08:00";
  const esContinuo = checkContinuo ? checkContinuo.checked : false;
  const dias = esContinuo ? 30 : (parseInt(inputDuracion.value) || 1);

  // Obtener horas del día
  const horarios = calcularHorariosTomas(frecuencia, horaInicio);

  // Renderizar chips
  contenedorChips.innerHTML = horarios.map((hora) => `
    <span class="chip-horario">
      <i class="bi bi-alarm"></i>
      <span>${hora}</span>
    </span>
  `).join("");

  // Calcular tomas a generar
  const tomasPorDia = horarios.length;
  const totalTomas = tomasPorDia * dias;

  if (textoTotalTomas) {
    textoTotalTomas.textContent = `${totalTomas} ${esContinuo ? "(proyectadas para 30 días continuos)" : ""}`;
  }
}

/**
 * Valida y guarda el tratamiento en memoria, generando las tomas correspondientes
 */
function procesarGuardarTratamiento(evento) {
  evento.preventDefault();

  const selectPaciente = document.getElementById("tratamiento-paciente");
  const inputMedicamento = document.getElementById("tratamiento-medicamento");
  const inputDosis = document.getElementById("tratamiento-dosis");
  const selectFrecuencia = document.getElementById("tratamiento-frecuencia");
  const inputHoraInicio = document.getElementById("tratamiento-hora-inicio");
  const inputDuracion = document.getElementById("tratamiento-duracion");
  const checkContinuo = document.getElementById("tratamiento-continuo");
  const inputIndicaciones = document.getElementById("tratamiento-indicaciones");
  const inputTolerancia = document.getElementById("tratamiento-tolerancia");
  const checkRecordatorio = document.getElementById("check-recordatorio-paciente");
  const checkCuidador = document.getElementById("check-notificar-cuidador");

  const errorPaciente = document.getElementById("error-tratamiento-paciente");
  const errorMedicamento = document.getElementById("error-tratamiento-medicamento");
  const errorDosis = document.getElementById("error-tratamiento-dosis");
  const errorHora = document.getElementById("error-tratamiento-hora");
  const errorDuracion = document.getElementById("error-tratamiento-duracion");

  let esValido = true;

  if (!selectPaciente.value) {
    mostrarErrorCampo(selectPaciente, errorPaciente, "Por favor, selecciona un paciente.");
    esValido = false;
  } else {
    limpiarErrorCampo(selectPaciente, errorPaciente);
  }

  if (!inputMedicamento.value.trim()) {
    mostrarErrorCampo(inputMedicamento, errorMedicamento, "Ingresa el nombre del medicamento.");
    esValido = false;
  } else {
    limpiarErrorCampo(inputMedicamento, errorMedicamento);
  }

  if (!inputDosis.value.trim()) {
    mostrarErrorCampo(inputDosis, errorDosis, "Especifica la dosis (Ej. 1 tableta).");
    esValido = false;
  } else {
    limpiarErrorCampo(inputDosis, errorDosis);
  }

  if (!inputHoraInicio.value) {
    mostrarErrorCampo(inputHoraInicio, errorHora, "Indica la hora de la primera toma.");
    esValido = false;
  } else {
    limpiarErrorCampo(inputHoraInicio, errorHora);
  }

  const esContinuo = checkContinuo.checked;
  const diasVal = parseInt(inputDuracion.value);
  if (!esContinuo && (!diasVal || diasVal < 1)) {
    mostrarErrorCampo(inputDuracion, errorDuracion, "Ingresa una duración válida en días.");
    esValido = false;
  } else {
    limpiarErrorCampo(inputDuracion, errorDuracion);
  }

  if (!esValido) return;

  const horarios = calcularHorariosTomas(selectFrecuencia.value, inputHoraInicio.value);
  const diasTotales = esContinuo ? 30 : diasVal;
  const totalTomas = horarios.length * diasTotales;

  const nuevoTratamiento = {
    id: LISTA_TRATAMIENTOS_REGISTRADOS.length > 0 ? Math.max(...LISTA_TRATAMIENTOS_REGISTRADOS.map((t) => t.id)) + 1 : 1,
    pacienteNombre: selectPaciente.value,
    medicamento: inputMedicamento.value.trim(),
    dosis: inputDosis.value.trim(),
    frecuencia: selectFrecuencia.value,
    horaInicio: inputHoraInicio.value,
    duracionDias: diasTotales,
    esContinuo: esContinuo,
    indicaciones: inputIndicaciones.value.trim() || "Sin indicaciones específicas",
    toleranciaMinutos: parseInt(inputTolerancia.value) || 30,
    recordatorioPaciente: checkRecordatorio ? checkRecordatorio.checked : true,
    notificarCuidador: checkCuidador ? checkCuidador.checked : true,
    totalTomas: totalTomas
  };

  // Generar las tomas en memoria
  const tomasGeneradas = generarTomas(nuevoTratamiento);
  nuevoTratamiento.tomas = tomasGeneradas;

  // Guardar en array de sesión
  LISTA_TRATAMIENTOS_REGISTRADOS.unshift(nuevoTratamiento);

  // Notificación de éxito
  mostrarToast(`Tratamiento de ${nuevoTratamiento.medicamento} para ${nuevoTratamiento.pacienteNombre} guardado con éxito (${totalTomas} tomas generadas).`, "exito");

  // Limpiar campos para un nuevo ingreso
  inputMedicamento.value = "";
  inputDosis.value = "";
  inputIndicaciones.value = "";

  actualizarResumenHorarios();
  renderizarTablaTratamientos();
}

/**
 * Renderiza la tabla de tratamientos registrados en la sesión
 */
function renderizarTablaTratamientos() {
  const cuerpoTabla = document.getElementById("tabla-tratamientos-cuerpo");
  const contadorTotal = document.getElementById("total-tratamientos-registrados");
  if (!cuerpoTabla) return;

  if (LISTA_TRATAMIENTOS_REGISTRADOS.length === 0) {
    cuerpoTabla.innerHTML = `
      <tr>
        <td colspan="8" class="text-center py-4 text-muted">
          No hay tratamientos registrados en esta sesión.
        </td>
      </tr>
    `;
    if (contadorTotal) contadorTotal.textContent = "0 tratamientos";
    return;
  }

  const html = LISTA_TRATAMIENTOS_REGISTRADOS.map((t) => `
    <tr>
      <td>
        <div class="fw-bold text-dark">${t.pacienteNombre}</div>
      </td>
      <td>
        <div class="fw-semibold" style="color: var(--color-primario);">${t.medicamento}</div>
      </td>
      <td>
        <span class="badge bg-light text-dark border">${t.dosis}</span>
      </td>
      <td>${t.frecuencia}</td>
      <td>
        <span class="badge-hora"><i class="bi bi-clock me-1"></i>${t.horaInicio}</span>
      </td>
      <td>
        ${t.esContinuo ? `<span class="badge bg-success-subtle text-success border border-success-subtle">Continuo</span>` : `${t.duracionDias} días`}
      </td>
      <td>
        <span class="badge bg-secondary-subtle text-dark border">${t.totalTomas} tomas</span>
      </td>
      <td class="text-center">
        <div class="d-flex justify-content-center gap-1">
          <button class="btn-accion btn-accion-ver" onclick="verTomasTratamiento(${t.id})" title="Ver tomas programadas">
            <i class="bi bi-calendar2-range"></i> Ver tomas
          </button>
          <button class="btn-accion btn-accion-eliminar" onclick="eliminarTratamientoSesion(${t.id})" title="Eliminar tratamiento">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join("");

  cuerpoTabla.innerHTML = html;

  if (contadorTotal) {
    contadorTotal.textContent = `${LISTA_TRATAMIENTOS_REGISTRADOS.length} tratamiento${LISTA_TRATAMIENTOS_REGISTRADOS.length === 1 ? "" : "s"}`;
  }
}

/**
 * Muestra el modal con las tomas detalladas { fecha, hora, estado: PENDIENTE }
 */
function verTomasTratamiento(tratamientoId) {
  const tratamiento = LISTA_TRATAMIENTOS_REGISTRADOS.find((t) => t.id === tratamientoId);
  if (!tratamiento) return;

  const tomas = tratamiento.tomas || generarTomas(tratamiento);

  document.getElementById("modal-tomas-paciente").textContent = `${tratamiento.pacienteNombre} - ${tratamiento.medicamento} (${tratamiento.dosis})`;
  document.getElementById("modal-tomas-total").textContent = `${tomas.length} tomas programadas`;

  const contenedorLista = document.getElementById("modal-lista-tomas-generadas");
  if (contenedorLista) {
    // Mostrar las primeras 15 tomas si son muchas
    const muestraTomas = tomas.slice(0, 24);
    contenedorLista.innerHTML = muestraTomas.map((toma, i) => `
      <div class="col-12 col-sm-6 col-md-4">
        <div class="p-2 border rounded-3 bg-light d-flex align-items-center justify-content-between">
          <div>
            <div class="fw-bold small text-dark">${toma.fecha}</div>
            <div class="small text-muted" style="font-size: 0.75rem;">Toma #${i + 1}</div>
          </div>
          <div class="text-end">
            <span class="badge-hora mb-1 d-inline-block">${toma.hora}</span>
            <div><span class="badge bg-warning-subtle text-warning-emphasis border" style="font-size: 0.7rem;">${toma.estado}</span></div>
          </div>
        </div>
      </div>
    `).join("");

    if (tomas.length > 24) {
      contenedorLista.innerHTML += `
        <div class="col-12 text-center text-muted small py-2">
          ... y ${tomas.length - 24} tomas adicionales programadas con la misma frecuencia.
        </div>
      `;
    }
  }

  if (modalTomasInstancia) {
    modalTomasInstancia.show();
  }
}
window.verTomasTratamiento = verTomasTratamiento;

/**
 * Elimina un tratamiento de la sesión
 */
function eliminarTratamientoSesion(tratamientoId) {
  const item = LISTA_TRATAMIENTOS_REGISTRADOS.find((t) => t.id === tratamientoId);
  if (!item) return;

  if (confirm(`¿Deseas retirar el tratamiento de ${item.medicamento} para ${item.pacienteNombre}?`)) {
    LISTA_TRATAMIENTOS_REGISTRADOS = LISTA_TRATAMIENTOS_REGISTRADOS.filter((t) => t.id !== tratamientoId);
    mostrarToast("Tratamiento retirado de la sesión.", "peligro");
    renderizarTablaTratamientos();
  }
}
window.eliminarTratamientoSesion = eliminarTratamientoSesion;

// ==========================================================================
// 8. CONTROLADOR DE AGENDA DEL PACIENTE (agenda.html)
// ==========================================================================

const CLAVE_LOCALSTORAGE_TOMAS_ROSA = "medrecordatorio_tomas_rosa_v1";

const TOMAS_PREDEFINIDAS_ROSA = [
  {
    id: 1,
    hora: "08:00",
    medicamento: "Losartán",
    dosis: "50 mg",
    indicacion: "con agua",
    estado: "Tomada"
  },
  {
    id: 2,
    hora: "08:00",
    medicamento: "Metformina",
    dosis: "850 mg",
    indicacion: "con alimentos",
    estado: "Tomada"
  },
  {
    id: 3,
    hora: "14:00",
    medicamento: "Metformina",
    dosis: "850 mg",
    indicacion: "con el almuerzo",
    estado: "Pendiente"
  },
  {
    id: 4,
    hora: "20:00",
    medicamento: "Losartán",
    dosis: "50 mg",
    indicacion: "control de presión arterial",
    estado: "Programada"
  },
  {
    id: 5,
    hora: "20:00",
    medicamento: "Metformina",
    dosis: "850 mg",
    indicacion: "con la cena",
    estado: "Programada"
  },
  {
    id: 6,
    hora: "21:00",
    medicamento: "Atorvastatina",
    dosis: "20 mg",
    indicacion: "en la noche",
    estado: "Programada"
  }
];

/**
 * Obtiene las tomas del paciente desde localStorage o las inicializa
 */
function obtenerTomasPacienteRosa() {
  const guardado = localStorage.getItem(CLAVE_LOCALSTORAGE_TOMAS_ROSA);
  if (guardado) {
    try {
      const tomas = JSON.parse(guardado);
      // Aplicar regla de 30 minutos a tomas que no hayan sido confirmadas aún
      return aplicarReglaOmitidas(tomas);
    } catch (e) {
      console.error("Error al leer tomas de localStorage:", e);
    }
  }

  // Si no hay datos guardados, inicializar con el estado base
  const tomasBase = JSON.parse(JSON.stringify(TOMAS_PREDEFINIDAS_ROSA));
  guardarTomasPacienteRosa(tomasBase);
  return tomasBase;
}

/**
 * Guarda el estado de las tomas en localStorage
 */
function guardarTomasPacienteRosa(tomas) {
  localStorage.setItem(CLAVE_LOCALSTORAGE_TOMAS_ROSA, JSON.stringify(tomas));
}

/**
 * Regla: Las tomas cuya hora ya pasó hace más de 30 minutos sin confirmar se marcan como "Omitida"
 */
function aplicarReglaOmitidas(tomas) {
  const ahora = new Date();
  const minutosActuales = ahora.getHours() * 60 + ahora.getMinutes();

  let hayPendiente = false;

  tomas.forEach((toma) => {
    if (toma.estado === "Tomada") return;

    const [h, m] = toma.hora.split(":").map(Number);
    const minutosToma = h * 60 + m;

    // Si pasaron más de 30 minutos de la hora estipulada sin confirmar
    if (minutosActuales > minutosToma + 30) {
      // Si ya estaba como pendiente o programada en el pasado lejano -> Omitida
      if (toma.estado !== "Omitida") {
        toma.estado = "Omitida";
      }
    } else if (toma.estado === "Pendiente") {
      hayPendiente = true;
    }
  });

  // Garantizar que siempre haya al menos una toma "Pendiente" para probar la interacción
  if (!hayPendiente) {
    const siguiente = tomas.find((t) => t.estado === "Programada");
    if (siguiente) {
      siguiente.estado = "Pendiente";
    }
  }

  return tomas;
}

/**
 * Inicializa la página agenda.html
 */
function inicializarAgendaPaciente() {
  // Saludo dinámico según la hora del día
  actualizarSaludoYFechaPaciente();

  // Renderizar tomas y progreso
  renderizarAgendaPaciente();
}

/**
 * Actualiza el saludo dinámico ("Buenos días, Rosa", "Buenas tardes, Rosa", "Buenas noches, Rosa") y la fecha
 */
function actualizarSaludoYFechaPaciente() {
  const elementoSaludo = document.getElementById("agenda-saludo");
  const elementoFecha = document.getElementById("agenda-fecha");

  const ahora = new Date();
  const hora = ahora.getHours();

  let saludo = "Buenos días, Rosa";
  if (hora >= 12 && hora < 19) {
    saludo = "Buenas tardes, Rosa";
  } else if (hora >= 19 || hora < 5) {
    saludo = "Buenas noches, Rosa";
  }

  if (elementoSaludo) {
    elementoSaludo.textContent = saludo;
  }

  if (elementoFecha) {
    // Formato en español Perú: "Miércoles, 30 de septiembre de 2026"
    const opciones = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    let fechaStr = ahora.toLocaleDateString("es-PE", opciones);
    // Capitalizar primera letra
    fechaStr = fechaStr.charAt(0).toUpperCase() + fechaStr.slice(1);
    elementoFecha.textContent = fechaStr;
  }
}

/**
 * Renderiza las tarjetas de tomas y la barra de progreso
 */
function renderizarAgendaPaciente() {
  const tomas = obtenerTomasPacienteRosa();
  const contenedorTomas = document.getElementById("contenedor-tomas-paciente");
  const textoProgreso = document.getElementById("texto-progreso-paciente");
  const barraProgreso = document.getElementById("barra-progreso-llenado");

  if (!contenedorTomas) return;

  // Calcular progreso (X de 6)
  const totalTomas = tomas.length;
  const tomasCompletadas = tomas.filter((t) => t.estado === "Tomada").length;
  const porcentaje = Math.round((tomasCompletadas / totalTomas) * 100);

  if (textoProgreso) {
    textoProgreso.textContent = `Progreso de hoy: ${tomasCompletadas} de ${totalTomas} tomas`;
  }

  if (barraProgreso) {
    barraProgreso.style.width = `${porcentaje}%`;
    barraProgreso.setAttribute("aria-valuenow", porcentaje);
  }

  // Generar tarjetas de tomas
  const htmlTomas = tomas.map((t) => {
    let claseBorde = "";
    let badgeEstado = "";
    let botonAccion = "";

    switch (t.estado) {
      case "Tomada":
        badgeEstado = `<span class="badge-estado-toma estado-tomada"><i class="bi bi-check-circle-fill"></i> Tomada</span>`;
        break;
      case "Pendiente":
        claseBorde = "tarjeta-toma-pendiente";
        badgeEstado = `<span class="badge-estado-toma estado-pendiente"><i class="bi bi-alarm-fill"></i> Pendiente</span>`;
        botonAccion = `
          <button type="button" class="btn-ya-lo-tome" onclick="confirmarTomaRosa(${t.id})" aria-label="Confirmar que tomaste ${t.medicamento}">
            <i class="bi bi-check2-circle fs-3"></i>
            <span>YA LO TOMÉ</span>
          </button>
        `;
        break;
      case "Omitida":
        badgeEstado = `<span class="badge-estado-toma estado-omitida"><i class="bi bi-exclamation-triangle-fill"></i> Omitida</span>`;
        break;
      default: // Programada
        badgeEstado = `<span class="badge-estado-toma estado-programada"><i class="bi bi-clock"></i> Programada</span>`;
        break;
    }

    return `
      <article class="tarjeta-toma ${claseBorde}">
        <div class="d-flex align-items-center justify-content-between mb-2">
          <span class="tarjeta-toma-hora">${t.hora}</span>
          ${badgeEstado}
        </div>
        
        <div class="tarjeta-toma-med">${t.medicamento}</div>
        <div class="tarjeta-toma-dosis text-muted">
          ${t.dosis} ${t.indicacion ? `&bull; ${t.indicacion}` : ""}
        </div>

        ${botonAccion}
      </article>
    `;
  }).join("");

  contenedorTomas.innerHTML = htmlTomas;
}

/**
 * Confirma una toma, actualiza localStorage, barra de progreso y muestra mensaje amable con animación
 * @param {number} tomaId 
 */
function confirmarTomaRosa(tomaId) {
  const tomas = obtenerTomasPacienteRosa();
  const toma = tomas.find((t) => t.id === tomaId);
  if (!toma) return;

  toma.estado = "Tomada";

  // Promover la siguiente toma "Programada" a "Pendiente"
  const siguienteToma = tomas.find((t) => t.estado === "Programada");
  if (siguienteToma) {
    siguienteToma.estado = "Pendiente";
  }

  // Guardar en localStorage
  guardarTomasPacienteRosa(tomas);

  // Mostrar mensaje amable con animación
  mostrarMensajeAmableRosa(toma.medicamento);

  // Re-renderizar
  renderizarAgendaPaciente();
}
window.confirmarTomaRosa = confirmarTomaRosa;

/**
 * Muestra el mensaje amable ("¡Bien hecho, Rosa!") con animación
 */
function mostrarMensajeAmableRosa(nombreMedicamento) {
  const contenedorMensaje = document.getElementById("contenedor-mensaje-amable");
  if (!contenedorMensaje) return;

  contenedorMensaje.innerHTML = `
    <div class="mensaje-felicitacion-amable d-flex align-items-center justify-content-between shadow-sm" role="status" aria-live="polite">
      <div class="d-flex align-items-center gap-3">
        <span class="p-2 rounded-circle bg-success text-white d-inline-flex fs-4" aria-hidden="true">
          <i class="bi bi-heart-fill"></i>
        </span>
        <div>
          <div class="fw-bold" style="font-size: 1.15rem; color: var(--color-exito);">¡Bien hecho, Rosa!</div>
          <div class="small fw-medium" style="color: #2C3E50;">
            Has tomado tu ${nombreMedicamento}. ¡Sigue cuidando tu salud!
          </div>
        </div>
      </div>
      <button type="button" class="btn-close ms-2" onclick="cerrarMensajeAmableRosa()" aria-label="Cerrar aviso"></button>
    </div>
  `;

  contenedorMensaje.classList.remove("d-none");

  // Ocultar suavemente después de 4.5 segundos
  setTimeout(() => {
    cerrarMensajeAmableRosa();
  }, 4500);
}

function cerrarMensajeAmableRosa() {
  const contenedor = document.getElementById("contenedor-mensaje-amable");
  if (contenedor) {
    contenedor.innerHTML = "";
    contenedor.classList.add("d-none");
  }
}
window.cerrarMensajeAmableRosa = cerrarMensajeAmableRosa;

/**
 * Permite reiniciar las tomas a su estado original para fines de demostración
 */
function reiniciarDemoAgendaRosa() {
  localStorage.removeItem(CLAVE_LOCALSTORAGE_TOMAS_ROSA);
  renderizarAgendaPaciente();
  mostrarToast("Horario diario de Rosa reiniciado.", "exito");
}
window.reiniciarDemoAgendaRosa = reiniciarDemoAgendaRosa;

// ==========================================================================
// 9. CONTROLADOR DE VISTA DEL CUIDADOR (cuidador.html)
// ==========================================================================

const DATOS_VISTA_CUIDADOR = {
  paciente: "Rosa Quispe",
  cuidador: "Luis Quispe",
  telefonoRosa: "987654321",
  adherenciaSemanal: 93,
  metaAdherencia: 90,
  tomasHoy: [
    { hora: "08:00", medicamento: "Losartán 50 mg", estado: "Tomada" },
    { hora: "08:00", medicamento: "Metformina 850 mg", estado: "Tomada" },
    { hora: "14:00", medicamento: "Metformina 850 mg", estado: "Pendiente" },
    { hora: "20:00", medicamento: "Losartán 50 mg", estado: "Programada" }
  ],
  alertasRecientes: [
    { fechaHora: "Dom 27/09 21:30", detalle: "Omitió Atorvastatina 20 mg" },
    { fechaHora: "Vie 25/09 20:30", detalle: "Omitió Losartán 50 mg" }
  ],
  historial7Dias: [
    { fecha: "21/09/2026", dia: "Lunes", programadas: 6, tomadas: 6, omitidas: 0, porcentaje: "100%" },
    { fecha: "22/09/2026", dia: "Martes", programadas: 6, tomadas: 6, omitidas: 0, porcentaje: "100%" },
    { fecha: "23/09/2026", dia: "Miércoles", programadas: 6, tomadas: 5, omitidas: 1, porcentaje: "83.3%" },
    { fecha: "24/09/2026", dia: "Jueves", programadas: 6, tomadas: 6, omitidas: 0, porcentaje: "100%" },
    { fecha: "25/09/2026", dia: "Viernes", programadas: 6, tomadas: 5, omitidas: 1, porcentaje: "83.3%" },
    { fecha: "26/09/2026", dia: "Sábado", programadas: 6, tomadas: 6, omitidas: 0, porcentaje: "100%" },
    { fecha: "27/09/2026", dia: "Domingo", programadas: 6, tomadas: 5, omitidas: 1, porcentaje: "83.3%" }
  ],
  totalesHistorial: {
    programadas: 42,
    tomadas: 39,
    omitidas: 3,
    porcentaje: "92.9%"
  }
};

/**
 * Inicializa los componentes de la vista de seguimiento del cuidador
 */
function inicializarVistaCuidador() {
  // Gráfico de dona de adherencia semanal (93%)
  renderizarGraficoDonaCuidador();

  // Lista de tomas de hoy
  renderizarTomasHoyCuidador();

  // Alertas recientes con punto rojo
  renderizarAlertasRecientesCuidador();

  // Tabla del historial de los últimos 7 días
  renderizarTablaHistorialCuidador();

  // Verificar si la toma pendiente de las 14:00 superó los 30 min de tolerancia
  evaluarAlertaToleranciaCuidador();

  // Botón "Ver historial"
  const btnVerHistorial = document.getElementById("btn-ver-historial-cuidador");
  if (btnVerHistorial) {
    btnVerHistorial.addEventListener("click", () => {
      cambiarPestanaCuidador("historial");
    });
  }
}

/**
 * Renderiza el gráfico de dona de Chart.js para el cuidador
 */
function renderizarGraficoDonaCuidador() {
  const canvas = document.getElementById("grafico-dona-cuidador");
  if (!canvas || typeof Chart === "undefined") return;

  const adherencia = DATOS_VISTA_CUIDADOR.adherenciaSemanal;
  const restante = 100 - adherencia;
  const ctx = canvas.getContext("2d");

  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Adherencia", "Restante"],
      datasets: [
        {
          data: [adherencia, restante],
          backgroundColor: ["#2E8B57", "#E5E7EB"],
          borderWidth: 0,
          hoverOffset: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "80%",
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => ` ${ctx.label}: ${ctx.parsed}%`
          }
        }
      }
    }
  });
}

/**
 * Renderiza la lista de tomas de hoy del paciente Rosa
 */
function renderizarTomasHoyCuidador() {
  const contenedor = document.getElementById("lista-tomas-cuidador");
  if (!contenedor) return;

  const html = DATOS_VISTA_CUIDADOR.tomasHoy.map((t) => {
    let badgeClass = "estado-programada";
    let iconClass = "bi-clock";

    if (t.estado === "Tomada") {
      badgeClass = "estado-tomada";
      iconClass = "bi-check-circle-fill";
    } else if (t.estado === "Pendiente") {
      badgeClass = "estado-pendiente";
      iconClass = "bi-alarm-fill";
    } else if (t.estado === "Omitida") {
      badgeClass = "estado-omitida";
      iconClass = "bi-exclamation-triangle-fill";
    }

    return `
      <div class="p-3 bg-white rounded-3 border mb-2 d-flex align-items-center justify-content-between shadow-sm">
        <div class="d-flex align-items-center gap-3">
          <span class="badge-hora fs-6">${t.hora}</span>
          <div>
            <div class="fw-bold text-dark">${t.medicamento}</div>
          </div>
        </div>
        <span class="badge-estado-toma ${badgeClass}">
          <i class="bi ${iconClass}"></i> ${t.estado}
        </span>
      </div>
    `;
  }).join("");

  contenedor.innerHTML = html;
}

/**
 * Renderiza las alertas recientes con un punto rojo en cada ítem
 */
function renderizarAlertasRecientesCuidador() {
  const contenedor = document.getElementById("lista-alertas-recientes-cuidador");
  if (!contenedor) return;

  const html = DATOS_VISTA_CUIDADOR.alertasRecientes.map((alerta) => `
    <li class="d-flex align-items-start gap-3 py-2 border-bottom">
      <span class="punto-alerta-rojo mt-2 flex-shrink-0" aria-hidden="true"></span>
      <div>
        <div class="fw-bold text-dark" style="font-size: 0.95rem;">${alerta.fechaHora}</div>
        <div class="text-danger small fw-semibold">${alerta.detalle}</div>
      </div>
    </li>
  `).join("");

  contenedor.innerHTML = html;
}

/**
 * Renderiza la tabla del historial de los últimos 7 días
 */
function renderizarTablaHistorialCuidador() {
  const cuerpoTabla = document.getElementById("tabla-historial-cuidador-cuerpo");
  if (!cuerpoTabla) return;

  const filas = DATOS_VISTA_CUIDADOR.historial7Dias.map((dia) => `
    <tr>
      <td class="fw-semibold text-dark">${dia.fecha.slice(0, 5)} <small class="text-muted d-block">${dia.dia}</small></td>
      <td class="text-center">${dia.programadas}</td>
      <td class="text-center text-success fw-bold">${dia.tomadas}</td>
      <td class="text-center ${dia.omitidas > 0 ? "text-danger fw-bold" : "text-muted"}">${dia.omitidas}</td>
      <td class="text-end">
        <span class="badge ${parseFloat(dia.porcentaje) >= 90 ? "bg-success-subtle text-success" : "bg-warning-subtle text-warning-emphasis"} border">
          ${dia.porcentaje}
        </span>
      </td>
    </tr>
  `).join("");

  cuerpoTabla.innerHTML = filas;
}

/**
 * Evalúa si la toma pendiente de las 14:00 superó los 30 min de tolerancia (14:30)
 * Si es así, muestra la alerta roja arriba: "Rosa no confirmó su toma de las 14:00"
 */
function evaluarAlertaToleranciaCuidador() {
  const contenedorAlerta = document.getElementById("contenedor-alerta-tolerancia-cuidador");
  if (!contenedorAlerta) return;

  const tomaPendiente = DATOS_VISTA_CUIDADOR.tomasHoy.find((t) => t.estado === "Pendiente");

  if (tomaPendiente) {
    const ahora = new Date();
    const minutosActuales = ahora.getHours() * 60 + ahora.getMinutes();
    const [h, m] = tomaPendiente.hora.split(":").map(Number);
    const minutosToma = h * 60 + m;

    // Si pasaron más de 30 minutos de tolerancia (ej. después de las 14:30)
    // Para efectos de evaluación, si la hora actual es >= 14:30, se activa la alerta
    if (minutosActuales >= minutosToma + 30) {
      contenedorAlerta.innerHTML = `
        <div class="alerta-cuidador-urgente mb-3" role="alert">
          <div class="d-flex align-items-start gap-3">
            <span class="p-2 rounded-circle bg-danger text-white d-inline-flex fs-4 flex-shrink-0" aria-hidden="true">
              <i class="bi bi-bell-fill"></i>
            </span>
            <div class="flex-grow-1">
              <div class="fw-bold" style="font-size: 1.05rem;">Alerta de toma pendiente</div>
              <div class="mt-1" style="font-size: 0.95rem;">
                <strong>Rosa no confirmó su toma de las ${tomaPendiente.hora}</strong> (${tomaPendiente.medicamento}).
              </div>
              <div class="mt-2 d-flex gap-2">
                <a href="tel:${DATOS_VISTA_CUIDADOR.telefonoRosa}" class="btn btn-sm btn-danger fw-bold px-3 py-1">
                  <i class="bi bi-telephone-fill me-1"></i> Llamar ahora
                </a>
              </div>
            </div>
          </div>
        </div>
      `;
      contenedorAlerta.classList.remove("d-none");
    }
  }
}

/**
 * Cambia la pestaña activa de la vista del cuidador (Resumen / Historial / Ajustes)
 * @param {string} pestana 
 */
function cambiarPestanaCuidador(pestana) {
  // Ocultar todas las secciones
  document.querySelectorAll(".seccion-cuidador").forEach((el) => el.classList.add("d-none"));
  
  // Remover clase activa de la barra inferior
  document.querySelectorAll(".nav-item-inferior-cuidador").forEach((el) => el.classList.remove("active"));

  // Mostrar la sección elegida
  const seccionObjetivo = document.getElementById(`seccion-cuidador-${pestana}`);
  if (seccionObjetivo) {
    seccionObjetivo.classList.remove("d-none");
  }

  // Activar botón en barra inferior
  const botonObjetivo = document.getElementById(`btn-nav-cuidador-${pestana}`);
  if (botonObjetivo) {
    botonObjetivo.classList.add("active");
  }

  // Desplazar arriba
  window.scrollTo({ top: 0, behavior: "smooth" });
}
window.cambiarPestanaCuidador = cambiarPestanaCuidador;

/**
 * Cambia la pestaña activa de la vista del paciente (Hoy / Citas / Perfil) de forma integrada
 * @param {string} pestana 
 */
function cambiarPestanaPaciente(pestana) {
  // Ocultar todas las secciones del paciente
  document.querySelectorAll(".seccion-paciente").forEach((el) => el.classList.add("d-none"));
  
  // Remover clase activa de los botones de la barra inferior
  document.querySelectorAll(".nav-item-inferior-paciente").forEach((el) => el.classList.remove("active"));

  // Mostrar la sección elegida
  const seccionObjetivo = document.getElementById(`seccion-paciente-${pestana}`);
  if (seccionObjetivo) {
    seccionObjetivo.classList.remove("d-none");
  }

  // Activar botón en barra inferior
  const botonObjetivo = document.getElementById(`btn-nav-paciente-${pestana}`);
  if (botonObjetivo) {
    botonObjetivo.classList.add("active");
  }

  // Desplazar suavemente hacia arriba
  window.scrollTo({ top: 0, behavior: "smooth" });
}
window.cambiarPestanaPaciente = cambiarPestanaPaciente;



