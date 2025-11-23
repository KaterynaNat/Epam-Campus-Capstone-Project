
export async function loadHomepageProducts() {
	try {
		const response = await fetch("/src/assets/data.json");
		const json = await response.json();
		const products = json.data;


		const selectedList = document.querySelector(".selected-products .responsive-list");
		const newList = document.querySelector(".new-products .responsive-list");

		if (!selectedList || !newList) return;


		const selectedProducts = products.filter(p =>
			p.blocks.includes("Selected Products")
		);

		const newProducts = products.filter(p =>
			p.blocks.includes("New Products Arrival")
		);


		renderProducts(selectedProducts, selectedList, "selected");
		renderProducts(newProducts, newList, "new");

	} catch (error) {
		console.error("❌ Cannot load products:", error);
	}
}


function renderProducts(products, container, type) {
	container.innerHTML = "";


	const limitedProducts = products.slice(0, 4);

	limitedProducts.forEach(product => {
		const li = document.createElement("li");
		li.classList.add("product-card");
		li.dataset.productId = product.id;


		const buttonText = type === "new" ? "View Product" : "Add to Cart";
		const buttonClass = type === "new" ? "view-product-btn button-medium" : "add-to-cart-btn button-medium";

		li.innerHTML = `
			<div class="product-image-wrapper">
				${product.salesStatus ? `<span class="sale-sticker">SALE</span>` : ""}
				<img class="product-image" src="${product.imageUrl}" alt="${product.name}">
			</div>

			<h4>${product.name}</h4>
			<p class="price">$${product.price}</p>

			<button class="${buttonClass}" type="button">${buttonText}</button>
		`;


		li.addEventListener("click", (e) => {
			if (!e.target.classList.contains("add-to-cart-btn")) {
				window.location.href = `/product.html?id=${product.id}`;
			}
		});


		if (type === "selected") {
			li.querySelector(".add-to-cart-btn").addEventListener("click", (e) => {
				e.stopPropagation();
				addToCart(product);
			});
		}

		container.appendChild(li);
	});
}


function addToCart(product) {
	let cart = JSON.parse(localStorage.getItem("cart")) || [];


	const cartItem = {
		id: product.id,
		name: product.name,
		price: product.price,
		imageUrl: product.imageUrl,
		size: product.size?.toLowerCase() || "default",
		color: product.color?.toLowerCase() || "default",
		quantity: 1
	};


	const existing = cart.find(
		item =>
			item.id === cartItem.id &&
			item.size === cartItem.size &&
			item.color === cartItem.color
	);

	if (existing) {
		existing.quantity += 1;
	} else {
		cart.push(cartItem);
	}

	localStorage.setItem("cart", JSON.stringify(cart));
	updateCartCounter();
}


export function updateCartCounter() {
	const indicator = document.querySelector("#product-in-cart-indicator");
	if (!indicator) return;

	const cart = JSON.parse(localStorage.getItem("cart")) || [];

	const total = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

	indicator.textContent = total;
	indicator.style.display = total === 0 ? "none" : "flex";
}
