// Rodapé do site

const ENDERECO = 'Rua Bauru, número 408 — Ribeiro, Lins/SP';

function criarRodape() {
    const ano = new Date().getFullYear();

    // Link que abre o Google Maps já pesquisando o endereço
    const linkMapa = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(ENDERECO);

    const rodape = document.createElement('footer');
    rodape.innerHTML = `
        <div class="footer-container">
            <div class="footer-coluna">
                <h2 class="footer-titulo">Visite a loja</h2>
                <a href="${linkMapa}" target="_blank" rel="noopener noreferrer" title="Ver no Google Maps">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                         stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    <span>${ENDERECO}</span>
                </a>
            </div>

            <div class="footer-coluna">
                <h2 class="footer-titulo">Siga e fale conosco</h2>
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
        <p class="footer-copy">© ${ano} Flor Morena — Todos os direitos reservados.</p>`; //atualiza o ano sozinho

    document.body.appendChild(rodape);
}

criarRodape();