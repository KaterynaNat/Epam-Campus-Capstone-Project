import productsData from "../assets/data.json";

export default function initProductPage() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");

  if (!productId) return;

  const product = productsData.data.find(p => p.id === productId);
  if (!product) return;


  const previewsContainer = document.querySelector(".product-previews");
  const bigImg = document.querySelector(".product-image-big");
  const qtyOutput = document.querySelector(".picked-quantity");
  const addToCartBtn = document.querySelector("[data-action='add to cart']");
  const qtyPicker = document.querySelector(".quantity-picker");
  const reviewForm = document.querySelector(".product-review-add form");
  const suggestionsList = document.querySelector(".product-suggestions .responsive-list");


  bigImg.src = product.imageUrl;

  previewsContainer.innerHTML = `
  <img class="product-preview" src="/src/assets/images/product/descr1.png" alt="preview 1">
  <img class="product-preview" src="/src/assets/images/product/descr2.png" alt="preview 2">
  <img class="product-preview" src="/src/assets/images/product/descr3.png" alt="preview 3">
  <img class="product-preview" src="/src/assets/images/product/descr4.png" alt="preview 4">
`;

  previewsContainer.addEventListener("click", e => {
    if (e.target.classList.contains("product-preview")) {
      bigImg.src = e.target.src;
    }
  });

  document.querySelector(".product-info-heading").textContent = product.name;
  document.querySelector(".product-price").textContent = `$${product.price}`;
  document.querySelector(".name-in-description").textContent = product.name;


  document.querySelector("#size-select").value = product.size.toLowerCase();

  document.querySelector("#color-select").value = product.color.toLowerCase();

  document.querySelector("#category-select").value = product.category;


  const reviewsCountEl = document.querySelector(".reviews-count");
  const productNameReviewEl = document.querySelector(".product-name");

  if (reviewsCountEl) reviewsCountEl.textContent = "1";
  if (productNameReviewEl) productNameReviewEl.textContent = product.name;


  qtyPicker.addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn) return;

    let qty = Number(qtyOutput.textContent);

    if (btn.dataset.action === "inc") qty++;
    if (btn.dataset.action === "dec" && qty > 1) qty--;

    qtyOutput.textContent = qty;
  });


addToCartBtn.addEventListener("click", () => {
  const qty = Number(qtyOutput.textContent);

  const selectedSize = document.querySelector("#size-select").value;
  const selectedColor = document.querySelector("#color-select").value;


  const cartItem = {
    id: product.id,
    name: product.name,
    price: product.price,
    imageUrl: product.imageUrl,
    size: selectedSize,
    color: selectedColor,
    quantity: qty
  };

  let cart = JSON.parse(localStorage.getItem("cart")) || [];


  const existing = cart.find(
    item =>
      item.name === cartItem.name &&
      item.size === cartItem.size &&
      item.color === cartItem.color
  );

  if (existing) {
    existing.quantity += qty;
  } else {
    cart.push(cartItem);
  }

  localStorage.setItem("cart", JSON.stringify(cart));


 const indicator = document.querySelector("#product-in-cart-indicator");
if (indicator) {
    const total = cart.reduce((sum, i) => sum + i.quantity, 0);
    indicator.textContent = total;
    indicator.style.display = total === 0 ? "none" : "flex";
}
  addToCartBtn.textContent = "Added!";
  setTimeout(() => (addToCartBtn.textContent = "Add To Cart"), 1000);
});


  reviewForm.addEventListener("submit", e => {
    e.preventDefault();

    const text = reviewForm.querySelector("#review-text").value.trim();
    const name = reviewForm.querySelector("#customer-name").value.trim();
    const email = reviewForm.querySelector("#customer-email").value.trim();

    if (!text || !name || !email) {
      alert("Please fill all fields.");
      return;
    }

    const msg = document.createElement("div");
    msg.className = "success-message";
    msg.textContent = "Review submitted successfully!";
    msg.style.cssText = `
      padding: 1rem;
      background: #46b06a;
      color: #fff;
      margin-top: 1rem;
      border-radius: .4rem;
    `;

    reviewForm.appendChild(msg);
    reviewForm.reset();

    setTimeout(() => msg.remove(), 2500);
  });


  function getRandomProducts() {
    const others = productsData.data.filter(p => p.id !== productId);
    const shuffled = [...others].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 4);
  }

  const suggestions = getRandomProducts();

 suggestionsList.innerHTML = suggestions
  .map(
    p => `
      <li class="product-card" data-id="${p.id}">
        <div class="product-image-wrapper">
          ${p.salesStatus ? `<span class="sale-sticker">SALE</span>` : ""}
          <img src="${p.imageUrl}" class="product-image" alt="${p.name}">
        </div>

        <h4 class="product-name">${p.name}</h4>
        <p class="product-price">$${p.price}</p>
        <button class="button-medium add-to-cart">Add To Cart</button>
      </li>
    `
  )
  .join("");


  suggestionsList.addEventListener("click", e => {
    const card = e.target.closest(".product-card");
    if (card) {
      window.location.href = `/product.html?id=${card.dataset.id}`;
    }
  });
}
