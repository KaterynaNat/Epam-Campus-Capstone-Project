export async function loadLoginModal() {
	const container = document.body;

	const response = await fetch("/src/html/components/login.html");
	const html = await response.text();

	container.insertAdjacentHTML("beforeend", html);

	const module = await import("../components/login-events");
	module.default();
}

