"use client";

import { useState } from "react";
import {
  Info, Shield, AlertTriangle, FileText, Users,
  Calendar, Download, Check,
} from "lucide-react";

export default function SettingsPanel() {
  const [projectStatus, setProjectStatus] = useState<"concept" | "construction" | "completed">("construction");
  const [orgAccess, setOrgAccess] = useState(true);
  const [clientAccess, setClientAccess] = useState(false);

  return (
    <>
    <div className="wrapper">
      {/* Left Column */}
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        {/* General Info */}
        <div className="card">
          <div className="cardHeader">
            <div className="cardHeaderLeft">
              <div className="cardIcon" style={{ background: "#A7C8FF" }}>
                <Info size={16} color="#001B3C" />
              </div>
              <span className="cardTitle">Information Général</span>
            </div>
            <button className="saveBtn">Sauvegarder</button>
          </div>

          <div className="fields">
            <div className="field">
              <label className="fieldLabel">Slug</label>
              <input className="fieldInput" defaultValue="Tour Lumina" />
            </div>
            <div className="field">
              <label className="fieldLabel">Description</label>
              <textarea
                className="fieldTextarea"
                defaultValue="Réaménagement structurel du bloc résidentiel nord incluant la mise aux normes parasismiques et les finitions architecturales de 120 logements de luxe. Certification LEED Or attendue."
              />
            </div>
            <div className="fieldRow">
              <div className="field">
                <label className="fieldLabel">Code de réference du projet</label>
                <input className="fieldInput" defaultValue="SR-2024-PX1" />
              </div>
              <div className="field">
                <label className="fieldLabel">Nom du client</label>
                <input className="fieldInput" defaultValue="Nordic Urban Dev." />
              </div>
            </div>
          </div>
        </div>

        {/* Phase & Visibility */}
        <div className="card">
          <div className="cardHeaderLeft">
            <div className="cardIcon" style={{ background: "#D5E4F7" }}>
              <Shield size={15} color="#00366B" />
            </div>
            <span className="cardTitle">Phase & Visibilité</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
            {/* Status */}
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>Statut du projet</p>
              <div className="statusGrid">
                {([
                  { key: "concept", label: "Concept / Design", color: "#3B82F6" },
                  { key: "construction", label: "Construction en cours", color: "#F59E0B" },
                  { key: "completed", label: "Terminé / Remise", color: "#22C55E" },
                ] as const).map((s) => (
                  <div
                    key={s.key}
                    className={`statusItem ${projectStatus === s.key ? 'active' : ""}`}
                    onClick={() => setProjectStatus(s.key)}
                  >
                    <div className="statusItemLeft">
                      <div className="statusDot" style={{ background: s.color }} />
                      <span className="statusLabel">{s.label}</span>
                    </div>
                    <div className={`radio ${projectStatus === s.key ? 'active' : ""}`}>
                      {projectStatus === s.key && <Check size={12} color="white" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Privacy */}
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>
                Contrôles de confidentialité
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div className="checkboxRow">
                  <div
                    className={`checkbox ${orgAccess ? 'checked' : 'unchecked'}`}
                    onClick={() => setOrgAccess(!orgAccess)}
                  >
                    {orgAccess && <Check size={14} color="white" />}
                  </div>
                  <div className="checkboxText">
                    <span className="checkboxTitle">Autoriser l&apos;organisation</span>
                    <span className="checkboxDesc">
                      Les autres équipes d&apos;Architlab peuvent consulter les métadonnées du projet.
                    </span>
                  </div>
                </div>

                <div className="checkboxRow">
                  <div
                    className={`checkbox ${clientAccess ? 'checked' : 'unchecked'}`}
                    onClick={() => setClientAccess(!clientAccess)}
                  >
                    {clientAccess && <Check size={14} color="white" />}
                  </div>
                  <div className="checkboxText">
                    <span className="checkboxTitle">Accès en lecture seule par le client</span>
                    <span className="checkboxDesc">
                      Activer le portail restreint pour que le client puisse suivre l&apos;avancement.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="dangerZone">
          <div className="dangerHeader">
            <AlertTriangle size={19} color="var(--color-error)" />
            <span className="dangerTitle">Danger Zone</span>
          </div>

          <div>
            <div className="dangerItem">
              <div className="dangerItemText">
                <span className="dangerItemTitle">Archiver le projet</span>
                <span className="dangerItemDesc">
                  Le projet passe en mode lecture seule. Aucune modification ne peut être apportée.
                </span>
              </div>
              <button className={`dangerBtn dangerBtnOutline`}>Archiver</button>
            </div>

            <div className="dangerItem">
              <div className="dangerItemText">
                <span className="dangerItemTitle">Transférer propriété</span>
                <span className="dangerItemDesc">
                  Transférer les droits administratifs à un autre membre de l&apos;organisation.
                </span>
              </div>
              <button className={`dangerBtn dangerBtnNeutral`}>Transferer</button>
            </div>

            <div className="dangerItem">
              <div className="dangerItemText">
                <span className="dangerItemTitle" style={{ color: "var(--color-error)" }}>
                  Supprimer le projet
                </span>
                <span className="dangerItemDesc">
                  Cette action est irréversible. Tous les plans et données seront effacés.
                </span>
              </div>
              <button className={`dangerBtn dangerBtnFill`}>Supprimer</button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column */}
      <div className={'rightCol'}>
        {/* Stats */}
        <div className={'statsCard'}>
          <span className={'statsTitle'}>Statistiques</span>

          <div className={'storageRow'}>
            <div className={'storageHeader'}>
              <span className={'storageLabel'}>Stockage utilisée</span>
              <span className={'storagePercent'}>74.2%</span>
            </div>
            <div className={'storageBar'}>
              <div className={'storageBarFill'} style={{ width: "74.2%" }} />
            </div>
          </div>

          <div className={'miniStats'}>
            <div className={'miniStatCard'} style={{ background: "#1B4D89" }}>
              <FileText size={20} color="#98BFFF" />
              <span className={'miniStatValue'} style={{ color: "#98BFFF" }}>428</span>
              <span className={'miniStatLabel'} style={{ color: "#98BFFF" }}>fichiers</span>
            </div>
            <div className={'miniStatCard'} style={{ background: "#D5E4F7" }}>
              <Users size={18} color="#586676" />
              <span className={'miniStatValue'} style={{ color: "#586676" }}>12</span>
              <span className={'miniStatLabel'} style={{ color: "#586676" }}>Membres</span>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Calendar size={14} color="#B0B0B0" />
              <span style={{ fontSize: 13, fontWeight: 500 }}>Date de création</span>
            </div>
            <span style={{ fontSize: 11, fontWeight: 500 }}>03/04/2025</span>
          </div>
        </div>

        {/* Cover Image */}
        <div className={'coverCard'}>
          <div style={{ position: "relative", height: 160 }}>
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400"
              alt="Cover" style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <div className={'coverOverlay'} />
            <span className={'coverBadge'}>COVER ASSET</span>
          </div>
          <div className={'coverContent'}>
            <span className={'coverTitle'}>Image du projet</span>
            <span className={'coverDesc'}>
              Cette image est utilisée pour les fiches de projet et les rapports.
            </span>
            <button className={'coverReplaceBtn'}>Remplacer l&apos;image</button>
          </div>
        </div>

        {/* Admin Card */}
        <div className={'adminCard'}>
          <div className={'adminHeader'}>
            <Shield size={16} color="white" />
            <span className={'adminTitle'}>Controle admin</span>
          </div>

          <p className={'adminText'}>
            Vous visualisez ceci comme un <span className={'adminBold'}>Senior Project Administrator</span>.
            Les modifications structurelles sont consignées dans le journal d&apos;audit de l&apos;organisation.
          </p>

          <div className={'adminAudit'}>
            <div className={'adminAuditIcon'}>
              <Download size={16} color="white" />
            </div>
            <div className={'adminAuditText'}>
              <span className={'adminAuditTitle'}>Audit Report</span>
              <span className={'adminAuditSub'}>Download SR-2024 Logs</span>
            </div>
          </div>
        </div>
      </div>
    </div>

        <style jsx>{`
            .wrapper {
              display: grid; grid-template-columns: 2fr 1fr;
              gap: 32px;
            }
                    
            /* Cards */
            .card {
              display: flex; flex-direction: column; gap: 28px;
              padding: 28px; background: white;
              border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);
            }
                    
            .cardHeader { display: flex; align-items: center; justify-content: space-between; }
                    
            .cardHeaderLeft { display: flex; align-items: center; gap: 12px; }
                    
            .cardIcon {
              width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;
              border-radius: var(--radius-sm);
            }
                    
            .cardTitle {
              color: var(--color-text-dark); font-size: 18px;
              font-weight: 600; letter-spacing: -0.5px;
            }
                    
            .saveBtn {
              padding: 7px 22px; background: var(--color-primary-deep);
              color: white; border-radius: var(--radius-sm);
              font-size: 13px; font-weight: 500;
              box-shadow: 0px 4px 6px -4px rgba(0,54,107,0.1);
              transition: background var(--transition-fast);
            }
            .saveBtn:hover { background: var(--color-primary); }
                    
            /* Form fields */
            .fields { display: flex; flex-direction: column; gap: 20px; }
                    
            .field { display: flex; flex-direction: column; gap: 6px; }
                    
            .fieldLabel { color: var(--color-text-gray); font-size: 14px; font-weight: 400; }
                    
            .fieldInput {
              padding: 13px 18px; border: 1px solid var(--color-border);
              border-radius: var(--radius-md); font-size: 14px;
              color: var(--color-text-dark); font-weight: 500;
              transition: border-color var(--transition-fast);
            }
            .fieldInput:focus { border-color: var(--color-primary); outline: none; }
                    
            .fieldTextarea {
              composes: fieldInput;
              min-height: 140px; resize: vertical; font-weight: 400; line-height: 1.4;
            }
                    
            .fieldRow { display: flex; gap: 20px; }
            .fieldRow > * { flex: 1; }
                    
            /* Radio Status */
            .statusGrid { display: flex; flex-direction: column; gap: 0; }
                    
            .statusItem {
              display: flex; align-items: center; justify-content: space-between;
              padding: 14px; border: 1px solid #C3C6D1; border-radius: var(--radius-lg);
              margin-top: 10px; cursor: pointer;
              transition: all var(--transition-fast);
            }
                    
            .statusItem.active {
              border: 2px solid var(--color-primary-deep);
              background: rgba(0, 54, 107, 0.05);
              margin-top: 10px;
            }
                    
            .statusItemLeft { display: flex; align-items: center; gap: 14px; }
                    
            .statusDot { width: 8px; height: 8px; border-radius: 50%; }
                    
            .statusLabel { font-size: 13px; font-weight: 500; color: var(--color-text-dark); }
            .statusItem.active .statusLabel { font-weight: 700; color: var(--color-primary-deep); }
                    
            .radio {
              width: 16px; height: 16px; border-radius: 50%;
              border: 1px solid #6B7280; background: white;
            }
            .radio.active {
              width: 18px; height: 18px;
              background: var(--color-primary-deep);
              border: none; display: flex; align-items: center; justify-content: center;
            }
                    
            /* Checkboxes */
            .checkboxRow { display: flex; gap: 14px; align-items: flex-start; }
                    
            .checkbox {
              width: 18px; height: 18px; border-radius: 2px; flex-shrink: 0;
              margin-top: 3px;
            }
            .checkbox.checked { background: var(--color-primary-deep); }
            .checkbox.unchecked { border: 1px solid #C3C6D1; background: white; }
                    
            .checkboxText { display: flex; flex-direction: column; gap: 2px; }
            .checkboxTitle { font-size: 13px; font-weight: 700; color: var(--color-text-dark); }
            .checkboxDesc { font-size: 13px; color: var(--color-text-body); line-height: 1.5; }
                    
            /* Danger Zone */
            .dangerZone {
              display: flex; flex-direction: column; gap: 20px;
              padding: 28px; background: rgba(255, 218, 214, 0.2);
              border: 2px dashed rgba(186, 26, 26, 0.2);
              border-radius: var(--radius-lg);
            }
                    
            .dangerHeader { display: flex; align-items: center; gap: 12px; }
                    
            .dangerTitle { color: var(--color-error); font-size: 18px; font-weight: 700; letter-spacing: -0.5px; }
                    
            .dangerItem {
              display: flex; align-items: center; justify-content: space-between;
              padding: 20px 0;
            }
                    
            .dangerItem + .dangerItem { border-top: 1px solid rgba(186, 26, 26, 0.1); }
                    
            .dangerItemText { display: flex; flex-direction: column; gap: 2px; max-width: 450px; }
            .dangerItemTitle { font-size: 14px; font-weight: 700; }
            .dangerItemDesc { font-size: 13px; color: var(--color-text-body); line-height: 1.4; }
                    
            .dangerBtn {
              padding: 7px 18px; border-radius: var(--radius-sm);
              font-size: 13px; font-weight: 600; white-space: nowrap;
              transition: all var(--transition-fast);
            }
            .dangerBtnOutline {
              background: white; color: var(--color-error);
              border: 1px solid rgba(186,26,26,0.3);
            }
            .dangerBtnOutline:hover { background: var(--color-error-bg); }
                    
            .dangerBtnNeutral {
              background: white; color: var(--color-text-dark);
              border: 1px solid #C3C6D1;
            }
            .dangerBtnNeutral:hover { background: var(--color-bg-hover); }
                    
            .dangerBtnFill {
              background: var(--color-error); color: white; border: none;
              box-shadow: 0px 4px 6px rgba(186,26,26,0.2);
            }
            .dangerBtnFill:hover { opacity: 0.9; }
                    
            /* Right column */
            .rightCol { display: flex; flex-direction: column; gap: 24px; }
                    
            /* Stats card */
            .statsCard {
              display: flex; flex-direction: column; gap: 20px;
              padding: 28px; background: white;
              border-radius: var(--radius-lg); box-shadow: var(--shadow-sm);
            }
                    
            .statsTitle { font-size: 16px; font-weight: 700; letter-spacing: -0.4px; }
                    
            .storageRow {
              display: flex; flex-direction: column; gap: 6px;
              padding: 14px; background: var(--color-bg-hover); border-radius: var(--radius-lg);
            }
                    
            .storageHeader { display: flex; justify-content: space-between; }
            .storageLabel { font-size: 10px; font-weight: 700; letter-spacing: 1px; color: var(--color-text-body); text-transform: uppercase; }
            .storagePercent { font-size: 11px; font-weight: 700; color: var(--color-primary-deep); }
                    
            .storageBar {
              width: 100%; height: 6px; background: #E2E8F0;
              border-radius: 3px; overflow: hidden;
            }
            .storageBarFill { height: 100%; background: var(--color-primary); border-radius: 3px; }
                    
            .miniStats { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
                    
            .miniStatCard {
              display: flex; flex-direction: column; align-items: center;
              padding: 18px; border-radius: var(--radius-lg);
              gap: 4px;
            }
                    
            .miniStatValue { font-size: 22px; font-weight: 800; }
            .miniStatLabel { font-size: 9px; font-weight: 700; letter-spacing: 0.5px; opacity: 0.8; }
                    
            /* Cover image */
            .coverCard {
              background: white; border-radius: var(--radius-lg);
              box-shadow: var(--shadow-sm); overflow: hidden;
            }
                    
            .coverImage {
              width: 100%; height: 160px; object-fit: cover;
              position: relative;
            }
                    
            .coverOverlay {
              position: absolute; inset: 0;
              background: linear-gradient(0deg, rgba(0,0,0,0.5), transparent);
            }
                    
            .coverBadge {
              position: absolute; left: 14px; bottom: 10px;
              padding: 2px 12px; background: rgba(255,255,255,0.2);
              border: 1px solid rgba(255,255,255,0.3);
              border-radius: 12px; color: white;
              font-size: 9px; font-weight: 700; letter-spacing: 1px;
            }
                    
            .coverContent { padding: 20px; display: flex; flex-direction: column; gap: 3px; }
            .coverTitle { font-size: 13px; font-weight: 700; }
            .coverDesc { font-size: 11px; color: var(--color-text-body); line-height: 1.4; margin-bottom: 10px; }
                    
            .coverReplaceBtn {
              width: 100%; padding: 7px; text-align: center;
              background: var(--color-bg-hover); border: 1px solid #C3C6D1;
              border-radius: var(--radius-sm); font-size: 13px; font-weight: 600;
              transition: background var(--transition-fast);
            }
            .coverReplaceBtn:hover { background: #E7E7E7; }
                    
            /* Admin card */
            .adminCard {
              display: flex; flex-direction: column; gap: 14px;
              padding: 22px; background: var(--color-primary-deep);
              border-radius: var(--radius-lg); color: white;
              box-shadow: 0px 8px 10px rgba(0,54,107,0.2);
            }
                    
            .adminHeader { display: flex; align-items: center; gap: 10px; }
            .adminTitle { font-size: 13px; font-weight: 700; letter-spacing: 1.2px; }
                    
            .adminText { font-size: 13px; color: #D5E3FF; line-height: 1.6; }
            .adminBold { color: white; font-weight: 700; }
                    
            .adminAudit {
              display: flex; align-items: center; gap: 14px;
              padding-top: 6px;
            }
                    
            .adminAuditIcon {
              width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;
              background: rgba(255,255,255,0.1); border-radius: var(--radius-sm);
            }
                    
            .adminAuditText { display: flex; flex-direction: column; }
            .adminAuditTitle { font-size: 11px; font-weight: 700; }
            .adminAuditSub { font-size: 10px; color: #D5E3FF; font-weight: 500; }
      `}</style>
    </>
  );
}