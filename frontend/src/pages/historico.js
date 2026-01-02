const usuarioId = sessionStorage.getItem("usuario_id");

if (!usuarioId) {
    window.location.href = "calculadora.html";
}

document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("historico-lista");

    fetch(`http://localhost:3000/historico?usuario=${usuarioId}`)
        .then(res => res.json())
        .then(dados => {

            if (!dados || !dados.length) {
                container.innerHTML = "<p>Nenhuma emissão registrada.</p>";
                return;
            }

            container.innerHTML = "";

            dados.forEach(item => {

                const dataFormatada = item.data_emissao
                    .split("T")[0]
                    .split("-")
                    .reverse()
                    .join("/");

                let nivelClass = "nivel-verde";
                let nivelTexto = "Baixo";

                if (item.co2_emitido > 50) {
                    nivelClass = "nivel-vermelho";
                    nivelTexto = "Alto";
                } else if (item.co2_emitido > 20) {
                    nivelClass = "nivel-laranja";
                    nivelTexto = "Médio";
                }

                const card = document.createElement("div");
                card.classList.add("historico-card", nivelClass);

                card.innerHTML = `
                    <div class="historico-topo">
                        <span class="historico-data">${dataFormatada}</span>
                        <span class="historico-nivel">${nivelTexto}</span>
                    </div>

                    <div class="historico-info">
                        <p><strong>Veículo:</strong> ${item.tipo}</p>
                        <p><strong>KM rodados:</strong> ${item.km_rodados} km</p>
                        <p class="historico-co2">
                            ${item.co2_emitido} kg CO₂
                        </p>
                    </div>
                `;

                container.appendChild(card);
            });
        })
        .catch(err => {
            console.error(err);
            container.innerHTML = "<p>Erro ao carregar histórico.</p>";
        });
});
