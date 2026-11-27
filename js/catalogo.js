// Troca a foto (top <-> calça) nos cards de tops e calças.
// Clicar na foto ou na seta alterna entre as duas imagens.

const listaTops = document.querySelector('.lista-tops');

listaTops.addEventListener('click', function (evento) {
    const areaFoto = evento.target.closest('.produto-img');
    if (!areaFoto) { return; }

    const card = areaFoto.closest('.produto');
    const mostrandoCalca = card.classList.toggle('mostrar-back');

    const seta = areaFoto.querySelector('.seta-foto');
    seta.setAttribute('aria-label', mostrandoCalca ? 'Ver foto do top' : 'Ver foto da calça');
});