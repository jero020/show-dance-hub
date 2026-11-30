// Arranca Show Dance Hub para mostrarlo en el celular:
//   npm run movil        → versión optimizada (recomendada para la demo)
//   npm run movil -- dev → modo desarrollo (recarga al guardar cambios)
import { spawn } from "node:child_process";
import qrcode from "qrcode-terminal";
import { ipsLocales } from "./red-local.mjs";

const PUERTO = process.env.PORT || "3000";
const modoDev = process.argv.includes("dev");

function correr(cmd, args) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: "inherit", shell: process.platform === "win32" });
    p.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} ${args.join(" ")} terminó con código ${code}`))));
  });
}

const ips = ipsLocales();
if (!modoDev) {
  console.log("\n▶ Compilando la app (solo tarda la primera vez)…\n");
  await correr("npx", ["next", "build"]);
}

const servidor = spawn("npx", ["next", modoDev ? "dev" : "start", "-H", "0.0.0.0", "-p", PUERTO], {
  stdio: "inherit",
  shell: process.platform === "win32",
});

setTimeout(() => {
  console.log("\n────────────────────────────────────────────");
  console.log(" Show Dance Hub está corriendo");
  console.log(`  En este computador:  http://localhost:${PUERTO}`);
  if (ips.length === 0) {
    console.log("  No encontré una red Wi-Fi. Conecta el computador a la misma red que el celular.");
  } else {
    for (const ip of ips) console.log(`  En el celular:       http://${ip}:${PUERTO}`);
    console.log("\n Escanea con la cámara del celular (misma red Wi-Fi):\n");
    qrcode.generate(`http://${ips[0]}:${PUERTO}`, { small: true });
    console.log(" Para instalarla como app:");
    console.log("  iPhone (Safari): Compartir → Agregar a inicio");
    console.log("  Android (Chrome): menú ⋮ → Agregar a la pantalla principal");
  }
  console.log("────────────────────────────────────────────\n");
}, modoDev ? 2500 : 1500);

const cerrar = () => servidor.kill("SIGINT");
process.on("SIGINT", cerrar);
process.on("SIGTERM", cerrar);
servidor.on("exit", (code) => process.exit(code ?? 0));
