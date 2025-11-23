export async function loadRegisterModal() {
	const html = await fetch("/src/html/components/register.html").then(r => r.text());
	document.body.insertAdjacentHTML("beforeend", html);

	const module = await import("./register-events.js");
	module.initRegisterModal();
}
