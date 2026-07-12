// Assembles the deploy artifact for an AI companion (byo_cms) site: only the
// private CMS templates, the manifest, and the stylesheet they reference.
// Run via `npm run package`; deploy site.zip with the aeopress MCP
// (start_deploy → upload → finalize_deploy).
import { execSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync } from "node:fs";

rmSync(".deploy", { recursive: true, force: true });
mkdirSync(".deploy/assets", { recursive: true });
cpSync("aeo-cms.json", ".deploy/aeo-cms.json");
cpSync(".aeo", ".deploy/.aeo", { recursive: true });
cpSync("dist/assets/aeo-cms.css", ".deploy/assets/aeo-cms.css");

rmSync("site.zip", { force: true });
execSync("zip -qr ../site.zip .", { cwd: ".deploy", stdio: "inherit" });
console.log("Wrote site.zip — deploy it via the aeopress MCP.");
