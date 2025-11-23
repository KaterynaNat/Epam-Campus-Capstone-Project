export default function initCartPage() {
  console.log("Cart page loaded");

  const cartTableBody = document.querySelector(".cart-table tbody");
  const cartMessage = document.querySelector(".cart-message");
  const subTotalEl = document.querySelector("#sub-total .summary-value");
  const discountEl = document.querySelector("#discount .summary-value");
  const shippingEl = document.querySelector("#shipping .summary-value");
  const totalEl = document.querySelector("#total .summary-value");
  const clearBtn = document.querySelector("#clear-cart");
  const checkoutBtn = document.querySelector("#checkout-btn");

  if (!cartTableBody) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

 function updateHeaderCounter() {
  const indicator = document.querySelector("#product-in-cart-indicator");
  if (!indicator) return;

  const total = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  indicator.textContent = total;
  indicator.style.display = total === 0 ? "none" : "flex";
}

  function renderCart() {
    if (cart.length === 0) {
      cartMessage.textContent =
        "Your cart is empty. Use the catalog to add new items.";
      cartTableBody.innerHTML = "";
      updateSummary();
      updateHeaderCounter();
      return;
    }

    cartMessage.textContent = "";

    cartTableBody.innerHTML = cart
      .map(
        item => `
        <tr data-key="${item.name}-${item.size}-${item.color}">
          <td><img src="${item.imageUrl}" class="cart-thumb"></td>
          <td>${item.name} (${item.size}, ${item.color})</td>
          <td>$${item.price}</td>

          <td>
            <button class="qty-btn" data-action="dec">-</button>
            <span class="qty">${item.quantity}</span>
            <button class="qty-btn" data-action="inc">+</button>
          </td>

          <td>$${item.price * item.quantity}</td>
<td>
  <button class="delete-item" title="Remove item">
    <img src="./src/assets/images/icons/delete.svg" alt="delete icon" class="delete-icon">
  </button>
</td>
        </tr>
      `
      )
      .join("");

    updateSummary();
    updateHeaderCounter();
  }

  function updateSummary() {
    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    let discount = subtotal > 3000 ? subtotal * 0.1 : 0;
    let shipping = subtotal > 0 ? 35 : 0;
    let total = subtotal - discount + shipping;

    subTotalEl.textContent = `$${subtotal.toFixed(2)}`;
    discountEl.textContent = `$${discount.toFixed(2)}`;
    shippingEl.textContent = `$${shipping.toFixed(2)}`;
    totalEl.textContent = `$${total.toFixed(2)}`;
  }


  cartTableBody.addEventListener("click", e => {
    const btn = e.target.closest(".qty-btn");
    if (!btn) return;

    const key = e.target.closest("tr").dataset.key;
    const item = cart.find(
      i => `${i.name}-${i.size}-${i.color}` === key
    );

    if (!item) return;

    if (btn.dataset.action === "inc") item.quantity++;
    if (btn.dataset.action === "dec" && item.quantity > 1) item.quantity--;

    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  });

 cartTableBody.addEventListener("click", e => {
    const delBtn = e.target.closest(".delete-item");
    if (!delBtn) return;

    const key = delBtn.closest("tr").dataset.key;

    cart = cart.filter(i => `${i.name}-${i.size}-${i.color}` !== key);

    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
});


  clearBtn.addEventListener("click", () => {
    cart = [];
    localStorage.setItem("cart", "[]");
    renderCart();
  });


  checkoutBtn.addEventListener("click", () => {
    cart = [];
    localStorage.setItem("cart", "[]");

    cartMessage.textContent = "Thank you for your purchase.";

    cartTableBody.innerHTML = "";
    updateSummary();
    updateHeaderCounter();
  });


  renderCart();
}

