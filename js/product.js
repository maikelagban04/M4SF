
const productDetail = document.getElementById("product-detail");



// Funzione principale
async function fetchProduct() {
  try {
    // 1️⃣ Spinner mentre carica
    productDetail.innerHTML = `
      <div class="text-center w-100">
        <div class="spinner-border" role="status"></div>
      </div>
    `;

    // 2️⃣ Leggere l'id dalla query string
    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");

    if (!productId) throw new Error("ID prodotto mancante");

    // 3️⃣ Chiamata API
    const response = await fetch(API_URL + productId, { headers });

    // 4️⃣ Controllo della risposta
    if (!response.ok) {
      throw new Error("Errore nel recupero del prodotto");
    }

    // 5️⃣ Estrarre dati
    const product = await response.json();

    // 6️⃣ Renderizzare nella pagina
    renderProduct(product);

  } catch (error) {
    console.error(error);
    productDetail.innerHTML = `
      <div class="alert alert-danger">
        Errore nel caricamento del prodotto
      </div>
    `;
  }
}

// Funzione di rendering
function renderProduct(product) {
  productDetail.innerHTML = `
    <div class="col-md-6">
      <img src="${product.imageUrl}" class="img-fluid rounded" alt="${product.name}">
    </div>
    <div class="col-md-6">
      <h2>${product.name}</h2>
      <p class="text-muted">Brand: ${product.brand}</p>
      <p>${product.description}</p>
      <h3>${product.price}€</h3>
      <a href="index.html" class="btn btn-secondary mt-3">
        Torna ai prodotti
      </a>
    </div>
  `;
}

// Avvio
fetchProduct();
