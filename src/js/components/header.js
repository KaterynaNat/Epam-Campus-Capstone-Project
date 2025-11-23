import { updateCartCounter } from "../homepage-products.js";

export async function loadHeader() {
	const headerContainer = document.querySelector("#header-part");
	if (!headerContainer) return;

	const response = await fetch("/src/html/components/header.html");
	const html = await response.text();

	headerContainer.innerHTML = html;

	const module = await import("./header-events.js");
	module.default();

	updateCartCounter();
}


