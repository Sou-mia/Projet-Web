document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signinForm");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const rememberMeCheckbox = document.getElementById("rememberMe");
  const togglePasswordBtn = document.getElementById("togglePassword");
  const forgotPasswordLink = document.getElementById("forgotPasswordLink");

  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const formFeedback = document.getElementById("formFeedback");

  // Pré-remplir l'e-mail si l'utilisateur avait coché "Se souvenir de moi"
  const savedEmail = localStorage.getItem("rememberedEmail");
  if (savedEmail) {
    emailInput.value = savedEmail;
    rememberMeCheckbox.checked = true;
  }

  // Afficher / masquer le mot de passe
  togglePasswordBtn.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    togglePasswordBtn.textContent = isPassword ? "Masquer" : "Afficher";
  });

  // Action "Mot de passe oublié"
  forgotPasswordLink.addEventListener("click", (e) => {
    e.preventDefault();
    const emailValue = emailInput.value.trim();

    formFeedback.className = "form-feedback info";
    if (!emailValue) {
      formFeedback.textContent =
        "Entrez d'abord votre adresse e-mail ci-dessus pour recevoir un lien de réinitialisation.";
      emailInput.focus();
      return;
    }

    formFeedback.textContent = `Si un compte existe pour ${emailValue}, un lien de réinitialisation a été envoyé.`;
  });

  // Validation et soumission du formulaire
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    emailError.textContent = "";
    passwordError.textContent = "";
    formFeedback.textContent = "";
    formFeedback.className = "form-feedback";

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    let isValid = true;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      emailError.textContent = "Veuillez saisir votre adresse e-mail.";
      isValid = false;
    } else if (!emailRegex.test(email)) {
      emailError.textContent = "Veuillez saisir une adresse e-mail valide.";
      isValid = false;
    }

    if (!password) {
      passwordError.textContent = "Veuillez saisir votre mot de passe.";
      isValid = false;
    } else if (password.length < 6) {
      passwordError.textContent =
        "Le mot de passe doit contenir au moins 6 caractères.";
      isValid = false;
    }

    if (!isValid) return;

    if (rememberMeCheckbox.checked) {
      localStorage.setItem("rememberedEmail", email);
    } else {
      localStorage.removeItem("rememberedEmail");
    }

    // Exemple de connexion réussie (à connecter à ton backend / API si besoin)
    localStorage.setItem(
      "currentUser",
      JSON.stringify({ email, loggedInAt: new Date().toISOString() })
    );

    formFeedback.className = "form-feedback success";
    formFeedback.textContent = "Connexion réussie ! Redirection en cours...";

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);
  });
});