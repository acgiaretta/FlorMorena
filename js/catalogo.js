// Catálogo: monta os cards a partir da lista de produtos (dados.js)
// e controla a troca de foto nos cards de tops e calças.

const listaConjuntos = document.querySelector('.lista-conjuntos');
const listaTops = document.querySelector('.lista-tops');

// Recebe UM produto e devolve o HTML do card dele
function criarCardConjunto(produto) {
    return `
        <div class="col">
            <div class="produto">
                <div class="produto-img">
                    <img src="${produto.imagem}" alt="${produto.alt}">
                </div>
                <h3>${produto.nome}</h3>
                <p class="preco">${formatarPreco(produto.preco)}</p>
                <a href="detalhes-produto.html?id=${produto.id}" class="btn btn-flor">Ver Detalhes</a>
            </div>
        </div>`;
}

// Pega só os conjuntos, transforma cada um em HTML e coloca na página
listaConjuntos.innerHTML = produtos
    .filter(function (produto) { return produto.categoria === 'conjunto'; })
    .map(criarCardConjunto)
    .join('');

// ----- Troca de foto (top <-> calça): clicar na foto ou na seta -----
listaTops.addEventListener('click', function (evento) {
    const areaFoto = evento.target.closest('.produto-img');
    if (!areaFoto) { return; }

    const card = areaFoto.closest('.produto');
    const mostrandoCalca = card.classList.toggle('mostrar-back');

    const seta = areaFoto.querySelector('.seta-foto');
    seta.setAttribute('aria-label', mostrandoCalca ? 'Ver foto do top' : 'Ver foto da calça');
});