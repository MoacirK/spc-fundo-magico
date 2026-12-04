import { test } from "node:test";
import assert from "node:assert/strict";
import { criarHandler, config } from "../netlify/functions/generate.mjs";

const exemplo = { html: '<div class="fundo"></div>', css: "body{background:blue}" };
const url = "https://fundosmagico.netlify.app/api/generate";
const requisicao = (body = { descricao: "céu azul" }, extras = {}) => new Request(url, {
    method: "POST", headers: { "Content-Type": "application/json", Origin: new URL(url).origin },
    body: JSON.stringify(body), ...extras
});
const ok = () => new Response(JSON.stringify({ candidates: [{ finishReason: "STOP", content: { parts: [{ text: JSON.stringify(exemplo) }] } }] }));
const handler = (chamar = async () => ok(), env = { GEMINI_API_KEY: "chave-ficticia-de-teste" }) => criarHandler({ env, chamar });

test("geração válida e chave apenas no cabeçalho do provedor", async () => {
    const resposta = await handler(async (destino, opcoes) => {
        assert.equal(destino, "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent");
        assert.equal(opcoes.headers["x-goog-api-key"], "chave-ficticia-de-teste");
        assert.equal(JSON.parse(opcoes.body).contents[0].parts[0].text, "céu azul");
        assert.equal(JSON.parse(opcoes.body).generationConfig.responseMimeType, "application/json");
        return ok();
    })(requisicao());
    assert.equal(resposta.status, 200);
    assert.deepEqual(await resposta.json(), exemplo);
});
test("GET rejeitado", async () => assert.equal((await handler()(new Request(url))).status, 405));
test("origem externa rejeitada", async () => assert.equal((await handler()(requisicao({}, { headers: { Origin: "https://outro.example", "Content-Type": "application/json" } }))).status, 403));
test("tipo de conteúdo rejeitado", async () => assert.equal((await handler()(requisicao({}, { headers: { "Content-Type": "text/plain" } }))).status, 415));
test("descrição vazia rejeitada", async () => assert.equal((await handler()(requisicao({ descricao: " " }))).status, 400));
test("descrição longa rejeitada", async () => assert.equal((await handler()(requisicao({ descricao: "a".repeat(2001) }))).status, 400));
test("corpo grande rejeitado", async () => assert.equal((await handler()(requisicao({ descricao: "a".repeat(17000) }))).status, 413));
test("JSON inválido rejeitado", async () => assert.equal((await handler()(requisicao({}, { body: "{" }))).status, 400));
test("chave ausente retorna 503", async () => assert.equal((await handler(undefined, {})(requisicao())).status, 503));
test("cota esgotada retorna 429", async () => assert.equal((await handler(async () => new Response("", { status: 429 }))(requisicao())).status, 429));
test("erro do provedor não vaza detalhes", async () => {
    const r = await handler(async () => new Response("segredo", { status: 403 }))(requisicao());
    assert.equal(r.status, 503); assert.ok(!(await r.text()).includes("segredo"));
});
test("resposta incompleta rejeitada", async () => assert.equal((await handler(async () => new Response(JSON.stringify({ candidates: [] })))(requisicao())).status, 502));
test("CSS que fecha a tag style rejeitado", async () => {
    const r = await handler(async () => new Response(JSON.stringify({ candidates: [{ finishReason: "STOP", content: { parts: [{ text: JSON.stringify({ ...exemplo, css: "</style><script>1</script>" }) }] } }] })))(requisicao());
    assert.equal(r.status, 502);
});
test("timeout tratado", async () => assert.equal((await handler(async () => { throw Object.assign(new Error("timeout"), { name: "TimeoutError" }); })(requisicao())).status, 504));
test("rate limit por IP e domínio configurado", () => assert.deepEqual(config.rateLimit, { windowLimit: 3, windowSize: 60, aggregateBy: ["ip", "domain"] }));
