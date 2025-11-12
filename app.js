const API_URL = "https://fakestoreapi.com/products";
const container = document.getElementById("produtos");
const statusText = document.getElementById("status");

async function carregarProdutos() {
  try {
    statusText.textContent = "Carregando produtos da IMstore...";

    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    const produtos = await response.json();
    renderizarProdutos(produtos);

  } catch (erro) {
    statusText.textContent = "Ocorreu um erro ao carregar os produtos. Tente novamente mais tarde.";
    console.error("Erro ao buscar produtos:", erro);
  }
}

function renderizarProdutos(produtos) {
  container.innerHTML = ""; // limpa o "Carregando..."
  
  produtos.forEach(produto => {
    const card = document.createElement("div");
    card.classList.add("card");

    const img = document.createElement("img");
    img.src = produto.image;
    img.alt = produto.title;

    const content = document.createElement("div");
    content.classList.add("card-content");

    const titulo = document.createElement("h3");
    titulo.textContent = produto.title;

    const preco = document.createElement("p");
    preco.classList.add("preco");
    preco.textContent = `R$ ${produto.price.toFixed(2)}`;

    const categoria = document.createElement("p");
    categoria.classList.add("categoria");
    categoria.textContent = produto.category;

    content.appendChild(titulo);
    content.appendChild(preco);
    content.appendChild(categoria);

    card.appendChild(img);
    card.appendChild(content);
    container.appendChild(card);
  });
}

// Inicia o carregamento
carregarProdutos();
