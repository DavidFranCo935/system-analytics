// =======================================================
//    PROYECTO FINAL — GESTOR DE EMPLEADOS CLI
//    Combina: Logger + CLI + Monitor del Sistema
// =======================================================


// =======================================================
// 🔵 SECCIÓN 1 — LOGGER (PRÁCTICA 1)
// =======================================================

console.log("=== Inicio del sistema ===");
console.time("TiempoTotal");

function logAcceso(usuario) {
  console.count(`Acceso del usuario: ${usuario}`);
}

function logAdvertencia(msg) {
  console.warn("⚠ Advertencia:", msg);
}

function logError(msg) {
  console.error("❌ Error:", msg);
}

function logTabla(data) {
  console.table(data);
}

function cerrarLogger() {
  console.timeEnd("TiempoTotal");
  console.log("=== Fin del sistema ===\n");
}

// Pruebas iniciales del logger
logAcceso("Admin");
logAdvertencia("Carga elevada de procesos");
logError("Servidor no respondió");
logTabla([{ nombre: "Admin", rol: "root" }]);
cerrarLogger();


// =======================================================
// 🔵 SECCIÓN 2 — BASE DE DATOS (EMPLEADOS)
// =======================================================

const empleados = [
  { id: 1, nombre: "Carlos", cargo: "Gerente", salario: 5000 },
  { id: 2, nombre: "Ana", cargo: "Secretaria", salario: 3000 },
];


// =======================================================
// 🔵 SECCIÓN 3 — CRUD DE EMPLEADOS
// =======================================================

function listarEmpleados() {
  console.log("\n📋 LISTA DE EMPLEADOS");
  console.table(empleados);
}

function agregarEmpleado(nombre, cargo, salario) {
  const id = empleados.length + 1;
  empleados.push({ id, nombre, cargo, salario });

  console.log(`\n🟢 Empleado agregado: ${nombre}`);
}

function buscarEmpleado(palabra) {
  const resultados = empleados.filter(emp =>
    emp.nombre.toLowerCase().includes(palabra.toLowerCase())
  );

  console.log("\n🔎 RESULTADOS DE BÚSQUEDA");
  console.table(resultados);
}

function eliminarEmpleado(id) {
  const index = empleados.findIndex(e => e.id === id);

  if (index === -1) {
    console.log("⚠ No existe un empleado con ese ID");
    return;
  }

  const borrado = empleados.splice(index, 1);
  console.log(`\n🗑 Empleado eliminado: ${borrado[0].nombre}`);
}


// =======================================================
// 🔵 SECCIÓN 4 — MONITOR DEL SISTEMA
// =======================================================

const os = require("os");

function mostrarMonitor() {
  console.log("\n🖥 MONITOR DEL SISTEMA");
  console.log("========================");
  console.log(`Usuario: ${os.userInfo().username}`);
  console.log(`Sistema: ${os.platform()} ${os.arch()}`);
  console.log(`CPU: ${os.cpus()[0].model}`);
  console.log(`RAM Libre: ${(os.freemem() / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Uptime: ${(os.uptime() / 60).toFixed(1)} minutos`);
  console.log("========================\n");
}


// =======================================================
// 🔵 SECCIÓN 5 — CLI INTERACTIVO
// =======================================================

console.log("👔 Gestor de Empleados CLI");
console.log("=============================");
console.log("Comandos disponibles:");
console.log("  lista        → mostrar empleados");
console.log("  agregar      → agregar empleado");
console.log("  buscar       → buscar empleado");
console.log("  borrar       → eliminar empleado");
console.log("  sistema      → ver monitor del sistema");
console.log("  salir        → cerrar la app");
console.log("");

process.stdin.setEncoding("utf-8");
process.stdout.write("> ");

process.stdin.on("data", (data) => {
  const input = data.trim().toLowerCase();

  logAcceso("CLI");

  switch (input) {
    case "lista":
      listarEmpleados();
      break;

    case "agregar":
      agregarEmpleado("Nuevo Empleado", "Sin Asignar", 2000);
      break;

    case "buscar":
      buscarEmpleado("a"); // búsqueda ejemplo
      break;

    case "borrar":
      eliminarEmpleado(1);
      break;

    case "sistema":
      mostrarMonitor();
      break;

    case "salir":
      console.log("👋 Saliendo del sistema...");
      process.exit(0);

    default:
      console.log("⚠ Comando no reconocido");
  }

  process.stdout.write("\n> ");
});
