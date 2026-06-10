import { Metadata } from "next";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Inscription - Architlab",
  description: "Créez votre compte Architlab",
};

export default function RegisterPage() {
  return <RegisterForm />;
}