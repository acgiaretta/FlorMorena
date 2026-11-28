// Vitrine da home: mostra os produtos marcados com destaque: true em dados.js

const listaDestaques = document.querySelector('.lista-destaques');

listaDestaques.innerHTML = produtos
    .filter(function (produto) { return produto.destaque; })
    .map(criarCardConjunto)
    .join('');