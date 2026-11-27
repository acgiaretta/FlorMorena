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