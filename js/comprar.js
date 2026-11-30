// Página do carrinho: mostra os itens e calcula o total.

const areaCompra = document.getElementById('area-compra');
const listaItens = document.getElementById('itens-carrinho');
const campoTotal = document.getElementById('total-pedido');

// Troca toda a área por uma mensagem (carrinho vazio, pedido finalizado...)
function mostrarMensagem(titulo, texto) {
    // Com uma mensagem na tela, a faixa "Finalizar Compra" não faz sentido
    const faixa = document.querySelector('.banner-compra');
    if (faixa) {
        faixa.style.display = 'none';
    }

    areaCompra.innerHTML = `
        <div class="col-12 text-center py-5 mensagem-compra">
            <h1 class="h2">${titulo}</h1>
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
            <div class="item-carrinho" data-id="${item.id}" data-tamanho="${item.tamanho}">
                <img src="${produto.imagem}" alt="${produto.alt}" class="item-carrinho-img">
                <div class="item-carrinho-info">
                    <h3>${produto.nome}</h3>
                    <p class="item-carrinho-detalhe">
                        Tamanho ${item.tamanho} · ${formatarPreco(produto.preco)} cada
                    </p>
                    <div class="item-carrinho-controles">
                        <button type="button" class="btn btn-sm btn-outline-secondary" data-acao="diminuir"
                            aria-label="Diminuir quantidade" ${item.quantidade === 1 ? 'disabled' : ''}>−</button>
                        <span class="item-carrinho-qtd">${item.quantidade}</span>
                        <button type="button" class="btn btn-sm btn-outline-secondary" data-acao="aumentar"
                            aria-label="Aumentar quantidade">+</button>
                        <button type="button" class="btn btn-sm btn-link text-danger" data-acao="remover">Remover</button>
                    </div>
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

// Cliques nos botões −, + e Remover.
listaItens.addEventListener('click', function (evento) {
    const botao = evento.target.closest('button[data-acao]');
    if (!botao) { return; }

    const linha = botao.closest('.item-carrinho');
    const id = Number(linha.dataset.id);
    const tamanho = linha.dataset.tamanho;
    const acao = botao.dataset.acao;

    if (acao === 'aumentar') { alterarQuantidade(id, tamanho, 1); }
    if (acao === 'diminuir') { alterarQuantidade(id, tamanho, -1); }
    if (acao === 'remover') { removerDoCarrinho(id, tamanho); }

    // Finalizar pedido
    const formulario = document.getElementById('form-compra');

    formulario.addEventListener('submit', function (evento) {
        evento.preventDefault(); // impede a página de recarregar

        limparCarrinho();
        mostrarMensagem('Pedido finalizado!',
            'Agradecemos a sua compra. Seu pedido chegará em breve.');
    });

    renderizarCarrinho(); // redesenha a lista com os valores novos
});

renderizarCarrinho();