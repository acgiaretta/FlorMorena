# 🌸 Flor Morena — E-commerce

> Projeto interdisciplinar: plataforma web da loja de roupas fitness **Flor Morena**.

---

## 📌 Sobre o Projeto

A **Flor Morena** é uma loja de roupas física que ainda não possuía presença digital. Este projeto cria um site moderno, responsivo e acessível, em que as clientes podem ver as coleções, escolher peças e montar um carrinho de compras.

---

## ✅ O que o site tem hoje

- Páginas: **Início**, **Produtos**, **Detalhes do produto**, **Carrinho / Finalizar compra**, **Sobre** e **Contato**;
- **Catálogo único** em JavaScript (`js/dados.js`): catálogo, detalhes, vitrine da home e carrinho leem da mesma lista;
- **Detalhes dinâmicos:** o produto aparece pelo `?id=` da URL, com tamanho, quantidade e total;
- **Carrinho** com contador no menu, alteração de quantidades, remoção e total (guardado no `localStorage` do navegador);
- Troca de foto top/calça nos cards, botão **Voltar** nos detalhes e botão de **voltar ao topo**;
- **Rodapé** montado por JavaScript, com os dados da loja em um só lugar e o ano atualizado automaticamente;
- Layout responsivo com **Bootstrap 5** e identidade visual própria (variáveis CSS, fontes Playfair Display e DM Sans).

## ⚠️ Limitações conhecidas

- **"Finalizar pedido" é uma simulação:** não há back-end, então nenhum pedido é enviado;
- O carrinho fica salvo só no navegador de quem usa;
- Os dados da loja no rodapé (`js/rodape.js`) devem ser conferidos com a loja.

---

## 🛠️ Tecnologias

* **HTML5** — estrutura e acessibilidade;
* **CSS3** — variáveis, grid e flexbox;
* **Bootstrap 5.3** — grid, navbar e componentes;
* **JavaScript (puro)** — catálogo, carrinho e interações;
* **Google Fonts** — Playfair Display e DM Sans.

## 📁 Estrutura

```
assets/   imagens e ícones
css/      base.css (compartilhado) + um CSS por página
js/       dados, cards, catalogo, destaques, carrinho, detalhes, comprar, rodape, voltar-topo
*.html    index, produtos, detalhes-produto, comprar, sobre, contato
```

## ▶️ Como rodar

Abra a pasta no VS Code e use a extensão **Live Server** (recomendado, pois o carrinho usa `localStorage`, que funciona melhor com o site servido).

---

## 🔮 Próximos passos

- [ ] Back-end e banco de dados (fora do escopo atual);
- [ ] Enviar o pedido para o WhatsApp da loja;
- [ ] Página ou texto de trocas e devoluções, política de privacidade e termos;
- [ ] Cores reais disponíveis por produto e descrições individuais.