export async function loadFooter() {
	const footerContainer = document.querySelector("#footer-part");
	if (!footerContainer) return;

	const response = await fetch("/src/html/components/footer.html");
	const html = await response.text();

	footerContainer.innerHTML = html;
}
