async function loadProducts() {
  const productGrid = document.getElementById("productGrid");

  try {
    const response = await fetch("/api/products");

    if (!response.ok) {
      throw new Error("Could not load products");
    }

    const data = await response.json();

    // Only show available products
    window.products = data.filter(product => product.available !== false);

    // Start the existing storefront script after products load
    const script = document.createElement("script");
    script.src = "index.js";
    document.body.appendChild(script);

  } catch (error) {
    console.error("Products loading error:", error);
    productGrid.innerHTML = "<p>Products could not load. Please try again.</p>";
  }
}

loadProducts();