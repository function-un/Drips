
const API = "/api/products";

const form = document.getElementById("productForm");
const productsList = document.getElementById("productsList");
const message = document.getElementById("message");
const imageInput = document.getElementById("image");
const imagePreview = document.getElementById("imagePreview");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");

const colorOptions = document.getElementById("colorOptions");
const addColorBtn = document.getElementById("addColorBtn");

let currentImage = "";

// MAIN IMAGE PREVIEW
imageInput.addEventListener("change", () => {
  const file = imageInput.files[0];
  if (!file) return;

  imagePreview.innerHTML = "";

  const img = document.createElement("img");
  img.src = URL.createObjectURL(file);

  imagePreview.appendChild(img);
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

// ADD COLOUR ROW
function addColorRow(color = {}) {
  const row = document.createElement("div");
  row.className = "color-row";

  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.placeholder = "Colour name (e.g. Black)";
  nameInput.className = "color-name";
  nameInput.value = color.name || "";

  const hexInput = document.createElement("input");
  hexInput.type = "color";
  hexInput.className = "color-hex";
  hexInput.value = color.hex || "#000000";

  const fileInput = document.createElement("input");
  fileInput.type = "file";
  fileInput.accept = "image/*";
  fileInput.multiple = true;
  fileInput.className = "color-images";

  const preview = document.createElement("div");
  preview.className = "color-image-preview";

  let existingImages = Array.isArray(color.images)
    ? [...color.images]
    : [];

  function showImages() {
    preview.innerHTML = "";

    existingImages.forEach(url => {
      const img = document.createElement("img");
      img.src = url;
      preview.appendChild(img);
    });

    Array.from(fileInput.files).forEach(file => {
      const img = document.createElement("img");
      img.src = URL.createObjectURL(file);
      preview.appendChild(img);
    });
  }

  fileInput.addEventListener("change", showImages);

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.textContent = "Remove colour";
  removeBtn.className = "delete-btn";

  removeBtn.addEventListener("click", () => {
    row.remove();
  });

  row.append(
    nameInput,
    hexInput,
    fileInput,
    preview,
    removeBtn
  );

  colorOptions.appendChild(row);

  showImages();
}

// ADD ANOTHER COLOUR
addColorBtn.addEventListener("click", () => {
  addColorRow();
});

// LOAD PRODUCTS
async function loadProducts() {
  try {
    const response = await fetch(API);

    if (!response.ok) {
      throw new Error("Could not load products");
    }

    const products = await response.json();

    productsList.innerHTML = "";

    if (!products.length) {
      productsList.textContent = "No products added yet.";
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

      const availability = document.createElement("p");
      availability.textContent =
        product.available === false ? "Unavailable" : "Available";

      info.append(name, price, category, availability);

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

    document.getElementById("totalProducts").textContent = products.length;

    document.getElementById("availableProducts").textContent =
      products.filter(product => product.available !== false).length;

    document.getElementById("unavailableProducts").textContent =
      products.filter(product => product.available === false).length;

  } catch (error) {
    console.error(error);
    message.textContent = error.message;
  }
}

// ADD OR EDIT PRODUCT
form.addEventListener("submit", async event => {
  event.preventDefault();

  try {
    submitBtn.disabled = true;
    message.textContent = "Saving product...";

    const mainFile = imageInput.files[0];

    if (mainFile) {
      currentImage = await uploadImage(mainFile);
    }

    if (!currentImage) {
      throw new Error("Please select a product image.");
    }

    const colorRows = Array.from(
      colorOptions.querySelectorAll(".color-row")
    );

    if (!colorRows.length) {
      throw new Error("Please add at least one product colour.");
    }

    const colors = [];

    for (const row of colorRows) {
      const name = row.querySelector(".color-name").value.trim();
      const hex = row.querySelector(".color-hex").value;
      const files = Array.from(
        row.querySelector(".color-images").files
      );

      if (!name) {
        throw new Error("Please enter a name for every colour.");
      }

      const images = [];

      // Keep existing colour images
      const previewImages = row.querySelectorAll(
        ".color-image-preview img"
      );

      // Existing images are stored separately on the row
      // when editing; newly selected files are uploaded below.
      const existing = row.dataset.existingImages
        ? JSON.parse(row.dataset.existingImages)
        : [];

      images.push(...existing);

      // Upload new images
      for (const file of files) {
        const url = await uploadImage(file);
        images.push(url);
      }

      // Use main image if no colour-specific images exist
      if (!images.length) {
        images.push(currentImage);
      }

      colors.push({
        name,
        hex,
        images
      });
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
        .split(",")
        .map(item => item.trim())
        .filter(Boolean),

      colors
    };

    const response = await fetch(
      productId ? `${API}/${productId}` : API,
      {
        method: productId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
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

    resetForm();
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

  currentImage = product.image || "";

  imagePreview.innerHTML = "";

  if (currentImage) {
    const img = document.createElement("img");
    img.src = currentImage;
    imagePreview.appendChild(img);
  }

  colorOptions.innerHTML = "";

  (product.colors || []).forEach(color => {
    const colorData = typeof color === "object"
      ? color
      : { name: color, hex: "#000000", images: [] };

    addColorRow(colorData);

    const row = colorOptions.lastElementChild;
    row.dataset.existingImages = JSON.stringify(
      colorData.images || []
    );
  });

  if (!product.colors || !product.colors.length) {
    addColorRow();
  }

  submitBtn.textContent = "Update Product";
  cancelBtn.hidden = false;

  showSection("products");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// RESET FORM
function resetForm() {
  form.reset();

  document.getElementById("productId").value = "";
  document.getElementById("sizes").value = "S, M, L, XL, XXL";

  currentImage = "";
  imagePreview.innerHTML = "";
  colorOptions.innerHTML = "";

  addColorRow();

  submitBtn.textContent = "Save Product";
  cancelBtn.hidden = true;
}

// CANCEL EDIT
cancelBtn.addEventListener("click", resetForm);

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
addColorRow();
loadProducts();
