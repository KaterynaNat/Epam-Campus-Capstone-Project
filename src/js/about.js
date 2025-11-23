export default function initAbout() {
	console.log("About page loaded");

	const seeAllBtn = document.querySelector("#see-all-models");
	if (!seeAllBtn) return;

	seeAllBtn.addEventListener("click", () => {
		window.location.href = "/catalog.html";
	});
}
