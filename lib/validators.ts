export function validateEmail(email: string): string | null {
  if (!email.trim()) {
    return "Le mail est obligatoire";
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return "Le format de l'email est invalide";
  }
  return null;
}

export function validatePassword(password: string): string | null {
  if (!password.trim()) {
    return "Le mot de passe est obligatoire";
  }
  if (password.length < 8) {
    return "Le mot de passe doit contenir au moins 8 caractères";
  }
  return null;
}

export function validateConfirmPassword(
  password: string,
  confirmPassword: string
): string | null {
  if (!confirmPassword.trim()) {
    return "La confirmation du mot de passe est obligatoire";
  }
  if (password !== confirmPassword) {
    return "Les mots de passe ne correspondent pas";
  }
  return null;
}

export function validateFullName(name: string): string | null {
  if (!name.trim()) {
    return "Le nom est obligatoire";
  }
  if (name.trim().length < 2) {
    return "Le nom doit contenir au moins 2 caractères";
  }
  return null;
}