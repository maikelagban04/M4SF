
// Selettori
const form = document.getElementById("product-form");
const nameInput = document.getElementById("name");
const descriptionInput = document.getElementById("description");
const brandInput = document.getElementById("brand");
const imageUrlInput = document.getElementById("imageUrl");
const priceInput = document.getElementById("price");
const productList = document.getElementById("product-list");

let editId = null; // se null → nuovo prodotto, altrimenti modifica

//  Carica prodotti all’avvio
async function loadProducts() {
  try {
    productList.innerHTML = "<li class='list-group-item'>Caricamento...</li>";

    const response = await fetch(API_URL, { headers });
    if (!response.ok) throw new Error("Errore nel caricamento prodotti");

    const products = await response.json();

    renderProducts(products);
  } catch (error) {
    console.error(error);
    productList.innerHTML = "<li class='list-group-item text-danger'>Errore nel caricamento</li>";
  }
}

//  Render prodotti nella tabella
function renderProducts(products) {
  productList.innerHTML = "";

  if (products.length === 0) {
    productList.innerHTML = "<li class='list-group-item'>Nessun prodotto presente</li>";
    return;
  }

  products.forEach(p => {
    productList.innerHTML += `
      <tr>
        <td>${p.name}</td>
        <td>${p.brand}</td>
        <td>${p.price}€</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="editProduct('${p._id}')">Modifica</button>
          <button class="btn btn-danger btn-sm" onclick="deleteProduct('${p._id}')">Elimina</button>
        </td>
      </tr>
    `;
  });
}

//  Gestione form submit
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const product = {
    name: nameInput.value,
    description: descriptionInput.value,
    brand: brandInput.value,
    imageUrl: imageUrlInput.value,
    price: Number(priceInput.value)
  };

  try {
    const method = editId ? "PUT" : "POST";
    const url = editId ? API_URL + editId : API_URL;

    const response = await fetch(url, {
      method,
      headers,
      body: JSON.stringify(product)
    });

    if (!response.ok) throw new Error("Errore nella creazione/modifica");

    // reset form
    editId = null;
    form.reset();

    // ricarica prodotti
    await loadProducts();

  } catch (error) {
    console.error(error);
    alert("Errore durante il salvataggio del prodotto");
  }
});

//  Modifica prodotto
async function editProduct(id) {
  try {
    const response = await fetch(API_URL + id, { headers });
    if (!response.ok) throw new Error("Errore nel recupero prodotto");

    const p = await response.json();

    editId = id;
    nameInput.value = p.name;
    descriptionInput.value = p.description;
    brandInput.value = p.brand;
    imageUrlInput.value = p.imageUrl;
    priceInput.value = p.price;

  } catch (error) {
    console.error(error);
    alert("Errore durante il caricamento del prodotto per modifica");
  }
}

//  Elimina prodotto
async function deleteProduct(id) {
  if (!confirm("Sei sicuro di voler eliminare questo prodotto?")) return;

  try {
    const response = await fetch(API_URL + id, {
      method: "DELETE",
      headers
    });

    if (!response.ok) throw new Error("Errore nell'eliminazione");

    await loadProducts();
  } catch (error) {
    console.error(error);
    alert("Errore durante l'eliminazione del prodotto");
  }
}

//  Avvio
loadProducts();
