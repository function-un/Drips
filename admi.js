
const API = "/api/products";

const form = document.getElementById("productForm");
const productsList = document.getElementById("productsList");
const message = document.getElementById("message");
const imageInput = document.getElementById("image");
const imagePreview = document.getElementById("imagePreview");

let currentImage = "";

// IMAGE PREVIEW
imageInput.addEventListener("change", () => {
  const file = imageInput.files[0];

  if (!file) return;

  imagePreview.src = URL.createObjectURL(file);
  imagePreview.hidden = false;
});

// UPLOAD IMAGE TO CLOUDINARY
async function uploadImage(file) {
  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch("/api/upload", {
    method: "POST",
    body: formData
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Image upload failed");
  }

  return data.url;
}

// LOAD PRODUCTS
async function loadProducts() {
  try {
    const response = await fetch(API);
    const products = await response.json();

    productsList.innerHTML = "";

    if (!products.length) {
      productsList.textContent = "No products added yet.";
      return;
    }

    products.forEach(product => {
      const card = document.createElement("div");
      card.className = "product-card";

      const img = document.createElement("img");
      img.src = product.image || "";
      img.alt = product.name;

      const info = document.createElement("div");
      info.className = "product-info";

      const name = document.createElement("h3");
      name.textContent = product.name;

      const price = document.createElement("p");
      price.textContent = `₦${Number(product.price).toLocaleString()}`;

      const category = document.createElement("p");
      category.textContent = product.category;

      info.append(name, price, category);

      const actions = document.createElement("div");
      actions.className = "product-actions";

      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => editProduct(product));

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.className = "delete-btn";
      deleteBtn.addEventListener("click", () => deleteProduct(product.id));

      actions.append(editBtn, deleteBtn);
      card.append(img, info, actions);
      productsList.appendChild(card);
    });

  } catch (error) {
    console.error(error);
    message.textContent = "Could not load products.";
  }
}

// ADD OR EDIT PRODUCT
form.addEventListener("submit", async event => {
  event.preventDefault();

  const submitBtn = document.getElementById("submitBtn");

  try {
    submitBtn.disabled = true;
    message.textContent = "Saving product...";

    const file = imageInput.files[0];

    if (file) {
      currentImage = await uploadImage(file);
    }

    if (!currentImage) {
      throw new Error("Please select a product image.");
    }

    const productId = document.getElementById("productId").value;

    const product = {
      name: document.getElementById("name").value.trim(),
      category: document.getElementById("category").value,
      price: Number(document.getElementById("price").value),
      description: document.getElementById("description").value,
      image: currentImage,
      tag: document.getElementById("tag").value,
      sizes: document.getElementById("sizes").value
        .split(",").map(item => item.trim()).filter(Boolean),
      colors: document.getElementById("colors").value
        .split(",").map(item => item.trim()).filter(Boolean)
    };

    const response = await fetch(
      productId ? `${API}/${productId}` : API,
      {
        method: productId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product)
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Could not save product");
    }

    message.textContent = productId
      ? "Product updated successfully!"
      : "Product added successfully!";

    form.reset();
    document.getElementById("productId").value = "";
    document.getElementById("sizes").value = "S, M, L, XL, XXL";

    currentImage = "";
    imagePreview.hidden = true;
    imagePreview.removeAttribute("src");

    document.getElementById("formTitle").textContent = "Add New Product";
    submitBtn.textContent = "Add Product";
    document.getElementById("cancelBtn").hidden = true;

    await loadProducts();

  } catch (error) {
    message.textContent = error.message;
    console.error(error);
  } finally {
    submitBtn.disabled = false;
  }
});

// EDIT PRODUCT
function editProduct(product) {
  document.getElementById("productId").value = product.id;
  document.getElementById("name").value = product.name;
  document.getElementById("category").value = product.category;
  document.getElementById("price").value = product.price;
  document.getElementById("description").value = product.description || "";
  document.getElementById("tag").value = product.tag || "";

  document.getElementById("sizes").value =
    (product.sizes || []).join(", ");

  document.getElementById("colors").value =
    (product.colors || []).join(", ");

  currentImage = product.image || "";

  if (currentImage) {
    imagePreview.src = currentImage;
    imagePreview.hidden = false;
  }

  document.getElementById("formTitle").textContent = "Edit Product";
  document.getElementById("submitBtn").textContent = "Update Product";
  document.getElementById("cancelBtn").hidden = false;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// CANCEL EDIT
document.getElementById("cancelBtn").addEventListener("click", () => {
  form.reset();

  document.getElementById("productId").value = "";
  document.getElementById("sizes").value = "S, M, L, XL, XXL";

  currentImage = "";
  imagePreview.hidden = true;
  imagePreview.removeAttribute("src");

  document.getElementById("formTitle").textContent = "Add New Product";
  document.getElementById("submitBtn").textContent = "Add Product";
  document.getElementById("cancelBtn").hidden = true;
});

// DELETE PRODUCT
async function deleteProduct(id) {
  if (!confirm("Are you sure you want to delete this product?")) return;

  try {
    const response = await fetch(`${API}/${id}`, {
      method: "DELETE"
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Delete failed");
    }

    message.textContent = "Product deleted successfully!";
    await loadProducts();

  } catch (error) {
    message.textContent = error.message;
  }
}

// INITIAL LOAD
loadProducts();