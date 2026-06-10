"use client";

import { useState, useMemo } from "react";
import {
  Camera, MapPin, Globe, Shield, Key,
  FolderOpen, Upload, HardDrive, Users,
  TrendingUp, Calendar,
} from "lucide-react";


// Generate contribution data (GitHub-style)
function generateContributions(): number[] {
  const data: number[] = [];
  for (let i = 0; i < 52 * 7; i++) {
    const rand = Math.random();
    if (rand < 0.3) data.push(0);
    else if (rand < 0.55) data.push(1);
    else if (rand < 0.75) data.push(2);
    else if (rand < 0.9) data.push(3);
    else data.push(4);
  }
  return data;
}

const CONTRIB_COLORS = [
  "#EBEDF0",   // 0 — none
  "#D5E4F7",   // 1 — light
  "#A7C8FF",   // 2 — medium
  "#4D78B7",   // 3 — high
  "#00366B",   // 4 — very high
];

export default function PersonalInfoTab() {
  const [fullName, setFullName] = useState("Jean-Marc Vallet");
  const [username, setUsername] = useState("jmvallet_arch");
  const [bio, setBio] = useState(
    "Architecte DPLG spécialisé dans les structures éco-responsables et les habitats modulaires. Plus de 15 ans d'expérience dans la conception de complexes résidentiels innovants."
  );
  const [location, setLocation] = useState("Bordeaux, France");
  const [website, setWebsite] = useState("https://vallet-architecture.com");
  const [publicEmail, setPublicEmail] = useState("");
  const [chartPeriod, setChartPeriod] = useState<"year" | "6m" | "month">("year");

  const contributions = useMemo(() => generateContributions(), []);

  const stats = [
    {
      label: "Projets créés",
      value: "24",
      icon: <FolderOpen size={18} />,
      iconBg: "#D5E4F7",
      iconColor: "#00366B",
      trend: "+3",
      trendType: "up" as const,
      accent: true,
    },
    {
      label: "Fichiers uploadés",
      value: "1.2k",
      icon: <Upload size={18} />,
      iconBg: "#D1FAE5",
      iconColor: "#064E3B",
      trend: "+48",
      trendType: "up" as const,
      accent: false,
    },
    {
      label: "Stockage utilisé",
      value: "8.4GB",
      icon: <HardDrive size={18} />,
      iconBg: "#FEF3C7",
      iconColor: "#92400E",
      trend: null,
      trendType: "neutral" as const,
      accent: false,
    },
    {
      label: "Collaborateurs",
      value: "12",
      icon: <Users size={18} />,
      iconBg: "#FCE7F3",
      iconColor: "#831843",
      trend: "+2",
      trendType: "up" as const,
      accent: false,
    },
  ];

  return (
    <>
    <div className={"wrapper"}>
      {/* ========================================
          1. STATISTICS — EN PREMIER
          ======================================== */}
      <div className={"statsSection"}>
        <div className={"statsSectionHeader"}>
          <div className={"statsSectionLeft"}>
            <h2 className={"statsSectionTitle"}>Activité & Statistiques</h2>
            <p className={"statsSectionDesc"}>
              Vue d&apos;ensemble de votre utilisation depuis votre inscription.
            </p>
          </div>
          <span className={"statsSectionDate"}>
            <Calendar size={12} style={{ display: "inline", marginRight: 4 }} />
            Membre depuis Oct. 2023
          </span>
        </div>

        {/* Stat Cards */}
        <div className={"statsGrid"}>
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`statCard ${stat.accent ? 'statCardAccent' : ""}`}
            >
              <div className={"statCardTop"}>
                <div
                  className={"statIconWrapper"}
                  style={{ background: stat.iconBg, color: stat.iconColor }}
                >
                  {stat.icon}
                </div>
                {stat.trend && (
                  <span
                    className={`statTrend ${
                      stat.trendType === "up" ? 'statTrendUp' : 'statTrendNeutral'
                    }`}
                  >
                    <TrendingUp size={10} />
                    {stat.trend}
                  </span>
                )}
              </div>
              <div className={"statBottom"}>
                <span
                  className={`statValue ${
                    stat.accent ? 'statValueAccent' : ""
                  }`}
                >
                  {stat.value}
                </span>
                <span className={"statLabel"}>{stat.label}</span>
              </div>
            </div>
          ))}

          {/* Contribution Chart — GitHub style */}
          <div className={"activityChart"}>
            <div className={"chartHeader"}>
              <span className={"chartTitle"}>Contributions</span>
              <div className={"chartPeriod"}>
                {(["month", "6m", "year"] as const).map((p) => (
                  <button
                    key={p}
                    className={`chartPeriodBtn ${
                      chartPeriod === p ? 'active' : ""
                    }`}
                    onClick={() => setChartPeriod(p)}
                  >
                    {p === "month" ? "30j" : p === "6m" ? "6 mois" : "1 an"}
                  </button>
                ))}
              </div>
            </div>

            <div className={"contributionGrid"}>
              {contributions.map((level, i) => (
                <div
                  key={i}
                  className={"contributionDay"}
                  style={{ background: CONTRIB_COLORS[level] }}
                  title={`${level} contribution(s)`}
                />
              ))}
            </div>

            <div className={"chartLegend"}>
              <span className={"chartLegendLabel"}>Moins</span>
              <div className={"chartLegendColors"}>
                {CONTRIB_COLORS.map((color, i) => (
                  <div
                    key={i}
                    className={"chartLegendColor"}
                    style={{ background: color }}
                  />
                ))}
              </div>
              <span className={"chartLegendLabel"}>Plus</span>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================
          2. PROFILE FORM + SIDEBAR
          ======================================== */}
      <div className={"formSection"}>
        {/* ===== MAIN FORM ===== */}
        <div className={"formCard"}>
          <h3 className={"formCardTitle"}>Informations du profil</h3>

          {/* Avatar */}
          <div className={"avatarSection"}>
            <div className={"avatarWrapper"}>
              <img
                src="https://i.pravatar.cc/110?img=8"
                alt="Profile"
                className={"avatar"}
              />
              <button className={"avatarEditBtn"}>
                <Camera size={12} />
              </button>
            </div>
            <div className={"avatarInfo"}>
              <h4 className={"avatarTitle"}>Photo de profil</h4>
              <p className={"avatarDesc"}>
                Format carré recommandé. JPG ou PNG, max 5MB.
              </p>
              <div className={"avatarActions"}>
                <span className={`avatarActionBtn avatarActionPrimary`}>
                  Changer la photo
                </span>
                <span className={`avatarActionBtn avatarActionDanger`}>
                  Supprimer
                </span>
              </div>
            </div>
          </div>

          {/* Fields */}
          <div className={"formFields"}>
            {/* Row: Nom + Username */}
            <div className={"fieldRow"}>
              <div className={"field"}>
                <label className={"fieldLabel"}>Nom complet</label>
                <div className={"fieldInputWrapper"}>
                  <input
                    className={"fieldInput"}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
              </div>

              <div className={"field"}>
                <label className={"fieldLabel"}>Nom d&apos;utilisateur</label>
                <div className={"fieldInputWrapper"}>
                  <span className={"fieldPrefix"}>@</span>
                  <input
                    className={"fieldInput"}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Email */}
            <div className={"field"}>
              <label className={"fieldLabel"}>Email principal</label>
              <div className={`fieldInputWrapper disabled`}>
                <input
                  className={"fieldInput"}
                  value="jm.vallet@architlab.studio"
                  disabled
                />
                <span className={"fieldAction"}>Changer l&apos;email</span>
              </div>
            </div>

            {/* Bio */}
            <div className={"field"}>
              <label className={"fieldLabel"}>Bio professionnelle</label>
              <div className={"fieldTextareaWrapper"}>
                <textarea
                  className={"fieldTextarea"}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Décrivez votre expertise..."
                />
              </div>
            </div>

            {/* Row: Location + Website */}
            <div className={"fieldRow"}>
              <div className={"field"}>
                <label className={"fieldLabel"}>Localisation</label>
                <div className={"fieldInputWrapper"}>
                  <input
                    className={"fieldInput"}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Ville, Pays"
                  />
                </div>
              </div>

              <div className={"field"}>
                <label className={"fieldLabel"}>Site web</label>
                <div className={"fieldInputWrapper"}>
                  <input
                    className={"fieldInput"}
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://..."
                  />
                </div>
              </div>
            </div>

            {/* Public email */}
            <div className={"field"}>
              <label className={"fieldLabel"}>Email public</label>
              <div className={"fieldInputWrapper"}>
                <input
                  className={"fieldInput"}
                  value={publicEmail}
                  onChange={(e) => setPublicEmail(e.target.value)}
                  placeholder="contact@votre-domaine.com"
                />
              </div>
              <span className={"fieldHint"}>
                Cet email sera visible sur votre portfolio public.
              </span>
            </div>
          </div>

          {/* Save */}
          <div className={"saveRow"}>
            <button className={"saveBtn"}>
              Enregistrer les modifications
            </button>
          </div>
        </div>

        {/* ===== SIDEBAR ===== */}
        <div className={"sidebar"}>
          {/* Profile Preview */}
          <div className={"previewCard"}>
            <div className={"previewDecor"} />
            <div className={"previewContent"}>
              <h3 className={"previewTitle"}>Aperçu du profil</h3>

              <div className={"previewUser"}>
                <img
                  src="https://i.pravatar.cc/56?img=8"
                  alt="Preview"
                  className={"previewAvatar"}
                />
                <div className={"previewUserInfo"}>
                  <span className={"previewName"}>
                    Jean-Marc<br />Vallet
                  </span>
                  <span className={"previewUsername"}>@jmvallet_arch</span>
                </div>
              </div>

              <div className={"previewDetails"}>
                <div className={"previewDetail"}>
                  <span className={"previewDetailIcon"}><MapPin size={13} /></span>
                  Bordeaux, FR
                </div>
                <div className={"previewDetail"}>
                  <span className={"previewDetailIcon"}><Globe size={13} /></span>
                  vallet-architecture.com
                </div>
              </div>

              <button className={"previewBtn"}>
                Voir le rendu public
              </button>
            </div>
          </div>

          {/* Security Quick */}
          <div className={"securityCard"}>
            <h4 className={"securityTitle"}>Sécurité du compte</h4>
            <div className={"securityItems"}>
              <div className={"securityItem"}>
                <div className={"securityItemLeft"}>
                  <span className={"securityItemIcon"}><Shield size={15} /></span>
                  <span className={"securityItemLabel"}>
                    Double Auth<br />(2FA)
                  </span>
                </div>
                <span className={"securityBadge"}>ACTIF</span>
              </div>
              <div className={"securityItem"}>
                <div className={"securityItemLeft"}>
                  <span className={"securityItemIcon"}><Key size={14} /></span>
                  <span className={"securityItemLabel"}>Mot de passe</span>
                </div>
                <span className={"securityActionBtn"}>MODIFIER</span>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className={"quickStats"}>
            <h4 className={"quickStatsTitle"}>Résumé rapide</h4>
            {[
              { label: "Projets actifs", value: "18" },
              { label: "Fichiers ce mois", value: "67" },
              { label: "Révisions ce mois", value: "23" },
              { label: "Stockage libre", value: "1.6 GB" },
            ].map((item, i) => (
              <div key={i} className={"quickStatRow"}>
                <span className={"quickStatLabel"}>{item.label}</span>
                <span className={"quickStatValue"}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    <style jsx>{`
.wrapper {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

/* ================================
   STATISTICS SECTION — En premier
   ================================ */
.statsSection {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.statsSectionHeader {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
}

.statsSectionLeft {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.statsSectionTitle {
  color: var(--color-primary-deep);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.5px;
}

.statsSectionDesc {
  color: var(--color-text-body);
  font-size: 13px;
  opacity: 0.7;
}

.statsSectionDate {
  font-size: 12px;
  color: var(--color-text-body);
  opacity: 0.5;
}

/* Stats Grid */
.statsGrid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.statCard {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 22px 20px;
  background: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  border-left: 4px solid transparent;
  transition: all var(--transition-fast);
  position: relative;
  overflow: hidden;
}

.statCard:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

.statCardAccent {
  border-left-color: var(--color-primary-deep);
}

.statCardTop {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.statIconWrapper {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-lg);
  flex-shrink: 0;
}

.statTrend {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 11px;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: 4px;
}

.statTrendUp {
  background: #D1FAE5;
  color: #064E3B;
}

.statTrendNeutral {
  background: var(--color-bg-hover);
  color: var(--color-text-body);
}

.statBottom {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.statValue {
  font-size: 28px;
  font-weight: 700;
  color: var(--color-text-dark);
  line-height: 1;
}

.statValueAccent {
  color: var(--color-primary-deep);
}

.statLabel {
  font-size: 11px;
  font-weight: 500;
  color: var(--color-text-body);
  opacity: 0.7;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Member since — special card */
.statCardSpecial {
  background: var(--color-primary-deep);
  border-left-color: transparent;
}

.statCardSpecial .statValue {
  color: white;
  font-size: 18px;
  font-weight: 600;
}

.statCardSpecial .statLabel {
  color: rgba(255, 255, 255, 0.6);
}

/* Activity mini chart placeholder */
.activityChart {
  grid-column: span 4;
  padding: 24px;
  background: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.chartHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.chartTitle {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-dark);
}

.chartPeriod {
  display: flex;
  gap: 4px;
}

.chartPeriodBtn {
  padding: 4px 12px;
  border-radius: var(--radius-md);
  font-size: 11px;
  font-weight: 500;
  color: var(--color-text-body);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.chartPeriodBtn:hover {
  background: var(--color-bg-hover);
}

.chartPeriodBtn.active {
  background: var(--color-primary-deep);
  color: white;
  font-weight: 600;
}

/* Contribution grid (GitHub-style) */
.contributionGrid {
  display: flex;
  gap: 3px;
  flex-wrap: wrap;
  padding: 8px 0;
}

.contributionDay {
  width: 12px;
  height: 12px;
  border-radius: 2px;
  transition: transform var(--transition-fast);
}

.contributionDay:hover {
  transform: scale(1.5);
}

.chartLegend {
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: flex-end;
}

.chartLegendLabel {
  font-size: 10px;
  color: var(--color-text-body);
  opacity: 0.6;
}

.chartLegendColors {
  display: flex;
  gap: 2px;
}

.chartLegendColor {
  width: 12px;
  height: 12px;
  border-radius: 2px;
}

/* ================================
   PROFILE FORM SECTION
   ================================ */
.formSection {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 32px;
}

/* Main form card */
.formCard {
  display: flex;
  flex-direction: column;
  gap: 28px;
  padding: 28px;
  background: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.formCardTitle {
  font-size: 18px;
  font-weight: 600;
  color: var(--color-text-dark);
  letter-spacing: -0.3px;
}

/* Avatar section */
.avatarSection {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

.avatarWrapper {
  position: relative;
  flex-shrink: 0;
}

.avatar {
  width: 110px;
  height: 110px;
  border-radius: var(--radius-lg);
  object-fit: cover;
  border: 2px dashed #C3C6D1;
  background: #E6E8EA;
}

.avatarEditBtn {
  position: absolute;
  right: -6px;
  bottom: -6px;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary-deep);
  border-radius: var(--radius-sm);
  color: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  cursor: pointer;
  transition: background var(--transition-fast);
}

.avatarEditBtn:hover {
  background: var(--color-primary);
}

.avatarInfo {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 6px;
}

.avatarTitle {
  font-size: 16px;
  font-weight: 500;
  color: var(--color-text-dark);
}

.avatarDesc {
  font-size: 12px;
  color: var(--color-text-body);
  opacity: 0.8;
}

.avatarActions {
  display: flex;
  gap: 16px;
  padding-top: 6px;
}

.avatarActionBtn {
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: opacity var(--transition-fast);
}

.avatarActionBtn:hover {
  opacity: 0.6;
}

.avatarActionPrimary {
  color: var(--color-primary-deep);
}

.avatarActionDanger {
  color: var(--color-error);
  opacity: 0.6;
}

/* Form fields — same style as login inputs */
.formFields {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.fieldRow {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.fieldLabel {
  color: var(--color-text-gray);
  font-size: 14px;
  font-weight: 400;
  line-height: 25px;
}

/* Input — identical to login page */
.fieldInputWrapper {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 15.5px 20px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: border-color var(--transition-fast);
  background: var(--color-white);
}

.fieldInputWrapper:focus-within {
  border: 2px solid var(--color-primary-light);
  padding: 14.5px 19px;
}

.fieldInputWrapper.disabled {
  background: #F2F4F6;
  border-color: transparent;
  cursor: not-allowed;
}

.fieldInput {
  flex: 1;
  color: var(--color-text-dark);
  font-family: var(--font-lexend);
  font-weight: 300;
  font-size: 16px;
  line-height: 25px;
  min-width: 0;
}

.fieldInput::placeholder {
  color: var(--color-border);
}

.fieldInput:disabled {
  color: var(--color-text-body);
  cursor: not-allowed;
}

.fieldPrefix {
  color: var(--color-text-body);
  font-size: 16px;
  font-weight: 400;
  flex-shrink: 0;
  user-select: none;
}

.fieldAction {
  font-size: 12px;
  font-weight: 700;
  color: var(--color-primary-deep);
  cursor: pointer;
  white-space: nowrap;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  flex-shrink: 0;
}

.fieldAction:hover {
  text-decoration: underline;
}

/* Textarea — same border style */
.fieldTextareaWrapper {
  display: flex;
  padding: 15.5px 20px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: border-color var(--transition-fast);
}

.fieldTextareaWrapper:focus-within {
  border: 2px solid var(--color-primary-light);
  padding: 14.5px 19px;
}

.fieldTextarea {
  flex: 1;
  color: var(--color-text-dark);
  font-family: var(--font-lexend);
  font-weight: 300;
  font-size: 16px;
  line-height: 1.5;
  min-height: 100px;
  resize: vertical;
}

.fieldTextarea::placeholder {
  color: var(--color-border);
}

.fieldHint {
  font-size: 11px;
  color: var(--color-text-body);
  opacity: 0.6;
  margin-top: -4px;
}

/* Error */
.fieldError {
  color: var(--color-error);
  font-size: 13px;
  font-weight: 400;
  margin-top: -4px;
}

/* Save */
.saveRow {
  display: flex;
  justify-content: flex-end;
  padding-top: 8px;
}

.saveBtn {
  padding: 13px 36px;
  background: var(--color-primary-deep);
  color: white;
  border-radius: var(--radius-md);
  font-size: 16px;
  font-weight: 600;
  line-height: 25px;
  transition: background var(--transition-fast);
}

.saveBtn:hover {
  background: var(--color-primary);
}

.saveBtn:active {
  transform: scale(0.98);
}

/* ================================
   SIDEBAR — Profile Preview
   ================================ */
.sidebar {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Preview Card */
.previewCard {
  padding: 28px;
  background: var(--color-primary);
  border-radius: var(--radius-lg);
  position: relative;
  overflow: hidden;
}

.previewDecor {
  position: absolute;
  right: -48px;
  top: -48px;
  width: 180px;
  height: 180px;
  background: var(--color-primary-deep);
  border-radius: var(--radius-xl);
  opacity: 0.3;
}

.previewContent {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.previewTitle {
  color: white;
  font-size: 16px;
  font-weight: 500;
}

.previewUser {
  display: flex;
  align-items: center;
  gap: 14px;
}

.previewAvatar {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-xl);
  object-fit: cover;
  border: 2px solid rgba(255, 255, 255, 0.2);
}

.previewUserInfo {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.previewName {
  color: white;
  font-size: 15px;
  font-weight: 700;
  line-height: 1.3;
}

.previewUsername {
  color: white;
  font-size: 11px;
  opacity: 0.7;
}

.previewDetails {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 4px 0;
}

.previewDetail {
  display: flex;
  align-items: center;
  gap: 8px;
  color: white;
  font-size: 13px;
  opacity: 0.8;
}

.previewDetailIcon {
  display: flex;
  opacity: 0.7;
}

.previewBtn {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-sm);
  color: white;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background var(--transition-fast);
}

.previewBtn:hover {
  background: rgba(255, 255, 255, 0.2);
}

/* Security Quick Access */
.securityCard {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 24px;
  background: var(--color-bg-hover);
  border-radius: var(--radius-lg);
}

.securityTitle {
  color: var(--color-text-body);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.2px;
  text-transform: uppercase;
}

.securityItems {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.securityItem {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.securityItemLeft {
  display: flex;
  align-items: center;
  gap: 10px;
}

.securityItemIcon {
  color: var(--color-text-body);
  display: flex;
}

.securityItemLabel {
  font-size: 13px;
  color: var(--color-text-dark);
  line-height: 1.3;
}

.securityBadge {
  padding: 2px 8px;
  border-radius: 2px;
  font-size: 9px;
  font-weight: 700;
  background: #FFDCC3;
  color: #6E3900;
}

.securityActionBtn {
  font-size: 11px;
  font-weight: 700;
  color: var(--color-primary-deep);
  cursor: pointer;
}

.securityActionBtn:hover {
  text-decoration: underline;
}

/* Quick stats sidebar */
.quickStats {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px;
  background: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.quickStatsTitle {
  font-size: 12px;
  font-weight: 700;
  color: var(--color-text-body);
  letter-spacing: 1px;
  text-transform: uppercase;
  opacity: 0.6;
}

.quickStatRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 0;
}

.quickStatRow + .quickStatRow {
  border-top: 1px solid #F2F4F6;
}

.quickStatLabel {
  font-size: 13px;
  color: var(--color-text-body);
}

.quickStatValue {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text-dark);
}

@media (max-width: 1000px) {
  .formSection {
    grid-template-columns: 1fr;
  }

  .statsGrid {
    grid-template-columns: repeat(2, 1fr);
  }

  .activityChart {
    grid-column: span 2;
  }
}
      `}</style>
    </>
  );
}