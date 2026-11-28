// Rodapé do site

function criarRodape() {
    const ano = new Date().getFullYear();

    const rodape = document.createElement('footer');
    rodape.innerHTML = `
        <div class="footer-container">
            <div class="footer-marca">
                <span class="footer-logo">Flor Morena</span>
                <p>Moda fitness criada para mulheres que valorizam conforto, qualidade e estilo em todos os momentos.</p>
            </div>

            <nav class="footer-coluna" aria-label="Navegação do rodapé">
                <h2 class="footer-titulo">Navegue</h2>
                <a href="index.html">Início</a>
                <a href="produtos.html">Produtos</a>
                <a href="sobre.html">Sobre</a>
                <a href="contato.html">Contato</a>
            </nav>

            <div class="footer-coluna">
                <h2 class="footer-titulo">Fale conosco</h2>
                <a href="https://wa.me/5514998982320" target="_blank" rel="noopener noreferrer">
                    <img src="assets/whatsapp.png" alt="" width="28" height="28">
                    WhatsApp
                </a>
                <a href="https://www.instagram.com/flormorena_lins" target="_blank" rel="noopener noreferrer">
                    <img src="assets/instagram.png" alt="" width="28" height="28">
                    Instagram
                </a>
            </div>
        </div>
        <p class="footer-copy">© ${ano} Flor Morena — Todos os direitos reservados.</p>`; //vai atualizando sozinho o ano

    document.body.appendChild(rodape);
}

criarRodape();