

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const botoes = document.querySelectorAll('[data-filtro]');
  const produtos = document.querySelectorAll('.produto');
  const contagem = document.getElementById('contagem-produtos');

  function filtrar(categoria) {
    let visiveis = 0;
    produtos.forEach((item) => {
      const mostrar = categoria === 'todos' || item.dataset.categoria === categoria;
      item.classList.toggle('d-none', !mostrar);
      if (mostrar) visiveis++;
    });

    botoes.forEach((botao) => {
      const ativo = botao.dataset.filtro === categoria;
      botao.setAttribute('aria-pressed', String(ativo));
      botao.classList.toggle('btn-primary', ativo);
      botao.classList.toggle('btn-outline-primary', !ativo);
    });

    contagem.textContent = visiveis === 1 ? 'Mostrando 1 produto.' : `Mostrando ${visiveis} produtos.`;
  }

  botoes.forEach((botao) => botao.addEventListener('click', () => filtrar(botao.dataset.filtro)));

  const inicial = new URLSearchParams(window.location.search).get('categoria');
  const validas = ['racao', 'brinquedos', 'higiene'];
  filtrar(validas.includes(inicial) ? inicial : 'todos');
});
