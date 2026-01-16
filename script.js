function converter_link() {
    const AFFILIATE_ID = "18319830206";

    const caixaResposta = document.getElementById("caixa_resposta");
    const resposta = document.getElementById("resposta");

    caixaResposta.style.display = "block";
    resposta.innerHTML = "<p>Convertendo link...</p>";

    let link = document.getElementById("area_link_original").value.trim();

    if (!link) {
        resposta.innerHTML = "<p>Cole um link da Shopee.</p>";
        return;
    }

    try {
        let url = new URL(link);

        url.searchParams.delete("utm_source");
        url.searchParams.delete("utm_medium");
        url.searchParams.delete("utm_campaign");

        url.searchParams.set("utm_source", "an_" + AFFILIATE_ID);
        url.searchParams.set("utm_medium", "affiliates");

        const linkFinal = url.toString();

        // Mostra mensagem independentemente do clipboard
        resposta.innerHTML = "<p>Link convertido. Copiando...</p>";

        navigator.clipboard.writeText(linkFinal)
            .then(() => {
                resposta.innerHTML = "<p><strong>Link copiado com sucesso!</strong></p>";
            })
            .catch(() => {
                resposta.innerHTML = "<p><strong>Link convertido, mas não foi possível copiar automaticamente.</strong></p>";
            });

    } catch (erro) {
        resposta.innerHTML = "<p>Link inválido.</p>";
    }
}

function fechar() {
    document.getElementById("caixa_resposta").style.display = "none";
}
