document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signupForm");
  const nameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const confirmPasswordInput = document.getElementById("confirmPassword");
  const acceptTermsCheckbox = document.getElementById("acceptTerms");

  const togglePasswordBtn = document.getElementById("togglePassword");
  const toggleConfirmPasswordBtn = document.getElementById("toggleConfirmPassword");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const confirmPasswordError = document.getElementById("confirmPasswordError");
  const termsError = document.getElementById("termsError");
  const formFeedback = document.getElementById("formFeedback");

  // Afficher / masquer mot de passe
  togglePasswordBtn.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    togglePasswordBtn.textContent = isPassword ? "Masquer" : "Afficher";
  });

  // Afficher / masquer confirmation du mot de passe
  toggleConfirmPasswordBtn.addEventListener("click", () => {
    const isPassword = confirmPasswordInput.type === "password";
    confirmPasswordInput.type = isPassword ? "text" : "password";
    toggleConfirmPasswordBtn.textContent = isPassword ? "Masquer" : "Afficher";
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    nameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    confirmPasswordError.textContent = "";
    termsError.textContent = "";
    formFeedback.textContent = "";
    formFeedback.className = "form-feedback";

    const fullName = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    let isValid = true;

    if (!fullName) {
      nameError.textContent = "Veuillez saisir votre nom complet.";
      isValid = false;
    } else if (fullName.length < 2) {
      nameError.textContent = "Le nom doit contenir au moins 2 caractères.";
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      emailError.textContent = "Veuillez saisir votre adresse e-mail.";
      isValid = false;
    } else if (!emailRegex.test(email)) {
      emailError.textContent = "Veuillez saisir une adresse e-mail valide.";
      isValid = false;
    }

    if (!password) {
      passwordError.textContent = "Veuillez saisir un mot de passe.";
      isValid = false;
    } else if (password.length < 6) {
      passwordError.textContent =
        "Le mot de passe doit contenir au moins 6 caractères.";
      isValid = false;
    }

    if (!confirmPassword) {
      confirmPasswordError.textContent = "Veuillez confirmer votre mot de passe.";
      isValid = false;
    } else if (password !== confirmPassword) {
      confirmPasswordError.textContent =
        "Les mots de passe ne correspondent pas.";
      isValid = false;
    }

    if (!acceptTermsCheckbox.checked) {
      termsError.textContent =
        "Veuillez accepter les conditions pour créer votre compte.";
      isValid = false;
    }

    if (!isValid) return;

    // Enregistrement local de démonstration (à relier à votre base de données / backend si besoin)
    const users = JSON.parse(localStorage.getItem("registeredUsers") || "[]");
    const alreadyExists = users.some(
      (user) => user.email.toLowerCase() === email.toLowerCase()
    );

    if (alreadyExists) {
      emailError.textContent = "Un compte existe déjà avec cette adresse e-mail.";
      return;
    }

    const newUser = {
      fullName,
      email,
      password,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    localStorage.setItem("registeredUsers", JSON.stringify(users));
    localStorage.setItem(
      "currentUser",
      JSON.stringify({ fullName, email, loggedInAt: new Date().toISOString() })
    );

    formFeedback.className = "form-feedback success";
    formFeedback.textContent =
      "Compte créé avec succès ! Redirection en cours...";

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1200);
  });
});