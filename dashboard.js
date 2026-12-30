
const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page-section");
const pageTitle = document.getElementById("pageTitle");

function showSection(sectionName) {
  pages.forEach(page => {
    page.classList.toggle("active", page.id === sectionName);
  });

  navLinks.forEach(link => {
    link.classList.toggle("active", link.dataset.section === sectionName);
  });

  const titles = {
    overview: "Overview",
    products: "Products",
    orders: "Orders",
    inventory: "Inventory"
  };

  pageTitle.textContent = titles[sectionName] || "Overview";
}

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    showSection(link.dataset.section);
  });
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    showSection(button.dataset.go);
  });
});

async function loadDashboardStats() {
  try {
    const response = await fetch("/api/products");
    if (!response.ok) throw new Error("Could not load products");

    const products = await response.json();

    document.getElementById("totalProducts").textContent = products.length;

    document.getElementById("availableProducts").textContent =
      products.filter(product => product.available !== false).length;

    document.getElementById("unavailableProducts").textContent =
      products.filter(product => product.available === false).length;

  } catch (error) {
    console.error("Dashboard error:", error);
  }
}

loadDashboardStats();