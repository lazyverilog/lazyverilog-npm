#!/usr/bin/env node
// Runs the latest LazyVerilog language server over this process's stdio, downloading it on first use.
import { spawn } from "node:child_process";
import { latestBinary } from "./install.ts";

let bin: string | undefined;
try {
  bin = await latestBinary();
} catch (e) {
  process.stderr.write(`[lazyverilog-lsp] cannot get the server: ${(e as Error).message}\n`);
}
if (!bin) {
  process.stderr.write("[lazyverilog-lsp] no server for this platform and none cached\n");
  process.exit(1);
}

const child = spawn(bin, process.argv.slice(2), { stdio: "inherit" });
for (const signal of ["SIGINT", "SIGTERM"] as const) process.on(signal, () => child.kill(signal));
child.on("error", (e) => {
  process.stderr.write(`[lazyverilog-lsp] ${bin}: ${e.message}\n`);
  process.exitCode = 1;
});
// process.exit() here trips a libuv assertion on Windows while the inherited stdio closes; let Node exit on its own.
child.on("exit", (code, signal) => (process.exitCode = code ?? (signal ? 1 : 0)));
