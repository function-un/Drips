


const sizes = ["S", "M", "L", "XL", "XXL"];

const productGrid = document.getElementById("productGrid");
const filters = document.getElementById("filters");
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartSubtotal = document.getElementById("cartSubtotal");
const sizeModal = document.getElementById("sizeModal");
const sizeOptions = document.getElementById("sizeOptions");
const toast = document.getElementById("toast");

let cart = loadCart();
let selectedProduct = null;
let selectedSize = null;
let toastTimer;

function formatNaira(amount) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
  }).format(amount);
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("dripz-cart"));

    if (!Array.isArray(saved)) return [];

    return saved.filter(item => {
      return products.some(product => product.id === item.id) &&
        sizes.includes(item.size) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        item.quantity <= 99;
    });
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem("dripz-cart", JSON.stringify(cart));
  } catch {
    showToast("Your cart could not be saved on this device.");
  }
}

function renderProducts(category = "All") {
  const visibleProducts = category === "All"
    ? products
    : products.filter(product => product.category === category);

  productGrid.innerHTML = visibleProducts.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >

        ${product.tag
          ? `<span class="product-tag">${product.tag}</span>`
          : ""}

        <button
  class="quick-add"
  data-details="${product.id}"
  aria-label="View ${product.name} details"
>
  VIEW DETAILS +
</button>
      </div>

      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-price">${formatNaira(product.price)}</p>
      </div>
    </article>
  `).join("");
}

// Product filtering
filters.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  filters.querySelectorAll(".filter").forEach(filter => {
    filter.classList.toggle("active", filter === button);
  });

  renderProducts(button.dataset.category);
});

// Header category links
document.querySelectorAll("[data-category-link]").forEach(link => {
  link.addEventListener("click", () => {
    const category = link.dataset.categoryLink;

    filters.querySelectorAll(".filter").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.category === category
      );
    });

    renderProducts(category);
    document.getElementById("nav").classList.remove("open");
  });
});

// Product selection and size modal
productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-details]");
  if (!button) return;

  openProductDetails(Number(button.dataset.details));
});

function openSizeModal(product) {
  selectedProduct = product;
  selectedSize = null;

  document.getElementById("selectedProductName").textContent =
    `${product.name} — ${formatNaira(product.price)}`;

  document.getElementById("sizeTitle").innerHTML =
    'SELECT SIZE<span>.</span>';

  document.getElementById("sizeError").classList.remove("show");

  sizeOptions.innerHTML = sizes.map(size => `
    <button
      class="size-option"
      type="button"
      data-size="${size}"
      aria-pressed="false"
    >${size}</button>
  `).join("");

  sizeModal.classList.add("open");
  document.body.classList.add("no-scroll");
}

sizeOptions.addEventListener("click", event => {
  const button = event.target.closest("[data-size]");
  if (!button) return;

  selectedSize = button.dataset.size;

  sizeOptions.querySelectorAll("[data-size]").forEach(option => {
    const active = option === button;
    option.classList.toggle("selected", active);
    option.setAttribute("aria-pressed", String(active));
  });

  document.getElementById("sizeError").classList.remove("show");
});

function closeSizeModal() {
  sizeModal.classList.remove("open");

  if (!cartPanel.classList.contains("open")) {
    document.body.classList.remove("no-scroll");
  }
}

document.getElementById("closeSizeModal").addEventListener(
  "click",
  closeSizeModal
);

sizeModal.addEventListener("click", event => {
  if (event.target === sizeModal) closeSizeModal();
});

document.getElementById("confirmAdd").addEventListener("click", () => {
  if (!selectedProduct || !selectedSize) {
    document.getElementById("sizeError").classList.add("show");
    return;
  }

  const existingItem = cart.find(item =>
    item.id === selectedProduct.id && item.size === selectedSize
  );

  if (existingItem) {
    if (existingItem.quantity >= 99) {
      showToast("Maximum quantity reached.");
      return;
    }

    existingItem.quantity++;
  } else {
    cart.push({
      id: selectedProduct.id,
      size: selectedSize,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  closeSizeModal();

  showToast(`${selectedProduct.name} added to your bag.`);
});

// Cart panel
function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

function renderCart() {
  const totalQuantity = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  const subtotal = cart.reduce((total, item) => {
    const product = products.find(product => product.id === item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);

  cartCount.textContent = totalQuantity;
  cartSubtotal.textContent = formatNaira(subtotal);

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <p>Your bag is looking empty.</p>
        <p>Find your next favourite fit.</p>
      </div>
    `;
    return;
  }

  cartItems.innerHTML = cart.map(item => {
    const product = products.find(product => product.id === item.id);

    if (!product) return "";

    return `
      <article class="cart-item">
        <img src="${product.image}" alt="${product.name}">

        <div>
          <h3>${product.name}</h3>
          <p>Size: ${item.size}</p>
          <p class="cart-item-price">
            ${formatNaira(product.price * item.quantity)}
          </p>

          <div class="quantity-control">
            <button
              type="button"
              data-action="decrease"
              data-id="${item.id}"
              data-size="${item.size}"
              aria-label="Decrease quantity"
            >−</button>

            <span>${item.quantity}</span>

            <button
              type="button"
              data-action="increase"
              data-id="${item.id}"
              data-size="${item.size}"
              aria-label="Increase quantity"
            >+</button>
          </div>
        </div>

        <button
          type="button"
          class="remove-item"
          data-action="remove"
          data-id="${item.id}"
          data-size="${item.size}"
          aria-label="Remove ${product.name}"
        >✕</button>
      </article>
    `;
  }).join("");
}

cartItems.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const id = Number(button.dataset.id);
  const size = button.dataset.size;
  const action = button.dataset.action;

  const item = cart.find(item =>
    item.id === id && item.size === size
  );

  if (!item) return;

  if (action === "increase") {
    if (item.quantity >= 99) {
      showToast("Maximum quantity reached.");
      return;
    }

    item.quantity++;
  }

  if (action === "decrease") {
    item.quantity--;

    if (item.quantity <= 0) {
      cart = cart.filter(entry =>
        !(entry.id === id && entry.size === size)
      );
    }
  }

  if (action === "remove") {
    cart = cart.filter(entry =>
      !(entry.id === id && entry.size === size)
    );
  }

  saveCart();
  renderCart();
});

// DRIPZ CHECKOUT
const checkoutModal = document.getElementById("checkoutModal");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutTotal = document.getElementById("checkoutTotal");
const checkoutMessage = document.getElementById("checkoutMessage");
const placeOrderButton = document.getElementById("placeOrderButton");

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Add an item to your bag first.");
    return;
  }

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => String(p.id) === String(item.id));
    return sum + (Number(product?.price || 0) * item.quantity);
  }, 0);

  checkoutTotal.textContent = `₦${total.toLocaleString()}`;
  checkoutMessage.textContent = "";
  checkoutModal.style.display = "flex";
});

document.getElementById("closeCheckout").addEventListener("click", () => {
  checkoutModal.style.display = "none";
});

checkoutForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const paymentMethod = document.querySelector(
    'input[name="paymentMethod"]:checked'
  ).value;

  const orderData = {
    name: document.getElementById("customerName").value.trim(),
    email: document.getElementById("customerEmail").value.trim(),
    phone: document.getElementById("customerPhone").value.trim(),
    address: document.getElementById("deliveryAddress").value.trim(),
    items: cart.map(item => ({
      id: item.id,
      size: item.size,
      color: item.color || "",
      quantity: item.quantity
    }))
  };

  placeOrderButton.disabled = true;
  placeOrderButton.textContent = "PROCESSING...";
  checkoutMessage.textContent = "";

  try {
    const endpoint = paymentMethod === "paystack"
      ? "/api/paystack/initialize"
      : "/api/orders/pay-on-delivery";

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData)
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Order failed. Please try again.");
    }

    if (paymentMethod === "paystack") {
      window.location.href = data.authorization_url;
      return;
    }

    cart = [];
    saveCart();
    renderCart();

    checkoutModal.style.display = "none";
    checkoutForm.reset();
    showToast(`Order #${data.orderId} placed successfully!`);

  } catch (error) {
    checkoutMessage.textContent = error.message;
  } finally {
    placeOrderButton.disabled = false;
    placeOrderButton.textContent = "PLACE ORDER ↗";
  }
});

// Mobile navigation
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});

// Close the mobile menu when a normal navigation link is clicked
document.querySelectorAll("#nav a:not([data-category-link])").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("nav").classList.remove("open");
  });
});

// Toast messages
function showToast(message) {
  clearTimeout(toastTimer);

  toast.textContent = message;
  toast.classList.add("show");

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

// Escape key closes active panels
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;

  closeSizeModal();
  closeCart();
  document.getElementById("nav").classList.remove("open");
});

// Initial page setup
document.getElementById("year").textContent = new Date().getFullYear();

renderProducts();
renderCart();




/* DRIPZ hero clothing slider */

(() => {
  const slider = document.getElementById("heroSlider");
  if (!slider) return;

  const slides = [...slider.querySelectorAll(".hero-slide")];
  const dots = [...slider.querySelectorAll(".slider-dot")];
  const number = document.getElementById("slideNumber");

  const previous = document.getElementById("prevSlide");
  const next = document.getElementById("nextSlide");

  let currentSlide = 0;
  let autoPlay;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === currentSlide);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentSlide);
      dot.setAttribute(
        "aria-current",
        i === currentSlide ? "true" : "false"
      );
    });

    number.textContent =
      `${String(currentSlide + 1).padStart(2, "0")} / ` +
      `${String(slides.length).padStart(2, "0")}`;
  }

  function stopAutoPlay() {
    clearInterval(autoPlay);
  }

  function startAutoPlay() {
    stopAutoPlay();

    if (reducedMotion.matches) return;

    autoPlay = setInterval(() => {
      showSlide(currentSlide + 1);
    }, 4500);
  }

  previous.addEventListener("click", () => {
    showSlide(currentSlide - 1);
    startAutoPlay();
  });

  next.addEventListener("click", () => {
    showSlide(currentSlide + 1);
    startAutoPlay();
  });

  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.slide));
      startAutoPlay();
    });
  });

  // Let customers jump from a slide directly to its category.
  // Open the exact product shown on the active hero slide.
slider.addEventListener("click", event => {
  const button = event.target.closest("[data-slide-product]");

  if (!button) return;

  event.preventDefault();

  const productId = button.dataset.slideProduct;

  if (typeof window.openProductDetails === "function") {
    stopAutoPlay();
    window.openProductDetails(productId);
  } else {
    console.error("Product details modal is not available.");
  }
});

  // Pause automatic rotation while the customer interacts.
  slider.addEventListener("mouseenter", stopAutoPlay);
  slider.addEventListener("mouseleave", startAutoPlay);

  slider.addEventListener("focusin", stopAutoPlay);
  slider.addEventListener("focusout", event => {
    if (!slider.contains(event.relatedTarget)) {
      startAutoPlay();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopAutoPlay();
    } else {
      startAutoPlay();
    }
  });

  reducedMotion.addEventListener("change", startAutoPlay);

  showSlide(0);
  startAutoPlay();
})();


const productModal = document.getElementById("productModal");

if (productModal) {
  let selectedProduct = null;
  let selectedColor = null;
  let selectedSize = null;
  let currentImageIndex = 0;

  const mainImage = document.getElementById("mainProductImage");
  const thumbnails = document.getElementById("productThumbnails");
  const colorsContainer = document.getElementById("productColors");
  const sizesContainer = document.getElementById("productSizes");

  function showProductImage(index) {
    if (!selectedColor) return;

    const images = selectedColor.images;

    currentImageIndex =
      (index + images.length) % images.length;

    mainImage.src = images[currentImageIndex];

    document.getElementById("imageCounter").textContent =
      `${currentImageIndex + 1} / ${images.length}`;

    thumbnails.innerHTML = images.map((src, i) => `
      <img
        src="${src}"
        class="product-thumbnail ${i === currentImageIndex ? "active" : ""}"
        data-index="${i}"
        alt="Product view ${i + 1}"
      >
    `).join("");
  }

  function renderColors() {
    colorsContainer.innerHTML = selectedProduct.colors.map(
      (color, index) => `
        <button
          type="button"
          class="color-option ${index === 0 ? "active" : ""}"
          style="background:${color.hex}"
          title="${color.name}"
          aria-label="${color.name}"
          data-color-index="${index}"
        ></button>
      `
    ).join("");

    selectedColor = selectedProduct.colors[0];

    document.getElementById("selectedColorLabel").textContent =
      `Colour: ${selectedColor.name}`;

    showProductImage(0);
  }

  function renderSizes() {
    sizesContainer.innerHTML = selectedProduct.sizes.map(
      size => `
        <button
          type="button"
          class="size-option"
          data-size="${size}"
        >${size}</button>
      `
    ).join("");
  }

  // Call this when a customer clicks a product card.
  window.openProductDetails = function(productId) {
    selectedProduct = products.find(
      product => String(product.id) === String(productId)
    );

    if (!selectedProduct) {
      alert("Product not found.");
      return;
    }

    if (!selectedProduct.colors?.length ||
        !selectedProduct.sizes?.length) {
      alert("Add colours, images and sizes to this product first.");
      return;
    }

    selectedSize = null;

    document.getElementById("detailProductName").textContent =
      selectedProduct.name;

    document.getElementById("detailProductPrice").textContent =
      `₦${Number(selectedProduct.price).toLocaleString("en-NG")}`;

    renderColors();
    renderSizes();

    productModal.classList.add("active");
  };

  colorsContainer.addEventListener("click", event => {
    const button = event.target.closest("[data-color-index]");
    if (!button) return;

    selectedColor =
      selectedProduct.colors[Number(button.dataset.colorIndex)];

    colorsContainer.querySelectorAll(".color-option")
      .forEach(option => option.classList.remove("active"));

    button.classList.add("active");

    document.getElementById("selectedColorLabel").textContent =
      `Colour: ${selectedColor.name}`;

    showProductImage(0);
  });

  sizesContainer.addEventListener("click", event => {
    const button = event.target.closest("[data-size]");
    if (!button) return;

    selectedSize = button.dataset.size;

    sizesContainer.querySelectorAll(".size-option")
      .forEach(option => option.classList.remove("active"));

    button.classList.add("active");
  });

  thumbnails.addEventListener("click", event => {
    const thumbnail = event.target.closest("[data-index]");
    if (thumbnail) {
      showProductImage(Number(thumbnail.dataset.index));
    }
  });

  document.getElementById("prevProductImage").onclick = () => {
    showProductImage(currentImageIndex - 1);
  };

  document.getElementById("nextProductImage").onclick = () => {
    showProductImage(currentImageIndex + 1);
  };

  document.getElementById("closeProductModal").onclick = () => {
    productModal.classList.remove("active");
  };

  productModal.addEventListener("click", event => {
    if (event.target === productModal) {
      productModal.classList.remove("active");
    }
  });

  document.getElementById("addDetailToCart").onclick = () => {
  if (!selectedSize) {
    alert("Please select a size.");
    return;
  }

  const existingItem = cart.find(item =>
    item.id === selectedProduct.id &&
    item.size === selectedSize &&
    item.color === selectedColor.name
  );

  if (existingItem) {
    if (existingItem.quantity >= 99) {
      showToast("Maximum quantity reached.");
      return;
    }

    existingItem.quantity++;
  } else {
    cart.push({
      id: selectedProduct.id,
      size: selectedSize,
      color: selectedColor.name,
      quantity: 1
    });
  }

  saveCart();
  renderCart();

  productModal.classList.remove("active");

  showToast(`${selectedProduct.name} added to your bag.`);
};
}