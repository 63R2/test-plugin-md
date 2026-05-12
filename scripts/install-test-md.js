#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const packageRoot = path.resolve(__dirname, "..");
const sourceFile = path.join(packageRoot, "test.md");

// INIT_CWD = složka projektu, ze které byl spuštěn npm install
const targetRoot = process.env.INIT_CWD || process.cwd();
const targetFile = path.join(targetRoot, "test.md");

function log(message) {
    console.log(`[test-md-plugin] ${message}`);
}

if (!fs.existsSync(sourceFile)) {
    console.error("[test-md-plugin] Chyba: test.md nebyl nalezen v balíčku.");
    process.exit(1);
}

if (fs.existsSync(targetFile)) {
    log("test.md už v projektu existuje, nepřepisuji.");
    process.exit(0);
}

fs.copyFileSync(sourceFile, targetFile);

log(`test.md byl zkopírován do projektu: ${targetFile}`);
