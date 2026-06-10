import { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Connexion - Architlab",
  description: "Connectez-vous à votre compte Architlab",
};

export default function LoginPage() {
  return <LoginForm />;
}