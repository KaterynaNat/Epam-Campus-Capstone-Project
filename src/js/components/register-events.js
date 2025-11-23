export function initRegisterModal() {
	const modal = document.querySelector("#register-modal");
	if (!modal) return;

	const closeBtn = modal.querySelector(".close-button");
	const pass1 = modal.querySelector("#reg-password");
	const pass2 = modal.querySelector("#reg-password-repeat");
	const toggle = modal.querySelector(".toggle-visibility");
	const switchToLogin = modal.querySelector("#open-login-from-register");
	const form = modal.querySelector("form");

	window.openRegisterModal = () => {
		modal.classList.remove("visually-hidden");
		document.body.style.overflow = "hidden";
	};


	function closeModal() {
		modal.classList.add("visually-hidden");
		document.body.style.overflow = "";
	}

	closeBtn?.addEventListener("click", closeModal);

	modal.addEventListener("click", (e) => {
		if (e.target === modal) closeModal();
	});

	document.addEventListener("keydown", (e) => {
		if (e.key === "Escape") closeModal();
	});

	toggle?.addEventListener("click", () => {
		const isHidden = pass1.type === "password";
		pass1.type = pass2.type = isHidden ? "text" : "password";
		toggle.textContent = isHidden ? "🔓" : "🔒";
	});

	pass2?.addEventListener("input", () => {
		pass2.setCustomValidity(
			pass1.value !== pass2.value ? "Passwords do not match" : ""
		);
	});

	switchToLogin?.addEventListener("click", () => {
		closeModal();
		window.openLoginModal?.();
	});


	form?.addEventListener("submit", (e) => {
		e.preventDefault();

		if (!form.checkValidity()) {
			form.reportValidity();
			return;
		}

		closeModal();
	});
}

