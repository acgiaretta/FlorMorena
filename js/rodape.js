// Rodapé do site

const ENDERECO = 'Rua Bauru, número 408 — Ribeiro, Lins/SP';

const HORARIO = [
    'Segunda a sexta: 08h às 19h',
    'Sábado: 09h às 14h',
];

const FORMAS_PAGAMENTO = ['Pix', 'Cartão de Crédito', 'Cartão de Débito'];

const WHATSAPP_NUMERO = '5514998982320';       
const WHATSAPP_EXIBIDO = '(14) 99898-2320';   

function criarRodape() {
    const ano = new Date().getFullYear();
    const linkMapa = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(ENDERECO);

    const linhasHorario = HORARIO.map(function (linha) {
        return `<span>${linha}</span>`;
    }).join('');

    const itensPagamento = FORMAS_PAGAMENTO.map(function (forma) {
        return `<li>${forma}</li>`;
    }).join('');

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
                <div class="footer-info">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                         stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    <div class="footer-horario">${linhasHorario}</div>
                </div>
            </div>

            <div class="footer-coluna">
                <h2 class="footer-titulo">Siga e fale conosco</h2>
                <a href="https://wa.me/${WHATSAPP_NUMERO}" target="_blank" rel="noopener noreferrer">
                    <img src="assets/whatsapp.png" alt="" width="28" height="28">
                    WhatsApp · ${WHATSAPP_EXIBIDO}
                </a>
                <a href="https://www.instagram.com/flormorena_lins" target="_blank" rel="noopener noreferrer">
                    <img src="assets/instagram.png" alt="" width="28" height="28">
                    Instagram
                </a>
            </div>

            <div class="footer-coluna">
                <h2 class="footer-titulo">Formas de pagamento</h2>
                <ul class="pagamentos">${itensPagamento}</ul>
            </div>
        </div>
        <p class="footer-copy">© ${ano} Flor Morena — Todos os direitos reservados.</p>`;

    document.body.appendChild(rodape);
}

criarRodape();