// Funções que desenham os cards de produto.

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

// Igual ao anterior, mas com a segunda imagem (calça) e a seta pra alternar
function criarCardTopCalca(produto) {
    return `
        <div class="col">
            <div class="produto has-back">
                <div class="produto-img">
                    <img class="front" src="${produto.imagem}" alt="${produto.alt}">
                    <img class="back" src="${produto.imagem2}" alt="${produto.alt2}">
                    <button type="button" class="seta-foto" aria-label="Ver foto da calça">&rsaquo;</button>
                </div>
                <h3>${produto.nome}</h3>
                <p class="preco">${formatarPreco(produto.preco)}</p>
                <a href="detalhes-produto.html?id=${produto.id}" class="btn btn-flor">Ver Detalhes</a>
            </div>
        </div>`;
}