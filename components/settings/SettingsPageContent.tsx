"use client";

import { useState } from "react";
import { User, Briefcase, Shield } from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Tabs from "@/components/ui/Tabs";
import PersonalInfoTab from "./PersonalInfoTab";
import PortfolioTab from "./PortfolioTab";
import SecurityTab from "./SecurityTab";


export default function SettingsPageContent() {
  const [activeTab, setActiveTab] = useState("personal");

  const tabs = [
    { id: "personal", label: "Informations personnelles", icon: <User size={15} /> },
    { id: "portfolio", label: "Portfolio public", icon: <Briefcase size={15} /> },
    { id: "security", label: "Compte & Sécurité", icon: <Shield size={15} /> },
  ];

  return (
    <>
    <div className={'wrapper'}>
      <Breadcrumb
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Paramètres" },
        ]}
        onNavigate={() => {}}
      />

      <div className={'header'}>
        <h1 className={'title'}>Paramètres du profil</h1>
        <p className={'subtitle'}>
          Gérez vos informations personnelles et votre visibilité sur la plateforme.
        </p>
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      <div className={'content'}>
        {activeTab === "personal" && <PersonalInfoTab />}
        {activeTab === "portfolio" && <PortfolioTab />}
        {activeTab === "security" && <SecurityTab />}
      </div>
    </div>

    <style jsx>{`
.wrapper {
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 1100px;
}

.header {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.title {
  color: var(--color-primary-deep);
  font-size: 32px;
  font-weight: 300;
  line-height: 40px;
  letter-spacing: -0.9px;
}

.subtitle {
  color: var(--color-text-body);
  font-size: 15px;
  font-weight: 400;
  opacity: 0.7;
}

.content {
  min-height: 500px;
}
      `}</style>
    </>
  );
}