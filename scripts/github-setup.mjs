#!/usr/bin/env node
/**
 * Lokales GitHub-Setup — Token wird nur im Terminal eingegeben und nie gespeichert.
 * Aufruf: npm run github:setup
 */

import { spawnSync, execSync } from "child_process";
import { readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

function log(msg) {
  console.log(msg);
}

function run(cmd, args, options = {}) {
  return spawnSync(cmd, args, {
    cwd: ROOT,
    encoding: "utf8",
    ...options,
  });
}

function runInherit(cmd, args, options = {}) {
  return spawnSync(cmd, args, {
    cwd: ROOT,
    stdio: "inherit",
    ...options,
  });
}

function hasCommand(name) {
  const result = spawnSync("which", [name], { encoding: "utf8" });
  return result.status === 0;
}

function printInstructions() {
  log("");
  log("╔══════════════════════════════════════════════════════════════╗");
  log("║           GitHub Token einrichten (nur lokal)               ║");
  log("╚══════════════════════════════════════════════════════════════╝");
  log("");
  log("1. Token erstellen:");
  log("   https://github.com/settings/tokens");
  log('   → „Generate new token (classic)" oder Fine-grained Token');
  log("");
  log("2. Benötigte Berechtigungen:");
  log('   • Classic: Haken bei „repo" (für private Repos)');
  log('   • Oder „public_repo" (nur öffentliche Repos)');
  log("");
  log("3. Sicherheit:");
  log("   • Token NUR lokal verwenden — wird nie ins Projekt geschrieben");
  log("   • Token nie committen oder auf der Website eingeben");
  log("");
}

/** Token-Eingabe mit maskierter Anzeige (*). */
function promptToken(prompt) {
  return new Promise((resolve, reject) => {
    process.stdout.write(prompt);

    if (!process.stdin.isTTY) {
      let data = "";
      process.stdin.setEncoding("utf8");
      process.stdin.on("data", (chunk) => {
        data += chunk;
      });
      process.stdin.on("end", () => resolve(data.trim()));
      return;
    }

    const stdin = process.stdin;
    const wasRaw = stdin.isRaw;
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");

    let token = "";

    const cleanup = () => {
      if (stdin.isTTY) stdin.setRawMode(wasRaw ?? false);
      stdin.pause();
      stdin.removeListener("data", onData);
    };

    const onData = (char) => {
      if (char === "\n" || char === "\r" || char === "\u0004") {
        cleanup();
        process.stdout.write("\n");
        resolve(token.trim());
      } else if (char === "\u0003") {
        cleanup();
        process.stdout.write("\n");
        reject(new Error("Abgebrochen."));
      } else if (char === "\u007f" || char === "\b") {
        if (token.length > 0) {
          token = token.slice(0, -1);
          process.stdout.write("\b \b");
        }
      } else if (char >= " ") {
        token += char;
        process.stdout.write("*");
      }
    };

    stdin.on("data", onData);
  });
}

function authWithToken(token) {
  return run("gh", ["auth", "login", "--with-token", "-h", "github.com"], {
    input: `${token}\n`,
  });
}

function verifyAuth() {
  const result = run("gh", ["auth", "status", "-h", "github.com"]);
  return result.status === 0;
}

function getGitHubUser() {
  const result = run("gh", ["api", "user", "-q", ".login"]);
  if (result.status !== 0) return null;
  return result.stdout.trim();
}

function getRemoteUrl() {
  const result = run("git", ["remote", "get-url", "origin"]);
  if (result.status !== 0) return null;
  return result.stdout.trim();
}

function ensureHttpsRemote(user, repoName) {
  const url = getRemoteUrl();
  const httpsUrl = `https://github.com/${user}/${repoName}.git`;

  if (!url || url.startsWith("git@") || url.startsWith("ssh://")) {
    log("");
    log(`Remote wird auf HTTPS umgestellt (Token funktioniert nicht mit SSH):`);
    log(`  ${httpsUrl}`);
    const set = run("git", ["remote", "set-url", "origin", httpsUrl]);
    if (set.status !== 0) {
      run("git", ["remote", "add", "origin", httpsUrl]);
    }
  }
}

function commitIfNeeded() {
  const status = execSync("git status --porcelain", {
    cwd: ROOT,
    encoding: "utf8",
  });

  if (!status.trim()) {
    log("Keine uncommitteten Änderungen.");
    return false;
  }

  log("");
  log("Uncommittete Änderungen gefunden — committe automatisch …");
  runInherit("git", ["add", "-A"]);
  const commit = runInherit("git", [
    "commit",
    "-m",
    "chore: lokale Änderungen vor GitHub-Push",
  ]);

  if (commit.status !== 0) {
    log("⚠ Commit fehlgeschlagen. Bitte manuell committen und erneut versuchen.");
    return false;
  }

  log("✓ Änderungen committed.");
  return true;
}

function repoExists(user, repoName) {
  const result = run("gh", ["repo", "view", `${user}/${repoName}`]);
  return result.status === 0;
}

function pushToGitHub(user, repoName) {
  ensureHttpsRemote(user, repoName);
  runInherit("gh", ["auth", "setup-git", "-h", "github.com"]);

  if (repoExists(user, repoName)) {
    log("");
    log(`Repository ${user}/${repoName} existiert bereits — pushe …`);
    const branch = execSync("git branch --show-current", {
      cwd: ROOT,
      encoding: "utf8",
    }).trim();
    return runInherit("git", ["push", "-u", "origin", branch]);
  }

  log("");
  log("Erstelle Repository auf GitHub und pushe …");
  return runInherit("gh", [
    "repo",
    "create",
    repoName,
    "--public",
    "--source=.",
    "--remote=origin",
    "--push",
  ]);
}

function printFallback(tokenHint = "<DEIN_TOKEN>") {
  log("");
  log("── Fallback: Token manuell einfügen ──");
  log("Falls das Skript fehlschlägt, im Terminal ausführen:");
  log("");
  log(`  echo "${tokenHint}" | gh auth login --with-token -h github.com`);
  log("  gh auth setup-git -h github.com");
  log("  git push -u origin main");
  log("");
}

async function main() {
  printInstructions();

  if (!hasCommand("gh")) {
    log("✗ GitHub CLI (gh) ist nicht installiert.");
    log("  Installation: https://cli.github.com/");
    process.exit(1);
  }

  if (!hasCommand("git")) {
    log("✗ Git ist nicht installiert.");
    process.exit(1);
  }

  let token;
  try {
    token = await promptToken("GitHub Token eingeben: ");
  } catch {
    process.exit(1);
  }

  if (!token) {
    log("✗ Kein Token eingegeben.");
    process.exit(1);
  }

  log("");
  log("Melde bei GitHub an …");

  const authResult = authWithToken(token);

  if (authResult.status !== 0) {
    log("✗ Anmeldung fehlgeschlagen:");
    if (authResult.stderr) log(authResult.stderr.trim());
    if (authResult.stdout) log(authResult.stdout.trim());
    printFallback("<DEIN_TOKEN>");
    process.exit(1);
  }

  if (!verifyAuth()) {
    log("✗ gh auth status meldet weiterhin einen Fehler.");
    printFallback("<DEIN_TOKEN>");
    process.exit(1);
  }

  log("✓ Erfolgreich bei GitHub angemeldet.");

  const user = getGitHubUser();
  if (!user) {
    log("⚠ GitHub-Benutzername konnte nicht ermittelt werden.");
  } else {
    log(`  Angemeldet als: ${user}`);
  }

  const pkg = JSON.parse(
    readFileSync(join(ROOT, "package.json"), "utf8"),
  );
  const repoName = pkg.name || "lea-homepage";

  commitIfNeeded();

  if (!user) {
    log("");
    log("Push übersprungen — Benutzername unbekannt.");
    printFallback("<DEIN_TOKEN>");
    process.exit(0);
  }

  const pushResult = pushToGitHub(user, repoName);

  if (pushResult.status === 0) {
    log("");
    log("✓ Fertig!");
    log(`  Repository: https://github.com/${user}/${repoName}`);
  } else {
    log("");
    log("⚠ Push fehlgeschlagen. Auth war erfolgreich — versuche manuell:");
    log(`  git push -u origin main`);
    log(`  Repository-URL: https://github.com/${user}/${repoName}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
