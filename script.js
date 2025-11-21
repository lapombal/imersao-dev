let cardContainer = document.querySelector(".card-container");
let dados = [];
const caixaDeBusca = document.querySelector("#caixa-de-busca");

async function iniciarBusca() {
    // 1. Verifica se os dados já foram carregados para evitar múltiplas chamadas
    if (dados.length > 0) {
        return;
    }
    
    try {
        // 2. Tenta buscar e carregar os dados do JSON
        let resposta = await fetch("data.json");
        dados = await resposta.json();
    
        // 3. Filtra os dados com base no valor atual da caixa de busca
        filtrarErenderizar();
    
        // 4. Adiciona o listener para filtrar em tempo real conforme o usuário digita
        caixaDeBusca.addEventListener("input", () => filtrarErenderizar());
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
    }
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar os novos
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p>${dado.data_criacao}</p>
            <p>${dado.descricao}</p>
            <a href="${dado.link}" target="_blank">Saiba mais</a>
        `
        cardContainer.appendChild(article);
    }
}

function filtrarErenderizar() {
    const termoBusca = caixaDeBusca.value.toLowerCase();
    const dadosFiltrados = dados.filter(dado => {
        return (
            dado.nome.toLowerCase().includes(termoBusca) ||
            dado.descricao.toLowerCase().includes(termoBusca)
        );
    });
    renderizarCards(dadosFiltrados);
}
