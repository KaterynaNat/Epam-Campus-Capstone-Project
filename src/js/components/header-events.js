export default function initHeaderEvents() {

	function updateCartCounter() {
		const indicator = document.querySelector("#product-in-cart-indicator");
		if (!indicator) return;

		const cart = JSON.parse(localStorage.getItem("cart")) || [];

		const total = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

		indicator.textContent = total;

		indicator.style.display = total === 0 ? "none" : "flex";
	}

	updateCartCounter();

	const links = document.querySelectorAll("#header-part .nav-link");

	links.forEach(link => {
		link.addEventListener("mouseover", () => {
			link.style.color = "#B92770";
		});

		link.addEventListener("mouseout", () => {
			link.style.color = "";
		});
	});

	const currentPage = window.location.pathname;

	links.forEach(link => {
		if (link.getAttribute("href") === currentPage) {
			link.classList.add("active");
		}
	});


	const logo = document.querySelector("#header-part .logo");
	if (logo) {
		logo.addEventListener("click", () => {
			window.location.href = "/index.html";
		});
	}


	const burger = document.querySelector("#header-part #burger-btn");
	const nav = document.querySelector("#header-part .main-nav");

	if (burger && nav) {
		burger.addEventListener("click", () => {
			nav.classList.toggle("open");
		});
	}

	
}

