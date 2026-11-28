// Catálogo único de produtos.

const descricaoPadrao = 'Conjunto fitness confeccionado com tecido confortável, ideal para treinos, caminhadas e uso diário.';
const produtos = [
    // ----- Conjuntos -----
    { id: 1, categoria: 'conjunto', nome: 'Navy Geometric: Treino e Estilo', preco: 316.00,
      imagem: 'assets/conjunto-escuro.jpg', alt: 'Conjunto Navy Geometric' },
    { id: 2, categoria: 'conjunto', nome: 'Corta-Vento Branco: Leveza e Clean', preco: 429.90,
      imagem: 'assets/conjunto-branco.jpg', alt: 'Conjunto Corta-Vento Branco', destaque: true },
    { id: 3, categoria: 'conjunto', nome: 'Black Shine: Poder e Versatilidade', preco: 429.90,
      imagem: 'assets/conjunto-preto.jpg', alt: 'Conjunto Black Shine' },
    { id: 4, categoria: 'conjunto', nome: 'Azul Royal: Energia e Destaque', preco: 390.00,
      imagem: 'assets/conjunto-azul.jpg', alt: 'Conjunto Azul Royal', destaque: true },
    { id: 5, categoria: 'conjunto', nome: 'Coral Vibrante: Cor e Conforto', preco: 390.00,
      imagem: 'assets/conjunto-vermelho.jpg', alt: 'Conjunto Coral Vibrante', destaque: true },
    { id: 6, categoria: 'conjunto', nome: 'Ribana Azul Bebê: Delicadeza e Fit', preco: 230.00,
      imagem: 'assets/conjunto-azul-claro.jpg', alt: 'Conjunto Ribana Azul Bebê' },
    { id: 7, categoria: 'conjunto', nome: 'Candy Colors: Estampa Alegre e Fun', preco: 316.00,
      imagem: 'assets/conjunto-cor-pastel.jpg', alt: 'Conjunto Candy Colors' },

    // ----- Tops e calças (imagem = top, imagem2 = calça) -----
    { id: 8, categoria: 'topcalca', nome: 'Maxi Cor: Roxo e Verde', preco: 364.00,
      imagem: 'assets/top-roxo.jpg', alt: 'Top roxo do conjunto Maxi Cor',
      imagem2: 'assets/calca-roxa.jpg', alt2: 'Calça roxa do conjunto Maxi Cor' },
    { id: 9, categoria: 'topcalca', nome: 'Monocromático Ribana Black', preco: 364.00,
      imagem: 'assets/top-preto.jpg', alt: 'Top preto do conjunto Monocromático Ribana Black',
      imagem2: 'assets/calca-preta.jpg', alt2: 'Calça preta do conjunto Monocromático Ribana Black' },
    { id: 10, categoria: 'topcalca', nome: 'Urban Brown: Brilho e Bolsos', preco: 364.00,
      imagem: 'assets/top-marrom.jpg', alt: 'Top marrom do conjunto Urban Brown',
      imagem2: 'assets/calca-marrom.jpg', alt2: 'Calça marrom do conjunto Urban Brown' },
    { id: 11, categoria: 'topcalca', nome: 'Verde Floresta: Design Contraste', preco: 364.00,
      imagem: 'assets/top-verde.jpg', alt: 'Top verde do conjunto Verde Floresta',
      imagem2: 'assets/calca-verde.jpg', alt2: 'Calça verde do conjunto Verde Floresta' }
];

// Transforma 316 em "R$ 316,00"
function formatarPreco(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Procura um produto pelo id (devolve undefined se não existir)
function buscarProduto(id) {
    return produtos.find(function (produto) {
        return produto.id === id;
    });
}