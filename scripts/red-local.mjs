// Utilidades para abrir la app desde el celular en la misma red Wi-Fi.
import os from "node:os";

/** IPs IPv4 de la máquina en la red local (Wi-Fi / cable). */
export function ipsLocales() {
  return Object.values(os.networkInterfaces())
    .flat()
    .filter((i) => i && i.family === "IPv4" && !i.internal)
    .map((i) => i.address);
}
