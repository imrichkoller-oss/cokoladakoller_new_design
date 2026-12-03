import fs from "fs";
import path from "path";
import { spawn } from "child_process";

const mode = process.argv[2] === "dev" ? "dev" : "start";

function readPortFromEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return null;
  const content = fs.readFileSync(filePath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const match = trimmed.match(/^PORT\s*=\s*["']?(\d+)["']?/);
    if (match) return match[1];
  }
  return null;
}

const root = process.cwd();
const port =
  process.env.PORT ||
  readPortFromEnvFile(path.join(root, ".env.local")) ||
  readPortFromEnvFile(path.join(root, ".env")) ||
  "3000";

const nextBin = path.join(root, "node_modules", ".bin", "next");
const child = spawn(nextBin, [mode, "-H", "0.0.0.0", "-p", String(port)], {
  stdio: "inherit",
  env: { ...process.env, PORT: String(port) },
});

child.on("exit", (code) => process.exit(code ?? 0));
