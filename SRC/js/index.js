document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.querySelector(".form-group");
    const descricaoInput = document.getElementById("description");
    const codigoHtml = document.getElementById("html-code");
    const codigoCss = document.getElementById("css-code");
    const fundoPagina = document.getElementById("generated-background");
    const restaurarBotao = document.getElementById("reset-background");
    const botao = document.getElementById("generate-btn");
    const textoBotao = document.getElementById("btn-text");
    const status = document.getElementById("generation-status");
    const exemploBotao = document.getElementById("example-btn");
    const linkOnline = document.getElementById("live-link");
    const hospedagemEstatica = location.hostname.endsWith(".github.io");
    let carregando = false;
    let exemploAtual = 0;
    if (hospedagemEstatica) {
        linkOnline.hidden = false;
        botao.disabled = true;
        status.textContent = "A geração por IA está na versão online. Abra a versão com IA ou teste um exemplo local.";
    }
    exemploBotao.addEventListener("click", function () {
        if (carregando) return;
        const exemplos = [
            { html: '<div class="aurora"></div>', css: "body { margin: 0; min-height: 100vh; background: radial-gradient(ellipse at 20% 25%, #16c7b0 0%, transparent 48%), radial-gradient(ellipse at 80% 65%, #713bf0 0%, transparent 55%), #10132d; }" },
            { html: '<div class="poente"></div>', css: "body { margin: 0; min-height: 100vh; background: radial-gradient(circle at 65% 65%, #ffe8a3 0%, #ff9560 18%, transparent 19%), linear-gradient(170deg, #2b1749, #ae507e 60%, #ffb36d); }" },
            { html: '<div class="grade"></div>', css: "body { margin: 0; min-height: 100vh; background: linear-gradient(90deg, #47e5ff22 1px, transparent 1px), linear-gradient(#47e5ff22 1px, transparent 1px), radial-gradient(ellipse, #15354c, #071018); background-size: 32px 32px, 32px 32px, auto; }" }
        ];
        exibirResultado(exemplos[exemploAtual++ % exemplos.length]);
        status.textContent = "Exemplo aplicado ao fundo da página, sem uso da IA.";
    });

    restaurarBotao.addEventListener("click", function () {
        if (carregando) return;
        fundoPagina.replaceChildren();
        fundoPagina.hidden = true;
        document.body.classList.remove("has-generated-background");
        restaurarBotao.hidden = true;
        codigoHtml.textContent = "";
        codigoCss.textContent = "";
        status.textContent = "Fundo original restaurado.";
    });

    formulario.addEventListener("submit", async function (evento) {
        evento.preventDefault();
        const descricao = descricaoInput.value.trim();
        if (carregando || hospedagemEstatica) return;
        if (!descricao || descricao.length > 2000) {
            status.textContent = "Digite uma descrição de até 2000 caracteres.";
            return;
        }

        mostrarCarregamento(true);
        status.textContent = "Gerando background com Gemini...";

        try {
            const resposta = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ descricao }),
                signal: AbortSignal.timeout(30000)
            });
            if (resposta.status === 429) throw new Error("Limite de geração atingido. Tente mais tarde ou veja um exemplo sem IA.");
            if (!resposta.ok) throw new Error("A IA está indisponível no momento. Tente novamente ou veja um exemplo sem IA.");
            const dados = await resposta.json();
            exibirResultado(dados);
            status.textContent = "Background aplicado à página! Confira os códigos abaixo.";
        } catch (erro) {
            console.error("Erro ao gerar o background mágico:", erro);
            status.textContent = erro.message?.startsWith("Limite de geração") || erro.message?.startsWith("A IA está indisponível") ? erro.message : "Não foi possível gerar o background. Tente novamente ou veja um exemplo sem IA.";
        } finally {
            mostrarCarregamento(false);
        }
    });

    function exibirResultado(dados) {
        if (!dados || typeof dados.html !== "string" || typeof dados.css !== "string" ||
            !dados.html.trim() || !dados.css.trim() || dados.html.length > 30000 ||
            dados.css.length > 50000 || /<\/style/i.test(dados.css)) {
            throw new Error("Resposta HTML/CSS inválida.");
        }
        const htmlSeguro = validarHtml(dados.html);
        // O iframe é a camada de fundo da própria página, não uma janela de prévia.
        // O isolamento impede que o CSS da IA altere os controles ou carregue recursos externos.
        const iframe = document.createElement("iframe");
        iframe.title = "Fundo decorativo gerado";
        iframe.tabIndex = -1;
        iframe.setAttribute("aria-hidden", "true");
        iframe.setAttribute("sandbox", "");
        iframe.setAttribute("referrerpolicy", "no-referrer");
        
        iframe.srcdoc = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">' +
            '<meta http-equiv="Content-Security-Policy" content="default-src &#39;none&#39;; style-src &#39;unsafe-inline&#39;; base-uri &#39;none&#39;; form-action &#39;none&#39;">' +
            '<style>html,body{margin:0;min-height:100%;}body{min-height:100vh;}</style><style>' +
            dados.css + '</style></head><body>' + htmlSeguro + '</body></html>';

        fundoPagina.replaceChildren(iframe);
        fundoPagina.hidden = false;
        document.body.classList.add("has-generated-background");
        restaurarBotao.hidden = false;
        codigoHtml.textContent = htmlSeguro;
        codigoCss.textContent = dados.css;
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
        botao.disabled = valor || hospedagemEstatica;
        exemploBotao.disabled = valor;
        restaurarBotao.disabled = valor;
        formulario.setAttribute("aria-busy", String(valor));
        textoBotao.textContent = valor ? "Carregando Background..." : "Gerar Background Mágico";
    }
});
