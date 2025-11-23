export default function initLoginEvents() {
	const modal = document.querySelector("#login-modal");
	if (!modal) return;

	const openBtn = document.querySelector('#header-part .login-btn'); 
	const closeBtn = modal.querySelector(".close-button");
	const form = modal.querySelector(".login-form");
	const toggleBtn = modal.querySelector(".toggle-visibility");
	const passwordInput = modal.querySelector("#login-password");
	const openRegister = modal.querySelector("#open-register-from-login");

	function openLoginModal() {
		modal.classList.remove("visually-hidden");
		document.body.style.overflow = "hidden";
	}
	window.openLoginModal = openLoginModal;

	openBtn.addEventListener("click", (e) => {
		e.preventDefault();
		openLoginModal();
	});

	openRegister.addEventListener("click", (e) => {
	e.preventDefault();
	closeModal();
	window.openRegisterModal?.();
});


	function closeModal() {
		modal.classList.add("visually-hidden");
		document.body.style.overflow = "";
	}

	closeBtn.addEventListener("click", closeModal);

	modal.addEventListener("click", (e) => {
		if (!form.contains(e.target)) closeModal();
	});

	document.addEventListener("keydown", (e) => {
		if (e.key === "Escape") closeModal();
	});

	toggleBtn.addEventListener("click", () => {
		const isPassword = passwordInput.type === "password";
		passwordInput.type = isPassword ? "text" : "password";

		toggleBtn.classList.toggle("visible");
	});


	form.addEventListener("submit", (e) => {
		const email = form.querySelector("#login-email");

		if (!email.checkValidity() || !passwordInput.value.trim()) {
			e.preventDefault();
			email.reportValidity();
			passwordInput.reportValidity();
			return;
		}

		closeModal();
	});
}



