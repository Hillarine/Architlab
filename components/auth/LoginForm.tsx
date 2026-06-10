"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import InputField from "@/components/ui/InputField";
import Button from "@/components/ui/Button";
import Checkbox from "@/components/ui/Checkbox";
import AlertBanner from "@/components/ui/AlertBanner";
import PasswordStrengthBar from "./PasswordStrengthBar";
import { validateEmail, validatePassword } from "@/lib/validators";
import styles from "./LoginForm.module.css";
import { text } from "stream/consumers";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [authError, setAuthError] = useState<{
    title: string;
    message: string;
  } | null>(null);

  const validateForm = (): boolean => {
    let isValid = true;

    const emailErr = validateEmail(email);
    if (emailErr) { setEmailError(emailErr); isValid = false; }
    else setEmailError("");

    const passErr = validatePassword(password);
    if (passErr) { setPasswordError(passErr); isValid = false; }
    else setPasswordError("");

    return isValid;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (!validateForm()) return;

    setLoading(true);

    try {
      console.log("Login:", { email, password, rememberMe });
      await new Promise((resolve) => setTimeout(resolve, 1500));
      // TODO: Appel API
    } catch {
      setAuthError({
        title: "Authentication failed",
        message: "Please check your email and password and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    console.log("Google login clicked");
  };

  return (
    <div className={styles.wrapper}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>Bon retour !</h1>
        <p className={styles.subtitle}>
          Connecter vous pour acceder à votre compte
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.fields}>
          {/* Error Banner */}
          {authError && (
            <AlertBanner
              title={authError.title}
              message={authError.message}
              onClose={() => setAuthError(null)}
            />
          )}

          {/* Email */}
          <InputField
            label="Email"
            type="email"
            placeholder="Entrez votre email"
            value={email}
            onChange={(val) => { setEmail(val); if (emailError) setEmailError(""); }}
            error={emailError}
          />

          {/* Password */}
          <div className={styles.passwordGroup}>
            <InputField
              label="Mot de passe"
              placeholder="Entrez le mot de passe"
              value={password}
              onChange={(val) => { setPassword(val); if (passwordError) setPasswordError(""); }}
              error={passwordError}
              showPasswordToggle
            />
            <PasswordStrengthBar password={password} />
          </div>

          {/* Remember & Forgot */}
          <div className={styles.rememberRow}>
            <Checkbox
              checked={rememberMe}
              onChange={setRememberMe}
              label={
                <span className={styles.rememberLabel}>Se souvenir de moi</span>
              }
            />
            <Link href="/forgot-password" className={styles.forgotLink}>
              Mot de passe oublié ?
            </Link>
          </div>
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          <Button type="submit" loading={loading}>
            Se connecter
          </Button>

          <div className={styles.wrapperSocialLogin}>
                <div className={styles.wrapperDivider}>
                  <div className={styles.line} />
                  <p className={styles.text}>Ou</p>
                  <div className={styles.line} />
                </div>

            <Button variant="outline" onClick={handleGoogleLogin}>
                <div className={styles.googleContent}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                    fill="#4285F4"
                    />
                    <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                    />
                    <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                    />
                    <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                    />
                </svg>
                <span className={styles.googleText}>Se connecter avec Google</span>
                </div>
            </Button>
          </div>

          <p className={styles.switchText}>
            <span className={styles.switchMuted}>
              Vous n&apos;avez pas de compte?{" "}
            </span>
            <Link href="/register" className={styles.switchLink}>
              Inscrivez-vous
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}