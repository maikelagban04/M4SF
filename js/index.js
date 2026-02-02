const productsContainer = document.getElementById("products");



async function fetchProducts() {
    try {
        productsContainer.innerHTML = `
      <div class="text-center">
        <div class="spinner-border" role="status"></div>
      </div>
    `;

        const response = await fetch(API_URL, { headers });

        if (!response.ok) {
            throw new Error("Errore nel recupero prodotti");
        }

        const products = await response.json();
        renderProducts(products);

    } catch (error) {
        console.error(error);
        productsContainer.innerHTML = `
      <div class="alert alert-danger">
        Errore nel caricamento dei prodotti
      </div>
    `;
    }
}

function renderProducts(products) {
    productsContainer.innerHTML = "";

    if (products.length === 0) {
        productsContainer.innerHTML = `
      <p class="text-center">
        Nessun prodotto disponibile
      </p>
    `;
        return;
    }

    products.forEach(product => {
        productsContainer.innerHTML += `
      <div class="col">
        <div class="card h-100">
          <img src="${product.imageUrl}" class="card-img-top" alt="${product.name}">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${product.name}</h5>
            <p class="card-text">${product.brand}</p>
            <p class="fw-bold mt-auto">${product.price}€</p>
            <a href="product.html?id=${product._id}" class="btn btn-primary w-100">
              Dettagli
            </a>
          </div>
        </div>
      </div>
    `;
    });
}

// AVVIO
fetchProducts();
