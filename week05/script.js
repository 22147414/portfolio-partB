// ── Helpers (provided — do not modify) ──────────────────────────────────────
//
// These four functions manage the loading indicator and error panel in index.html.
// Read them now so you know what they do — you will call them in Tasks 3–5.

function showLoading() {
  document.getElementById('loading').style.display = 'flex';
}

function hideLoading() {
  document.getElementById('loading').style.display = 'none';
}

function showError(message) {
  const errorEl  = document.getElementById('error');
  const messageEl = document.getElementById('error-message');
  errorEl.style.display  = 'block';
  messageEl.textContent  = message;
}

function hideError() {
  const errorEl  = document.getElementById('error');
  const messageEl = document.getElementById('error-message');
  errorEl.style.display  = 'none';
  messageEl.textContent  = '';
}


// ── Task 1 – fetchProducts ──────────────────────────────────────────────────────

// Get the products from the online API
async function fetchProducts() {
  // Ask the API for the products and wait for the reply 
  const response = await fetch('https://dummyjson.com/products');

  // If the server returned an error, throw an error
  if (!response.ok) {
    throw new Error('Request failed with status ' + response.status);
  }

  // Turn the response into data and return the products
  const data = await response.json();
  return data.products;
}


// ── Task 2 – displayProducts ────────────────────────────────────────────────────

// Build a card on the page for each product
function displayProducts(products) {
  const container = document.getElementById('product-list');
  container.innerHTML = '';

  // Loop through each product
  products.forEach(function (product) {
    // Create the card, title and category for this product
    const card = document.createElement('div');
    card.className = 'product-card';

    const title = document.createElement('h2');
    title.textContent = product.title;

    const category = document.createElement('p');
    category.className = 'category';
    category.textContent = product.category;

    // Put the title and category in the card, then add the card to the page
    card.appendChild(title);
    card.appendChild(category);
    container.appendChild(card);
  });
}


// ── Tasks 3–5 – loadProducts ────────────────────────────────────────────────────

// Main function: loading, fetching, showing and handling errors
async function loadProducts() {
  showLoading();
  try {
    // Try to get the products and show them
    hideError();
    const products = await fetchProducts();
    displayProducts(products);
  } catch (error) {
    // If something went wrong, log it and show an error message
    console.error(error);
    showError('Unable to load products. Please check your connection and try again.');
  } finally {
    // Always hide the loading message at the end
    hideLoading();
  }
}


// ── Initialisation ───────────────────────────────────────────────────────────

// Start loading the products when the page opens
loadProducts();