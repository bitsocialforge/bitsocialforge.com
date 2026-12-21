import { spawn } from "node:child_process";
import { resolvePort } from "./dev-server-utils.mts";
import {
  ensurePortlessProxy,
  fallbackHost,
  fallbackUrlHost,
  forwardChildExit,
  getLocalServerCommand,
  getPortlessAppName,
  portlessBin,
  portlessEnv,
} from "./local-server-utils.mts";

const fallbackRequestedPort = Number(process.env.PORT) || 4173;

const command = getLocalServerCommand();
let args: string[];

if (command === portlessBin) {
  ensurePortlessProxy();
  args = [getPortlessAppName(), "vite"];
} else {
  const port = await resolvePort(fallbackRequestedPort, fallbackHost);
  const fallbackUrl = `http://${fallbackUrlHost}:${port}`;

  args = ["--host", fallbackHost, "--port", String(port), "--strictPort"];

  if (command !== portlessBin && process.env.PORTLESS !== "0") {
    console.warn(`portless unavailable on this platform, using vite directly on ${fallbackUrl}`);
  } else {
    console.log(`Starting Vite directly at ${fallbackUrl}`);
  }

  if (port !== fallbackRequestedPort) {
    console.log(
      `Preferred port ${fallbackRequestedPort} is busy, so this run will use ${fallbackUrl}.`,
    );
  }
}

const child = spawn(command, args, {
  stdio: "inherit",
  env: command === portlessBin ? { ...portlessEnv, FORGE_PREVIEW: "1" } : process.env,
});

forwardChildExit(child);
