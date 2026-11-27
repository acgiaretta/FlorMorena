// Página do carrinho: mostra os itens e calcula o total.

const areaCompra = document.getElementById('area-compra');
const listaItens = document.getElementById('itens-carrinho');
const campoTotal = document.getElementById('total-pedido');

// Troca toda a área por uma mensagem (carrinho vazio, pedido finalizado...)
function mostrarMensagem(titulo, texto) {
    areaCompra.innerHTML = `
        <div class="col-12 text-center py-5 mensagem-compra">
            <h2>${titulo}</h2>
            <p>${texto}</p>
            <a href="produtos.html" class="btn btn-flor">Ver Produtos</a>
        </div>`;
}

function renderizarCarrinho() {
    const carrinho = lerCarrinho();
    let html = '';
    let total = 0;

    carrinho.forEach(function (item) {
        const produto = buscarProduto(item.id);
        if (!produto) { return; } // pula itens que não existem mais no catálogo

        const subtotal = produto.preco * item.quantidade;
        total += subtotal;

        html += `
            <div class="item-carrinho">
                <img src="${produto.imagem}" alt="${produto.alt}" class="item-carrinho-img">
                <div class="item-carrinho-info">
                    <h3>${produto.nome}</h3>
                    <p class="item-carrinho-detalhe">
                        Tamanho ${item.tamanho} · ${formatarPreco(produto.preco)} cada · Qtd: ${item.quantidade}
                    </p>
                </div>
                <p class="item-carrinho-subtotal">${formatarPreco(subtotal)}</p>
            </div>`;
    });

    if (html === '') {
        mostrarMensagem('Seu carrinho está vazio', 'Escolha seus produtos para começar.');
        return;
    }

    listaItens.innerHTML = html;
    campoTotal.textContent = formatarPreco(total);
}

renderizarCarrinho();