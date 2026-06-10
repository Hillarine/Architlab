import SettingsPageContent from "@/components/settings/SettingsPageContent";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "Paramètres - Architlab",
};

export default function SettingsPage() {
  return <SettingsPageContent />;
}