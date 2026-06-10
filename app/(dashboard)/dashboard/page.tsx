import { Metadata } from "next";
import DashboardContent from "@/components/dashboard/DashboardContent";

export const metadata: Metadata = {
  title: "Dashboard - Architlab",
  description: "Votre tableau de bord Architlab",
};

export default function DashboardPage() {
  return <DashboardContent />;
}