// Página de detalhes: mostra o produto escolhido.
// O id vem na URL, por exemplo: detalhes-produto.html?id=4

const parametros = new URLSearchParams(window.location.search);
const produto = buscarProduto(Number(parametros.get('id')));

function montarDetalhe() {
    document.title = produto.nome + ' | Flor Morena';

    const imagem = document.getElementById('produto-imagem');
    imagem.src = produto.imagem;
    imagem.alt = produto.alt;

    document.getElementById('produto-nome').textContent = produto.nome;
    document.getElementById('produto-preco').textContent = formatarPreco(produto.preco);
    document.getElementById('produto-descricao').textContent = produto.descricao || descricaoPadrao;

    atualizarTotal();
}

function mostrarNaoEncontrado() {
    document.getElementById('detalhe-produto').innerHTML = `
        <div class="col-12 text-center py-5">
            <h1>Produto não encontrado</h1>
            <p>Esse produto não existe ou o link está incorreto.</p>
            <a href="produtos.html" class="btn btn-flor">Ver todos os produtos</a>
        </div>`;
}

if (produto) {
    montarDetalhe();
    document.getElementById('quantidade').addEventListener('input', atualizarTotal);
} else {
    mostrarNaoEncontrado();
}

// Lê a quantidade digitada; se estiver vazia, zero ou negativa, considera 1
function lerQuantidade() {
    const quantidade = parseInt(document.getElementById('quantidade').value, 10);
    return quantidade >= 1 ? quantidade : 1;
}

// Preço do produto x quantidade escolhida
function atualizarTotal() {
    document.getElementById('produto-total').textContent = formatarPreco(produto.preco * lerQuantidade());
}