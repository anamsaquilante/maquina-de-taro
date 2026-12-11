// Gera o MaquinaDeTaro.exe para Windows usando o Neutralinojs.
// Uso (dentro da pasta desktop):  npm install  e depois  npm run build
// O .exe usa o navegador que já vem no Windows (WebView2), por isso fica pequeno.
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const RAIZ = path.resolve(__dirname, "..");          // pasta do projeto (index.html, style.css...)
const RES = path.join(__dirname, "resources");       // o que vai para dentro do .exe
const FONTES = path.join(__dirname, "node_modules", "@fontsource");
const run = (cmd) => execSync(cmd, { cwd: __dirname, stdio: "inherit" });

// 1. Copia os arquivos do projeto
fs.rmSync(RES, { recursive: true, force: true });
fs.mkdirSync(path.join(RES, "fontes"), { recursive: true });
for (const f of ["index.html", "style.css", "script.js"]) fs.copyFileSync(path.join(RAIZ, f), path.join(RES, f));
fs.cpSync(path.join(RAIZ, "cartas"), path.join(RES, "cartas"), { recursive: true });
fs.copyFileSync(path.join(__dirname, "icone.png"), path.join(RES, "icone.png"));

// 2. Fontes dentro do .exe, para funcionar sem internet
const fontes = [
  ["IM Fell English", "im-fell-english", "im-fell-english-latin-400-normal.woff2", 400, "normal"],
  ["IM Fell English", "im-fell-english", "im-fell-english-latin-400-italic.woff2", 400, "italic"],
  ["IM Fell English SC", "im-fell-english-sc", "im-fell-english-sc-latin-400-normal.woff2", 400, "normal"],
  ["Caveat", "caveat", "caveat-latin-600-normal.woff2", 600, "normal"],
  ["Courier Prime", "courier-prime", "courier-prime-latin-400-normal.woff2", 400, "normal"],
  ["Courier Prime", "courier-prime", "courier-prime-latin-700-normal.woff2", 700, "normal"],
];
let css = "";
for (const [familia, pacote, arquivo, peso, estilo] of fontes) {
  fs.copyFileSync(path.join(FONTES, pacote, "files", arquivo), path.join(RES, "fontes", arquivo));
  css += `@font-face{font-family:"${familia}";font-style:${estilo};font-weight:${peso};font-display:swap;src:url(fontes/${arquivo}) format("woff2")}\n`;
}
fs.writeFileSync(path.join(RES, "fontes.css"), css);

// troca as fontes do Google pelas fontes locais
let html = fs.readFileSync(path.join(RES, "index.html"), "utf8");
html = html.replace(/<link rel="preconnect"[^>]*>\s*/g, "").replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link rel="stylesheet" href="fontes.css">');
fs.writeFileSync(path.join(RES, "index.html"), html);

// 3. Baixa o Neutralino (só na primeira vez)
if (!fs.existsSync(path.join(__dirname, "bin", "neutralino-win_x64.exe"))) run("npx neu update");

// 4. Monta o .exe com tudo embutido (o ícone e o nome vêm do neutralino.config.json)
//    e copia para a pasta do projeto
run("npx neu build --embed-resources");
fs.copyFileSync(path.join(__dirname, "dist", "maquina-de-taro", "maquina-de-taro-win_x64.exe"), path.join(RAIZ, "MaquinaDeTaro.exe"));
console.log("Pronto: MaquinaDeTaro.exe");
