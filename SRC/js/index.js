document.addEventListener("DOMContentLoaded", function() {
    const formulario = document.querySelector(".form-group");
    const descricaoInput = document.getElementById("description");
    const codigoHtml = document.getElementById("html-code");
    const codigoCss = document.getElementById("css-code");
    const secaoPreview = document.getElementById("preview-section");
    formulario.addEventListener("submit", async function(evento) {
        evento.preventDefault(); //evitar o recarregamento da página

        //2. obter o valor digitado elo usuario no campo de texto
        const descricao = descricaoInput.value.trim();
        if (!descricao) {
            return;
        }
        //3. Exibir um indicador de carregamento
        mostrarCarregamento(true);

        //4. Faz uma requisição HTTP (POST) para a API do n8n, enviando o texto do formulário no corpo da requisição em formato JSON.
        try{
            const resposta = await fetch("https://kauanmoacir.app.n8n.cloud/webhook/fundo-magico",{
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({descricao})
            });
            const dados = await resposta.json();

            codigoHtml.textContent = dados.html || "";
            codigoCss.textContent = dados.css || "";

            secaoPreview.style.display = "block";
            secaoPreview.innerHTML = dados.html || "";



            let tagEstilo = document.getElementById("estilo-dinamico");
            if (tagEstilo){
                tagEstilo.remove();
            }

            if (dados.css){
                tagEstilo = document.createElement("style");
                tagEstilo.id = "estilo-dinamico";
                tagEstilo.textContent = dados.css;
                document.head.appendChild(tagEstilo);
            }

        }catch(error){
                console.error("Erro ao gerar o background mágico:", error);
                codigoHtml.textContent = "Erro ao gerar o HTML, tente novamente.";
                codigoCss.textContent = "Erro ao gerar o CSS, tente novamente.";
                secaoPreview.innerHTML = "";
        }finally{
            mostrarCarregamento(false);
        }

    });

    function mostrarCarregamento(loading) {   
        const botaoEnviar = document.getElementById("generate-btn");
        if (loading) {
            botaoEnviar.textContent = "Carregando Background...";
        } else {
            botaoEnviar.textContent = "Gerar Background Mágico";
        }
    }
});