// Dados simulados
const produtos = [
  {
    id: 1,
    nome: "Assento Soft Close Oval",
    marca: "Marca A",
    largura: 370,
    comprimento: 440,
    formato: "Oval"
  },
  {
    id: 2,
    nome: "Assento Tradicional Redondo",
    marca: "Marca B",
    largura: 350,
    comprimento: 400,
    formato: "Redondo"
  },
  {
    id: 3,
    nome: "Assento Premium Oval",
    marca: "Marca C",
    largura: 380,
    comprimento: 450,
    formato: "Oval"
  }
];

const grid = document.getElementById("gridProdutos");
const buscaInput = document.getElementById("busca");
const formatoFiltro = document.getElementById("formatoFiltro");

// Função que renderiza os cards
function renderizarProdutos(lista) {
  grid.innerHTML = "";

  lista.forEach(produto => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${produto.nome}</h3>
      <p><strong>Marca:</strong> ${produto.marca}</p>
      <p>${produto.largura}mm x ${produto.comprimento}mm</p>
      <span class="tag">${produto.formato}</span>
    `;

    grid.appendChild(card);
  });
}

// Função de filtro
function aplicarFiltros() {
  const textoBusca = buscaInput.value.toLowerCase();
  const formatoSelecionado = formatoFiltro.value;

  const filtrados = produtos.filter(produto => {
    const matchBusca = produto.nome.toLowerCase().includes(textoBusca);
    const matchFormato = formatoSelecionado === "" || produto.formato === formatoSelecionado;

    return matchBusca && matchFormato;
  });

  renderizarProdutos(filtrados);
}

// Eventos
buscaInput.addEventListener("input", aplicarFiltros);
formatoFiltro.addEventListener("change", aplicarFiltros);

// Render inicial
renderizarProdutos(produtos);
