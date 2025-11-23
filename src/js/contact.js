export default function initContact() {
	console.log("Contact page loaded");

	const form = document.querySelector(".feedback-form");
	if (!form) return;

	const nameInput = form.querySelector("input[name='name']");
	const emailInput = form.querySelector("input[name='email']");
	const topicInput = form.querySelector("input[name='topic']");
	const messageInput = form.querySelector("textarea[name='message']");


	function createErrorEl(input) {
		let err = input.parentElement.querySelector(".error-msg");
		if (!err) {
			err = document.createElement("div");
			err.className = "error-msg";
			err.style.cssText = `
				color: #d93636;
				font-size: .85rem;
				margin-top: .25rem;
			`;
			input.parentElement.appendChild(err);
		}
		return err;
	}


	function validateName() {
		const val = nameInput.value.trim();
		const err = createErrorEl(nameInput);

		if (val.length < 2) {
			err.textContent = "Name must be at least 2 characters.";
			return false;
		}
		err.textContent = "";
		return true;
	}

	function validateEmail() {
		const val = emailInput.value.trim();
		const err = createErrorEl(emailInput);

		const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

		if (!regex.test(val)) {
			err.textContent = "Enter a valid email address.";
			return false;
		}

		err.textContent = "";
		return true;
	}

	function validateTopic() {
		const val = topicInput.value.trim();
		const err = createErrorEl(topicInput);

		if (val.length < 2) {
			err.textContent = "Topic must be at least 2 characters.";
			return false;
		}
		err.textContent = "";
		return true;
	}

	function validateMessage() {
		const val = messageInput.value.trim();
		const err = createErrorEl(messageInput);

		if (val.length < 5) {
			err.textContent = "Message must be at least 5 characters.";
			return false;
		}
		err.textContent = "";
		return true;
	}


	nameInput.addEventListener("input", validateName);
	emailInput.addEventListener("input", validateEmail);
	topicInput.addEventListener("input", validateTopic);
	messageInput.addEventListener("input", validateMessage);


	form.addEventListener("submit", e => {
		e.preventDefault();

		const valid =
			validateName() &
			validateEmail() &
			validateTopic() &
			validateMessage();

		if (!valid) {
			showMessage("Please correct the highlighted errors.", false);
			return;
		}


		showMessage("Your message was successfully sent!", true);
		form.reset();
	});


	function showMessage(text, success = true) {
		let box = document.querySelector(".form-status-msg");
		if (!box) {
			box = document.createElement("div");
			box.className = "form-status-msg";
			form.appendChild(box);
		}

		box.textContent = text;

		box.style.cssText = `
			margin-top: 1rem;
			padding: .75rem 1rem;
			border-radius: .4rem;
			color: white;
			font-weight: bold;
			background: ${success ? "#48b66a" : "#d93636"};
		`;

		setTimeout(() => box.remove(), 3000);
	}
}
