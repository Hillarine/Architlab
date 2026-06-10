"use client";

import { useState } from "react";
import {
  Key, Shield, Monitor, Smartphone, CreditCard,
  Download, FileText, AlertTriangle, Trash2, Lock,
} from "lucide-react";


export default function SecurityTab() {
  const [twoFA, setTwoFA] = useState(true);
  const [emailNotifs, setEmailNotifs] = useState(true);

  return (
    <>
    <div className={"wrapper"}>
      {/* ===== PASSWORD & AUTH ===== */}
      <div className={"section"}>
        <div className={"sectionHeader"}>
          <div className={"sectionIcon"} style={{ background: "#D5E4F7" }}>
            <Key size={16} color="#00366B" />
          </div>
          <span className={"sectionTitle"}>Authentification</span>
        </div>

        <div className={"row"}>
          <div className={"rowLeft"}>
            <span className={"rowLabel"}>Mot de passe</span>
            <span className={"rowDesc"}>Dernière modification il y a 3 mois</span>
          </div>
          <button className={`rowAction rowActionOutline`}>
            Modifier le mot de passe
          </button>
        </div>

        <div className={"row"}>
          <div className={"rowLeft"}>
            <span className={"rowLabel"}>Authentification à deux facteurs (2FA)</span>
            <span className={"rowDesc"}>
              Ajoutez une couche de sécurité supplémentaire avec une application d&apos;authentification.
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span className={`badge ${twoFA ? "badgeSuccess" : "badgeWarning"}`}>
              {twoFA ? "ACTIVÉ" : "DÉSACTIVÉ"}
            </span>
            <div
              className={`${"rowToggle"} ${twoFA ? "on" : "off"}`}
              onClick={() => setTwoFA(!twoFA)}
            >
              <div className={`rowToggleKnob ${twoFA ? "on" : "off"}`} />
            </div>
          </div>
        </div>

        <div className={"row"}>
          <div className={"rowLeft"}>
            <span className={"rowLabel"}>Notifications par email</span>
            <span className={"rowDesc"}>Recevoir des alertes pour les connexions suspectes</span>
          </div>
          <div
            className={`${"rowToggle"} ${emailNotifs ? "on" : "off"}`}
            onClick={() => setEmailNotifs(!emailNotifs)}
          >
            <div className={`rowToggleKnob ${emailNotifs ? "on" : "off"}`} />
          </div>
        </div>
      </div>

      {/* ===== SESSIONS ===== */}
      <div className={"section"}>
        <div className={"sectionHeader"}>
          <div className={"sectionIcon"} style={{ background: "#E0E3E5" }}>
            <Monitor size={16} color="#424750" />
          </div>
          <span className={"sectionTitle"}>Sessions actives</span>
        </div>

        {[
          {
            device: "Chrome — macOS",
            location: "Bordeaux, France",
            time: "Actif maintenant",
            icon: <Monitor size={16} />,
            current: true,
          },
          {
            device: "Safari — iPhone 15",
            location: "Bordeaux, France",
            time: "il y a 2h",
            icon: <Smartphone size={16} />,
            current: false,
          },
          {
            device: "Firefox — Windows",
            location: "Paris, France",
            time: "il y a 3 jours",
            icon: <Monitor size={16} />,
            current: false,
          },
        ].map((session, i) => (
          <div key={i} className={"sessionItem"}>
            <div className={"sessionLeft"}>
              <div className={"sessionIcon"}>{session.icon}</div>
              <div className={"sessionInfo"}>
                <span className={"sessionDevice"}>
                  {session.device}
                  {session.current && (
                    <span className={`badge ${"badgeSuccess"}`} style={{ marginLeft: 8 }}>
                      SESSION ACTUELLE
                    </span>
                  )}
                </span>
                <span className={"sessionMeta"}>
                  {session.location} • {session.time}
                </span>
              </div>
            </div>
            {!session.current && (
              <span className={"sessionRevoke"}>Révoquer</span>
            )}
          </div>
        ))}
      </div>

      {/* ===== BILLING ===== */}
      <div className={"section"}>
        <div className={"sectionHeader"}>
          <div className={"sectionIcon"} style={{ background: "#FFDCC3" }}>
            <CreditCard size={16} color="#6E3900" />
          </div>
          <span className={"sectionTitle"}>Facturation & Abonnement</span>
        </div>

        {/* Current Plan */}
        <div className={"planCard"}>
          <div className={"planDecor"} />
          <div className={"planInfo"}>
            <span className={"planName"}>Plan Pro</span>
            <span className={"planDesc"}>50GB stockage • Projets illimités • Versions illimitées</span>
          </div>
          <div className={"planPrice"}>
            <span className={"planAmount"}>29€</span>
            <span className={"planPeriod"}>/mois</span>
          </div>
        </div>

        <div className={"row"}>
          <div className={"rowLeft"}>
            <span className={"rowLabel"}>Méthode de paiement</span>
            <span className={"rowDesc"}>Visa •••• 4242 — Expire 12/26</span>
          </div>
          <button className={`rowAction styles.rowActionOutline`}>
            Modifier
          </button>
        </div>

        <div className={"row"}>
          <div className={"rowLeft"}>
            <span className={"rowLabel"}>Prochain renouvellement</span>
          </div>
          <span className={"rowValue"}>15 juillet 2025</span>
        </div>

        {/* Usage */}
        <div className={"usageGrid"}>
          <div className={"usageItem"}>
            <div className={"usageHeader"}>
              <span className={"usageLabel"}>Stockage</span>
              <span className={"usageValue"}>8.4 / 50 GB</span>
            </div>
            <div className={"usageBar"}>
              <div className={"usageBarFill"} style={{ width: "16.8%", background: "var(--color-primary)" }} />
            </div>
          </div>
          <div className={"usageItem"}>
            <div className={"usageHeader"}>
              <span className={"usageLabel"}>Projets</span>
              <span className={"usageValue"}>24 / ∞</span>
            </div>
            <div className={"usageBar"}>
              <div className={"usageBarFill"} style={{ width: "24%", background: "var(--color-success)" }} />
            </div>
          </div>
        </div>

        <div className={'row'}>
          <div className={'rowLeft'}>
            <span className={'rowLabel'}>Changer de plan</span>
            <span className={'rowDesc'}>Passez au plan Team pour collaborer avec votre équipe</span>
          </div>
          <button className={`rowAction rowActionPrimary`}>
            Voir les plans
          </button>
        </div>

        {/* Invoices */}
        <div>
          <span style={{ fontSize: 14, fontWeight: 600, marginBottom: 12, display: "block" }}>
            Historique des factures
          </span>
          <table className={"invoiceTable"}>
            <thead>
              <tr>
                <th>Date</th>
                <th>Montant</th>
                <th>Statut</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {[
                { date: "15 juin 2025", amount: "29,00 €", status: "Payée" },
                { date: "15 mai 2025", amount: "29,00 €", status: "Payée" },
                { date: "15 avril 2025", amount: "29,00 €", status: "Payée" },
              ].map((inv, i) => (
                <tr key={i}>
                  <td>{inv.date}</td>
                  <td style={{ fontWeight: 600 }}>{inv.amount}</td>
                  <td>
                    <span className={`badge badgeSuccess`}>{inv.status}</span>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <span className={"invoiceDownload"}>
                      <Download size={12} style={{ display: "inline", marginRight: 4 }} />
                      PDF
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ===== DATA EXPORT ===== */}
      <div className={"section"}>
        <div className={"sectionHeader"}>
          <div className={"sectionIcon"} style={{ background: "#D5E4F7" }}>
            <FileText size={16} color="#00366B" />
          </div>
          <span className={"sectionTitle"}>Données personnelles (RGPD)</span>
        </div>

        <div className={"row"}>
          <div className={"rowLeft"}>
            <span className={"rowLabel"}>Exporter mes données</span>
            <span className={"rowDesc"}>
              Téléchargez une copie de toutes vos données personnelles au format JSON.
            </span>
          </div>
          <button className={`rowAction rowActionOutline}`}>
            <Download size={14} style={{ display: "inline", marginRight: 6 }} />
            Exporter
          </button>
        </div>
      </div>

      {/* ===== DANGER ZONE ===== */}
      <div className={"dangerSection"}>
        <div className={"dangerHeader"}>
          <AlertTriangle size={18} color="var(--color-error)" />
          <span className={"dangerTitle"}>Zone dangereuse</span>
        </div>

        <div className={'dangerRow'}>
          <div className={'dangerRowText'}>
            <span className={'dangerRowTitle'}>Désactiver mon compte</span>
            <span className={'dangerRowDesc'}>
              Votre compte sera temporairement inaccessible. Vous pourrez le réactiver à tout moment.
            </span>
          </div>
          <button className={`dangerBtn dangerBtnOutline}`}>
            Désactiver
          </button>
        </div>

        <div className={'dangerRow'}>
          <div className={'dangerRowText'}>
            <span className={`dangerRowTitle dangerRowTitleRed`}>
              Supprimer mon compte
            </span>
            <span className={'dangerRowDesc'}>
              Cette action est irréversible. Toutes vos données, projets et fichiers seront définitivement supprimés.
            </span>
          </div>
          <button className={`dangerBtn dangerBtnFill}`}>
            Supprimer le compte
          </button>
        </div>
      </div>
    </div>

    <style jsx>{`
 .wrapper {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

/* Section Card */
.section {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 28px;
  background: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.sectionHeader {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sectionIcon {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
}

.sectionTitle {
  font-size: 18px;
  font-weight: 600;
  color: var(--color-text-dark);
  letter-spacing: -0.3px;
}

/* Rows */
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0;
}

.row + .row {
  border-top: 1px solid #F2F4F6;
}

.rowLeft {
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-width: 500px;
}

.rowLabel {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-dark);
}

.rowDesc {
  font-size: 12px;
  color: var(--color-text-body);
  line-height: 1.4;
}

.rowValue {
  font-size: 13px;
  color: var(--color-text-body);
  font-weight: 500;
}

.rowAction {
  padding: 6px 16px;
  border-radius: var(--radius-sm);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
}

.rowActionOutline {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  color: var(--color-text-dark);
}

.rowActionOutline:hover {
  background: var(--color-bg-hover);
}

.rowActionPrimary {
  background: var(--color-primary-deep);
  color: white;
  border: none;
}

.rowActionPrimary:hover {
  background: var(--color-primary);
}

/* Toggle in row */
.rowToggle {
  width: 44px;
  height: 24px;
  border-radius: 100px;
  position: relative;
  cursor: pointer;
  transition: background var(--transition-fast);
}

.rowToggle.on {
  background: var(--color-primary-deep);
}

.rowToggle.off {
  background: #C4C7CA;
}

.rowToggleKnob {
  width: 20px;
  height: 20px;
  background: white;
  border-radius: 50%;
  position: absolute;
  top: 2px;
  transition: left var(--transition-fast);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}

.rowToggleKnob.on {
  left: 22px;
}

.rowToggleKnob.off {
  left: 2px;
}

/* Badge */
.badge {
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.badgeSuccess {
  background: #D1FAE5;
  color: #064E3B;
}

.badgeWarning {
  background: #FFDCC3;
  color: #6E3900;
}

.badgeInfo {
  background: var(--color-primary-bg);
  color: var(--color-primary-deep);
}

/* Plan card */
.planCard {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  background: var(--color-primary-deep);
  border-radius: var(--radius-lg);
  color: white;
  position: relative;
  overflow: hidden;
}

.planDecor {
  position: absolute;
  right: -30px;
  top: -30px;
  width: 120px;
  height: 120px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 50%;
}

.planInfo {
  display: flex;
  flex-direction: column;
  gap: 4px;
  z-index: 1;
}

.planName {
  font-size: 20px;
  font-weight: 700;
}

.planDesc {
  font-size: 12px;
  opacity: 0.8;
}

.planPrice {
  display: flex;
  align-items: baseline;
  gap: 4px;
  z-index: 1;
}

.planAmount {
  font-size: 28px;
  font-weight: 800;
}

.planPeriod {
  font-size: 12px;
  opacity: 0.7;
}

/* Usage bars */
.usageGrid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.usageItem {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  background: var(--color-bg-hover);
  border-radius: var(--radius-lg);
}

.usageHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.usageLabel {
  font-size: 12px;
  font-weight: 600;
  color: var(--color-text-body);
}

.usageValue {
  font-size: 12px;
  font-weight: 700;
  color: var(--color-primary-deep);
}

.usageBar {
  width: 100%;
  height: 6px;
  background: #E2E8F0;
  border-radius: 3px;
  overflow: hidden;
}

.usageBarFill {
  height: 100%;
  border-radius: 3px;
  transition: width 0.5s ease;
}

/* Invoice table */
.invoiceTable {
  width: 100%;
  border-collapse: collapse;
}

.invoiceTable th {
  text-align: left;
  padding: 10px 0;
  font-size: 10px;
  font-weight: 700;
  color: rgba(66, 71, 80, 0.6);
  letter-spacing: 0.8px;
  text-transform: uppercase;
  border-bottom: 1px solid #F2F4F6;
}

.invoiceTable td {
  padding: 12px 0;
  font-size: 13px;
  color: var(--color-text-dark);
  border-bottom: 1px solid #F2F4F6;
}

.invoiceDownload {
  font-size: 12px;
  font-weight: 600;
  color: var(--color-primary-deep);
  cursor: pointer;
}

.invoiceDownload:hover {
  text-decoration: underline;
}

/* Sessions */
.sessionItem {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
}

.sessionItem + .sessionItem {
  border-top: 1px solid #F2F4F6;
}

.sessionLeft {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sessionIcon {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg-hover);
  border-radius: var(--radius-lg);
  color: var(--color-text-body);
}

.sessionInfo {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.sessionDevice {
  font-size: 13px;
  font-weight: 500;
}

.sessionMeta {
  font-size: 11px;
  color: var(--color-text-body);
}

.sessionRevoke {
  font-size: 12px;
  font-weight: 600;
  color: var(--color-error);
  cursor: pointer;
}

.sessionRevoke:hover {
  text-decoration: underline;
}

/* Danger zone */
.dangerSection {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 28px;
  background: rgba(255, 218, 214, 0.15);
  border: 2px dashed rgba(186, 26, 26, 0.2);
  border-radius: var(--radius-lg);
}

.dangerHeader {
  display: flex;
  align-items: center;
  gap: 10px;
}

.dangerTitle {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-error);
  letter-spacing: -0.3px;
}

.dangerRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0;
}

.dangerRow + .dangerRow {
  border-top: 1px solid rgba(186, 26, 26, 0.1);
}

.dangerRowText {
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-width: 400px;
}

.dangerRowTitle {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text-dark);
}

.dangerRowTitleRed {
  color: var(--color-error);
}

.dangerRowDesc {
  font-size: 12px;
  color: var(--color-text-body);
  line-height: 1.4;
}

.dangerBtn {
  padding: 7px 18px;
  border-radius: var(--radius-sm);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: all var(--transition-fast);
}

.dangerBtnOutline {
  background: white;
  border: 1px solid rgba(186, 26, 26, 0.3);
  color: var(--color-error);
}

.dangerBtnOutline:hover {
  background: var(--color-error-bg);
}

.dangerBtnFill {
  background: var(--color-error);
  color: white;
  border: none;
  box-shadow: 0px 4px 6px rgba(186, 26, 26, 0.2);
}

.dangerBtnFill:hover {
  opacity: 0.9;
}

@media (max-width: 800px) {
  .usageGrid {
    grid-template-columns: 1fr;
  }
}
      `}</style>
    </>
  );
}