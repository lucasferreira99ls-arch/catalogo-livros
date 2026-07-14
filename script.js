const grid = document.getElementById('grid');
const busca = document.getElementById('busca');
const filtroGenero = document.getElementById('filtroGenero');
const filtroNota = document.getElementById('filtroNota');
const contador = document.getElementById('contador');

const generos = [...new Set(livros.map(l => l.genero))].sort();
generos.forEach(g => {
  const opt = document.createElement('option');
  opt.value = g;
  opt.textContent = g;
  filtroGenero.appendChild(opt);
});

function estrelas(nota) {
  return '⭐'.repeat(nota) + '☆'.repeat(5 - nota);
}

function renderizar() {
  const termo = busca.value.toLowerCase();
  const genero = filtroGenero.value;
  const notaMinima = Number(filtroNota.value);

  const filtrados = livros.filter(l => {
    const bateBusca = l.titulo.toLowerCase().includes(termo) || l.autor.toLowerCase().includes(termo);
    const bateGenero = !genero || l.genero === genero;
    const bateNota = l.nota >= notaMinima;
    return bateBusca && bateGenero && bateNota;
  });

  contador.textContent = `${filtrados.length} livro(s) encontrado(s)`;

  grid.innerHTML = filtrados.map(l => `
    <div class="livro-card">
      <div class="capa">${l.capa}</div>
      <h3>${l.titulo}</h3>
      <p class="autor">${l.autor} · ${l.ano}</p>
      <span class="genero-tag">${l.genero}</span>
      <p class="nota">${estrelas(l.nota)}</p>
    </div>
  `).join('') || '<p class="vazio">Nenhum livro encontrado.</p>';
}

busca.addEventListener('input', renderizar);
filtroGenero.addEventListener('change', renderizar);
filtroNota.addEventListener('change', renderizar);

renderizar();
