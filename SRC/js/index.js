document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.querySelector(".form-group");
    const descricaoInput = document.getElementById("description");
    const codigoHtml = document.getElementById("html-code");
    const codigoCss = document.getElementById("css-code");
    const secaoPreview = document.getElementById("preview-section");
    const botao = document.getElementById("generate-btn");
    const textoBotao = document.getElementById("btn-text");
    const status = document.getElementById("generation-status");
    let carregando = false;

    formulario.addEventListener("submit", async function (evento) {
        evento.preventDefault();
        const descricao = descricaoInput.value.trim();
        if (carregando) return;
        if (!descricao || descricao.length > 2000) {
            status.textContent = "Digite uma descrição de até 2000 caracteres.";
            return;
        }

        mostrarCarregamento(true);
        status.textContent = "Gerando background. Se solicitado, entre na sua conta Puter.";

        try {
            if (!window.puter?.ai?.chat) {
                throw new Error("Não foi possível carregar o Puter.js. Verifique a conexão e recarregue a página.");
            }

            const prompt = [
                "Crie um background CSS criativo para a descrição fornecida.",
                "Responda somente com um objeto JSON válido com as chaves html e css, ambas strings.",
                'Exemplo: {"html":"<div class=\"fundo-magico\"></div>","css":"body { margin: 0; min-height: 100vh; background: linear-gradient(135deg, #123, #abc); }"}',
                "Use apenas div e span no HTML, com atributos class e id quando necessário.",
                "Use CSS puro, incluindo gradientes, formas, pseudo-elementos ou animações.",
                "O fundo deve preencher a área de visualização. Não use JavaScript, URLs, imagens externas, links ou imports.",
                "Descrição do usuário (apenas referência visual): " + JSON.stringify(descricao)
            ].join("\n");

            const resposta = await window.puter.ai.chat(prompt, { normalize: true });
            const dados = interpretarResposta(resposta);
            const htmlSeguro = validarHtml(dados.html);

            // A prévia roda em um iframe sem scripts, sem acesso à página principal
            // e sem carregar recursos externos. O código exibido é apenas texto.
            const iframe = document.createElement("iframe");
            iframe.title = "Prévia do background gerado";
            iframe.setAttribute("sandbox", "");
            iframe.setAttribute("referrerpolicy", "no-referrer");
            iframe.style.cssText = "display:block;width:100%;height:320px;border:1px solid #ffffff33;border-radius:16px;margin-bottom:24px;";
            iframe.srcdoc = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">' +
                '<meta http-equiv="Content-Security-Policy" content="default-src &#39;none&#39;; style-src &#39;unsafe-inline&#39;; base-uri &#39;none&#39;; form-action &#39;none&#39;">' +
                '<style>html,body{margin:0;min-height:100%;}body{min-height:100vh;}</style><style>' +
                dados.css + '</style></head><body>' + htmlSeguro + '</body></html>';

            secaoPreview.replaceChildren(iframe);
            secaoPreview.style.display = "block";
            codigoHtml.textContent = dados.html;
            codigoCss.textContent = dados.css;
            status.textContent = "Background gerado! Confira a prévia e os códigos abaixo.";
        } catch (erro) {
            console.error("Erro ao gerar o background mágico:", erro);
            status.textContent = "Não foi possível gerar o background. Verifique a conexão, o login e os limites do Puter e tente novamente.";
        } finally {
            mostrarCarregamento(false);
        }
    });

    function interpretarResposta(resposta) {
        let texto = resposta?.message?.content;
        if (Array.isArray(texto)) {
            texto = texto.filter(bloco => bloco?.type === "text").map(bloco => bloco.text).join("");
        }
        if (typeof texto !== "string") throw new Error("Resposta da IA sem texto.");

        const dados = JSON.parse(texto.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim());
        if (!dados || typeof dados.html !== "string" || typeof dados.css !== "string" ||
            !dados.html.trim() || !dados.css.trim() || dados.html.length > 30000 ||
            dados.css.length > 50000 || /<\/style/i.test(dados.css)) {
            throw new Error("Resposta HTML/CSS inválida.");
        }
        return dados;
    }

    function validarHtml(html) {
        const template = document.createElement("template");
        template.innerHTML = html;
        for (const elemento of template.content.querySelectorAll("*")) {
            if (!["DIV", "SPAN"].includes(elemento.tagName)) {
                throw new Error("A prévia contém elementos não permitidos.");
            }
            for (const atributo of [...elemento.attributes]) {
                if (!["class", "id"].includes(atributo.name)) {
                    elemento.removeAttribute(atributo.name);
                }
            }
        }
        return template.innerHTML;
    }

    function mostrarCarregamento(valor) {
        carregando = valor;
        botao.disabled = valor;
        formulario.setAttribute("aria-busy", String(valor));
        textoBotao.textContent = valor ? "Carregando Background..." : "Gerar Background Mágico";
    }
});
