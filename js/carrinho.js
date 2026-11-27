// Carrinho de compras
// Cada item: { id, tamanho, quantidade }

const CHAVE_CARRINHO = 'carrinhoFlorMorena';
const QUANTIDADE_MAXIMA = 99;

// Lê o carrinho salvo. Se não existir (ou estiver corrompido), devolve uma lista vazia
function lerCarrinho() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_CARRINHO)) || [];
    } catch (erro) {
        return [];
    }
}

function salvarCarrinho(carrinho) {
    try {
        localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
    } catch (erro) {
        console.error('Não foi possível salvar o carrinho:', erro);
    }

    atualizarContador();
}

function adicionarAoCarrinho(id, tamanho, quantidade) {
    const carrinho = lerCarrinho();

    // Já existe esse produto nesse tamanho?
    const existente = carrinho.find(function (item) {
        return item.id === id && item.tamanho === tamanho;
    });

    if (existente) {
        existente.quantidade = Math.min(QUANTIDADE_MAXIMA, existente.quantidade + quantidade);
    } else {
        carrinho.push({ id: id, tamanho: tamanho, quantidade: Math.min(QUANTIDADE_MAXIMA, quantidade) });
    }

    salvarCarrinho(carrinho);
}

// variacao = +1 ou -1. A quantidade fica sempre entre 1 e 99
function alterarQuantidade(id, tamanho, variacao) {
    const carrinho = lerCarrinho();

    const item = carrinho.find(function (i) {
        return i.id === id && i.tamanho === tamanho;
    });

    if (item) {
        item.quantidade = Math.min(QUANTIDADE_MAXIMA, Math.max(1, item.quantidade + variacao));
        salvarCarrinho(carrinho);
    }
}

function removerDoCarrinho(id, tamanho) {
    const novoCarrinho = lerCarrinho().filter(function (item) {
        return !(item.id === id && item.tamanho === tamanho);
    });
    salvarCarrinho(novoCarrinho);
}

function limparCarrinho() {
    salvarCarrinho([]);
}

// Soma das quantidades de todos os itens
function totalItens() {
    return lerCarrinho().reduce(function (soma, item) {
        return soma + item.quantidade;
    }, 0);
}

// ----- Ícone do carrinho no menu -----

// Atualiza o número que aparece sobre o ícone
function atualizarContador() {
    const contador = document.getElementById('carrinho-contador');
    const link = document.querySelector('.carrinho-link');
    if (!contador || !link) { return; }

    const total = totalItens();
    contador.textContent = total > 99 ? '99+' : total;
    contador.hidden = total === 0;
    link.setAttribute('aria-label', 'Carrinho: ' + total + (total === 1 ? ' item' : ' itens'));
}

// Cria o link com o ícone e coloca no menu, ao lado do botão do menu hambúrguer
function criarLinkCarrinho() {
    const containerMenu = document.querySelector('.navbar .container-fluid');
    const botaoMenu = document.querySelector('.navbar-toggler');
    if (!containerMenu || !botaoMenu) { return; }

    const link = document.createElement('a');
    link.href = 'comprar.html';
    link.className = 'carrinho-link';
    if (window.location.pathname.endsWith('comprar.html')) {
        link.classList.add('active');
    }

    link.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
        <span id="carrinho-contador" class="carrinho-contador" hidden>0</span>`;

    containerMenu.insertBefore(link, botaoMenu);
    atualizarContador();
}

criarLinkCarrinho();