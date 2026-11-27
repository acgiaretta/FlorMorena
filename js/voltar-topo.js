//elemento button na memória e configura
const botao = document.createElement('button');
botao.type = 'button';
botao.className = 'voltar-topo';
botao.setAttribute('aria-label', 'Voltar ao topo');
botao.innerHTML = '&uarr;'; //seta pra cima

//botão dentro do body
document.body.appendChild(botao);

//mostra botão só dps de rolar a página
window.addEventListener('scroll', function () {
    //toggle(classe, condição): add a classe se a condição for verdadeira, remove se for falsa
    botao.classList.toggle('visivel', window.scrollY > 300);
});

//ao clicar, rola até o topo
botao.addEventListener('click', function () {
    const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduzirMovimento ? 'auto' : 'smooth' });
});