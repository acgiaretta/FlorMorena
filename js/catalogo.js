// Catálogo: monta os cards a partir da lista de produtos (dados.js)
// e controla a troca de foto nos cards de tops e calças.

const listaConjuntos = document.querySelector('.lista-conjuntos');
const listaTops = document.querySelector('.lista-tops');

listaConjuntos.innerHTML = produtos
    .filter(function (produto) { return produto.categoria === 'conjunto'; })
    .map(criarCardConjunto)
    .join('');

listaTops.innerHTML = produtos
    .filter(function (produto) { return produto.categoria === 'topcalca'; })
    .map(criarCardTopCalca)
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