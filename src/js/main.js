import { loadHeader } from "./components/header.js";
import { loadFooter } from "./components/footer.js";
import { loadLoginModal } from "./components/login.js";
import { loadRegisterModal } from "./components/register.js";
import { loadHomepageProducts, updateCartCounter } from "./homepage-products.js";


await loadHeader();
await loadFooter();
await loadLoginModal();
await loadRegisterModal();

if (document.body.dataset.page === "home") {
	loadHomepageProducts();
	updateCartCounter();
}

const viewAllBtn = document.getElementById("view-all-items");
	if (viewAllBtn) {
		viewAllBtn.addEventListener("click", () => {
			window.location.href = "/catalog.html";
		});
	}

	const discountBtn = document.querySelector(".discount-right-card .button-large");
	if (discountBtn) {
		discountBtn.addEventListener("click", () => {
			window.location.href = "/contact.html";
		});
	}

	const offerBtn = document.querySelector(".offer-month-right-card .button-large");
	if (offerBtn) {
		offerBtn.addEventListener("click", () => {
			window.location.href = "/contact.html";
		});
	}

const page = document.body.dataset.page;

switch (page) {
	case "home":
		import("./homepage-products.js").then(m => {
			m.default?.();
			updateCartCounter();
		});
		break;

	case "catalog":
		import("./catalog.js").then(module => module.default());
		updateCartCounter();
		break;

	case "product":
		import("./product.js").then(m => m.default?.());
		updateCartCounter();
		break;

	case "about":
		import("./about.js").then(m => m.default?.());
		updateCartCounter();
		break;

	case "contact":
		import("./contact.js").then(m => m.default?.());
		updateCartCounter();
		break;

	case "cart":
		import("./cart.js").then(m => m.default?.());
		updateCartCounter();
		break;

	case "login":
		import("./components/login.js").then(m => m.default?.());
		updateCartCounter();
		break;
}

