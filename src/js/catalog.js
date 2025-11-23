import productsData from "../assets/data.json" assert { type: "json" };

export default function initCatalog() {
	const products = productsData.data;
	const container = document.querySelector(".responsive-list");
	const sizeFilter = document.querySelector("#size-filter");
	const colorFilter = document.querySelector("#color-filter");
	const categoryFilter = document.querySelector("#category-filter");
	const salesFilter = document.querySelector("#sale-status-filter");
	const sortSelector = document.querySelector("#sort-selector");
	const searchInput = document.querySelector("#search-models");
	const resetBtn = document.querySelector(".filters-form button[type='reset']");
	let currentPage = 1;
	const itemsPerPage = 12;
	let filteredProducts = [...products];
	const paginationList = document.querySelector(".pages-indexes-list");
	const prevBtn = document.querySelector(".prev-page-btn");
	const nextBtn = document.querySelector(".next-page-btn");
	const paginationStart = document.querySelector("#pagination-start");
	const paginationEnd = document.querySelector("#pagination-end");
	const totalCount = document.querySelector("#displayed-products-total-count");
	if (!container) return;

	function ratingToStars(r) {
		const v = Math.min(Math.max(Math.round(r), 0), 5);
		return "★".repeat(v) + "☆".repeat(5 - v);
	}

	function renderTopBestSets() {
		const listEl = document.querySelector(".best-sets-list");
		if (!listEl) return;
		const items = Array.from(listEl.querySelectorAll(".best-set"));
		if (items.length === 0) return;

		let source = products.filter(p => p.category === "luggage sets");
		if (source.length < items.length) {
			source = [...source, ...products.filter(p => p.category !== "luggage sets")];
		}

		const shuffled = [...source];
		for (let i = shuffled.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
		}

		items.forEach((item, index) => {
			const product = shuffled[index];
			if (!product) return;
			const textEl = item.querySelector(".best-set-text");
			const priceEl = item.querySelector(".best-set-price");
			const ratingEl = item.querySelector(".star-rating");
			if (textEl) textEl.textContent = product.name;
			if (priceEl) priceEl.textContent = `$${product.price}`;
			if (ratingEl) {
				ratingEl.textContent = ratingToStars(product.rating);
				ratingEl.setAttribute("aria-label", `Rating: ${product.rating} out of 5 stars`);
			}
		});
	}

	function showNotFoundPopup() {
		const popup = document.createElement("div");
		popup.className = "not-found-popup";
		popup.textContent = "Product not found";
		document.body.appendChild(popup);
		setTimeout(() => popup.classList.add("show"), 10);
		setTimeout(() => {
			popup.classList.remove("show");
			setTimeout(() => popup.remove(), 300);
		}, 2000);
	}

	function render(list) {
	container.innerHTML = list
		.map(
			(p) => `
				<li class="product-card" data-id="${p.id}">
					<div class="product-image-wrapper">
						${p.salesStatus ? `<span class="sale-sticker">SALE</span>` : ""}
						<img src="${p.imageUrl}" alt="${p.name}" class="product-image">
					</div>

					<h4 class="product-name">${p.name}</h4>
					<p class="product-price">$${p.price}</p>
					<button class="button-medium add-to-cart">Add To Cart</button>
				</li>`
		)
		.join("");
}

	function paginate(list, page, perPage) {
		const start = (page - 1) * perPage;
		return list.slice(start, start + perPage);
	}

	function updatePagination() {
		const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

		prevBtn.style.visibility = currentPage === 1 ? "hidden" : "visible";
		prevBtn.style.pointerEvents = currentPage === 1 ? "none" : "auto";

		nextBtn.style.visibility = currentPage === totalPages ? "hidden" : "visible";
		nextBtn.style.pointerEvents = currentPage === totalPages ? "none" : "auto";

		paginationList.innerHTML = "";
		for (let i = 1; i <= totalPages; i++) {
			const li = document.createElement("li");
			li.className = "page-index" + (i === currentPage ? " page-selected-index" : "");
			li.textContent = i;
			li.addEventListener("click", () => {
				currentPage = i;
				updatePagination();
			});
			paginationList.appendChild(li);
		}

		const pageItems = paginate(filteredProducts, currentPage, itemsPerPage);
		render(pageItems);

		if (pageItems.length > 0) {
			paginationStart.textContent = (currentPage - 1) * itemsPerPage + 1;
			paginationEnd.textContent = (currentPage - 1) * itemsPerPage + pageItems.length;
		} else {
			paginationStart.textContent = 0;
			paginationEnd.textContent = 0;
		}

		totalCount.textContent = filteredProducts.length;
	}

	function applyFilters() {
		let list = [...products];

		if (categoryFilter.value !== "all") list = list.filter(p => p.category === categoryFilter.value);
		if (colorFilter.value !== "all") list = list.filter(p => p.color === colorFilter.value);
		if (sizeFilter.value !== "all") list = list.filter(p => p.size.includes(sizeFilter.value));
		if (salesFilter.checked) list = list.filter(p => p.salesStatus === true);

		const search = searchInput.value.trim().toLowerCase();
		if (search !== "") list = list.filter(p => p.name.toLowerCase().includes(search));

		switch (sortSelector.value) {
			case "price-asc": list.sort((a, b) => a.price - b.price); break;
			case "price-dec": list.sort((a, b) => b.price - a.price); break;
			case "popularity-asc": list.sort((a, b) => a.popularity - b.popularity); break;
			case "popularity-dec": list.sort((a, b) => b.popularity - a.popularity); break;
			case "rating-asc": list.sort((a, b) => a.rating - b.rating); break;
			case "rating-dec": list.sort((a, b) => b.rating - a.rating); break;
		}

		filteredProducts = list;

		if (list.length === 0) showNotFoundPopup();

		currentPage = 1;
		updatePagination();
	}

	[sizeFilter, colorFilter, categoryFilter, salesFilter, sortSelector].forEach(el =>
		el.addEventListener("change", applyFilters)
	);

	document.querySelector("#search-btn").addEventListener("click", applyFilters);

	searchInput.addEventListener("keydown", (e) => {
		if (e.key === "Enter") {
			e.preventDefault();
			applyFilters();
		}
	});

	prevBtn.addEventListener("click", () => {
		if (currentPage > 1) {
			currentPage--;
			updatePagination();
		}
	});

	nextBtn.addEventListener("click", () => {
		const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
		if (currentPage < totalPages) {
			currentPage++;
			updatePagination();
		}
	});

	resetBtn.addEventListener("click", () => {
		setTimeout(() => applyFilters(), 50);
	});

	container.addEventListener("click", (e) => {
		const card = e.target.closest(".product-card");
		if (!card) return;
		const id = card.dataset.id;
		window.location.href = `/product.html?id=${id}`;
	});

	    const wrapper = document.createElement("div");
    wrapper.className = "sort-wrapper";
    sortSelector.parentNode.insertBefore(wrapper, sortSelector);
    wrapper.appendChild(sortSelector);

    const menu = document.createElement("div");
    menu.className = "sort-options";

    [...sortSelector.options].forEach(opt => {
        const item = document.createElement("div");
        item.className = "sort-option";
        item.textContent = opt.textContent;
        item.dataset.value = opt.value;

        item.addEventListener("click", () => {
            sortSelector.value = opt.value;
            sortSelector.dispatchEvent(new Event("change"));
            [...menu.children].forEach(c => c.classList.remove("active"));
            item.classList.add("active");
        });

        menu.appendChild(item);
    });

    wrapper.appendChild(menu);

	renderTopBestSets();
	applyFilters();
}
