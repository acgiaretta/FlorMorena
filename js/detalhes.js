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

    montarMiniaturas(imagem);
    atualizarTotal();
}

// Se o produto tem uma segunda foto (a calça), cria miniaturas pra alternar entre as duas
function montarMiniaturas(imagemPrincipal) {
    if (!produto.imagem2) { return; }

    const area = document.getElementById('produto-miniaturas');
    const fotos = [
        { src: produto.imagem, alt: produto.alt },
        { src: produto.imagem2, alt: produto.alt2 }
    ];

    fotos.forEach(function (foto) {
        const botao = document.createElement('button');
        botao.type = 'button';
        botao.className = 'miniatura';
        botao.innerHTML = `<img src="${foto.src}" alt="${foto.alt}">`;

        botao.addEventListener('click', function () {
            imagemPrincipal.src = foto.src;
            imagemPrincipal.alt = foto.alt;
        });

        area.appendChild(botao);
    });
}

function mostrarNaoEncontrado() {
    document.getElementById('detalhe-produto').innerHTML = `
        <div class="col-12 text-center py-5">
            <h1>Produto não encontrado</h1>
            <p>Esse produto não existe ou o link está incorreto.</p>
            <a href="produtos.html" class="btn btn-flor">Ver todos os produtos</a>
        </div>`;
}

// Botão "Voltar": volta para a página anterior se ela for do nosso site.
// Se a pessoa abriu o link direto, o próprio link (href) leva para o catálogo.
function voltarParaPaginaAnterior(evento) {
    const veioDoMesmoSite = document.referrer !== '' &&
        new URL(document.referrer).host === window.location.host;

    if (veioDoMesmoSite) {
        evento.preventDefault(); // cancela a navegação normal do link
        history.back();          // volta no histórico do navegador
    }
}

if (produto) {
    montarDetalhe();
    document.getElementById('quantidade').addEventListener('input', atualizarTotal);
    configurarBotoes();
    document.getElementById('btn-voltar').addEventListener('click', voltarParaPaginaAnterior);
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

// Guarda no carrinho o produto, com o tamanho e a quantidade escolhidos
function adicionarEscolhaAoCarrinho() {
    const tamanho = document.getElementById('tamanho').value;
    adicionarAoCarrinho(produto.id, tamanho, lerQuantidade());
}

// Mostra o aviso por 4 segundos
let temporizadorAviso;

function mostrarAviso() {
    const aviso = document.getElementById('aviso-carrinho');
    aviso.hidden = false;

    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(function () {
        aviso.hidden = true;
    }, 4000);
}

function configurarBotoes() {
    document.getElementById('btn-adicionar').addEventListener('click', function () {
        adicionarEscolhaAoCarrinho();
        mostrarAviso();
    });

    document.getElementById('btn-comprar-agora').addEventListener('click', function () {
        adicionarEscolhaAoCarrinho();
        window.location.href = 'comprar.html';
    });
}