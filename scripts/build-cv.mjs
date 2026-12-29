import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const profile = mkdtempSync(join(tmpdir(), "portfolio-cv-"));
const chrome = spawn(process.env.CHROME_PATH || "google-chrome", [
  "--headless", "--no-first-run", "--no-default-browser-check",
  "--disable-background-networking", "--disable-extensions",
  "--remote-debugging-pipe", `--user-data-dir=${profile}`,
], { stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"] });

let id = 0;
const closed = new Promise((resolve) => chrome.once("close", resolve));
let buffer = "";
let pending;
let loaded;
chrome.stdio[4].setEncoding("utf8").on("data", (chunk) => {
  const messages = (buffer + chunk).split("\0");
  buffer = messages.pop();
  for (const message of messages) {
    const reply = JSON.parse(message);
    if (reply.method === "Page.loadEventFired") loaded?.(reply.sessionId);
    if (reply.id !== id) continue;
    if (reply.error) pending.reject(new Error(reply.error.message));
    else pending.resolve(reply.result);
  }
});

function send(method, params = {}, sessionId) {
  return new Promise((resolve, reject) => {
    pending = { resolve, reject };
    chrome.stdio[3].write(JSON.stringify({ id: ++id, method, params, sessionId }) + "\0");
  });
}

chrome.on("error", (error) => pending?.reject(error));
chrome.on("exit", () => pending?.reject(new Error("Chrome exited unexpectedly")));
const timeout = setTimeout(() => pending?.reject(new Error("CV build timed out")), 30000);

try {
  const files = new Map();
  for (const name of ["cv-uiux", "cv-dev", "cv-ndaru-santosa-resume"]) {
    const path = resolve("public/cv", name);
    const { targetId } = await send("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
    const page = (method, params) => send(method, params, sessionId);
    await page("Page.enable");
    const navigation = new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("CV did not load")), 10000);
      loaded = (session) => {
        if (session !== sessionId) return;
        clearTimeout(timer);
        resolve();
      };
    });
    await page("Page.navigate", { url: pathToFileURL(path + ".html").href });
    await navigation;
    const { result } = await page("Runtime.evaluate", {
      expression: `document.fonts.ready.then(async () => {
        await Promise.all([...document.images].map(img => img.decode()));
        const sheet = document.querySelector(".page");
        return sheet && sheet.scrollHeight <= sheet.clientHeight && sheet.scrollWidth <= sheet.clientWidth;
      })`,
      awaitPromise: true,
    });
    if (!result.value) throw new Error(`Check content and A4 overflow in ${name}.html`);
    const { data } = await page("Page.printToPDF", { preferCSSPageSize: true, printBackground: true });
    const pdf = Buffer.from(data, "base64");
    if (pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length !== 1) {
      throw new Error(`${name}.html must print on one A4 page`);
    }
    files.set(path + ".pdf", pdf);
  }
  for (const [path, pdf] of files) {
    writeFileSync(path, pdf);
    console.log(`Generated ${path}`);
  }
} finally {
  clearTimeout(timeout);
  if (chrome.exitCode === null && !chrome.signalCode) {
    const kill = setTimeout(() => chrome.kill("SIGKILL"), 3000);
    void send("Browser.close").catch(() => {});
    await closed;
    clearTimeout(kill);
  }
  rmSync(profile, { recursive: true, force: true, maxRetries: 4 });
}
