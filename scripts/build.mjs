import { cpSync, mkdirSync } from "node:fs";
// Publica somente a interface. Funções e testes não são arquivos estáticos.
mkdirSync("public", { recursive: true });
cpSync("index.html", "public/index.html");
cpSync("SRC", "public/SRC", { recursive: true });
