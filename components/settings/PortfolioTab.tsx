"use client";

import { useState } from "react";
import {
  ExternalLink, Copy, Image, Check, Building2, Upload,
  Plus,
  Eye,
} from "lucide-react";
import AddToPortfolioModal from "./AddToPortfolioModal";


interface PortfolioProject {
  id: string;
  name: string;
  phase: string;
  cover?: string;
  description: string;
  inPortfolio: boolean;
  status: "active" | "completed";
  views?: number;
  software?: string;
}

const mockProjects: PortfolioProject[] = [
  { id: "1", name: "Résidence Horizon - Bloc A", phase: "PRO", cover: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400", description: "Construction d'un ensemble résidentiel de 45 logements avec parking souterrain.", inPortfolio: true, status: "active", views: 1240, software: "Revit" },
  { id: "2", name: "Centre Culturel Luma", phase: "EXE", cover: "https://images.unsplash.com/photo-1555636222-cae831e670b3?w=400", description: "Réhabilitation d'un ancien entrepôt industriel en centre d'art contemporain.", inPortfolio: true, status: "active", views: 856, software: "Rhino" },
  { id: "3", name: "Villa Séquoia", phase: "APS", cover: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400", description: "Conception d'une villa bioclimatique à structure bois.", inPortfolio: false, status: "active" },
  { id: "4", name: "Passerelle des Arts", phase: "APD", cover: "https://images.unsplash.com/photo-1545893835-abaa50cbe628?w=400", description: "Étude structurelle pour le franchissement piéton d'un axe routier.", inPortfolio: true, status: "completed", views: 2105, software: "DWG" },
  { id: "5", name: "Tour Lumina", phase: "EXE", cover: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400", description: "Réaménagement structurel du bloc résidentiel nord.", inPortfolio: false, status: "active" },
  { id: "6", name: "Parking Centre-Ville", phase: "DET", description: "Conception d'un parking de 500 places.", inPortfolio: false, status: "completed" },
];

export default function PortfolioTab() {
  const [enabled, setEnabled] = useState(true);
  const [slug, setSlug] = useState("jmvallet_arch");
  const [copied, setCopied] = useState(false);
  const [projects, setProjects] = useState(mockProjects);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const inPortfolio = projects.filter((p) => p.inPortfolio);
  const notInPortfolio = projects.filter((p) => !p.inPortfolio);

  const handleCopy = () => {
    navigator.clipboard.writeText(`https://architlab.io/${slug}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRemoveFromPortfolio = (id: string) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, inPortfolio: false } : p))
    );
  };

  const handleAddClick = (project: PortfolioProject) => {
    setSelectedProject(project);
    setAddModalOpen(true);
  };

  const handleModalClose = () => {
    if (selectedProject) {
      setProjects((prev) =>
        prev.map((p) => (p.id === selectedProject.id ? { ...p, inPortfolio: true } : p))
      );
    }
    setAddModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <>
<div className={"wrapper"}>
      {/* Header */}
      <div className={"header"}>
        <div className={"headerLeft"}>
          <h2 className={"headerTitle"}>Portfolio public</h2>
          <p className={"headerDesc"}>
            Configurez quels projets sont visibles pour les clients potentiels.
          </p>
        </div>
        <button className={"viewBtn"}>
          Voir mon portfolio <ExternalLink size={14} />
        </button>
      </div>

      {/* Toggle */}
      <div className={"toggleBar"}>
        <div className={"toggleLeft"}>
          <span className={"toggleLabel"}>Activer le portfolio public</span>
          <span className={"toggleDesc"}>Votre profil sera accessible via un lien public</span>
        </div>
        <div
          className={`toggle ${enabled ? "on" : "off"}`}
          onClick={() => setEnabled(!enabled)}
        >
          <div className={`toggleKnob ${enabled ? "on" : "off"}`} />
        </div>
      </div>

      {enabled && (
        <>
          {/* URL */}
          <div className={"urlCard"}>
            <span className={"urlLabel"}>URL du portfolio</span>
            <div className={"urlRow"}>
              <span className={"urlPrefix"}>architlab.io/</span>
              <input className={"urlInput"} value={slug} onChange={(e) => setSlug(e.target.value)} />
              <button className={"urlCopy"} onClick={handleCopy}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>
          </div>

          {/* Portfolio Projects */}
          <div className={"section"}>
            <div className={"sectionHeader"}>
              <h3 className={"sectionTitle"}>
                Projets dans le portfolio
                <span className={"sectionCount"}>{inPortfolio.length}</span>
              </h3>
            </div>

            {inPortfolio.length > 0 ? (
              <div className={"projectGrid"}>
                {inPortfolio.map((project) => (
                  <div key={project.id} className={"card"}>
                    <div className={"cardCover"}>
                      {project.cover ? (
                        <img src={project.cover} alt={project.name} className={"cardImage"} />
                      ) : (
                        <div className={"cardPlaceholder"}><Building2 size={28} /></div>
                      )}
                      <div className={"cardBadge"}>
                        <Eye size={10} /> {project.views?.toLocaleString() || 0}
                      </div>

                      {/* Hover overlay */}
                      <div className={"cardHover"}>
                        <button className={"cardHoverBtn"}>
                          <Eye size={14} /> Voir détail
                        </button>
                        <button
                          className={"cardHoverBtnDanger"}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveFromPortfolio(project.id);
                          }}
                        >
                          Retirer du portfolio
                        </button>
                      </div>
                    </div>
                    <div className={"cardBody"}>
                      <div className={"cardTitleRow"}>
                        <span className={"cardTitle"}>{project.name}</span>
                        {project.software && (
                          <span className={"cardSoftware"}>{project.software}</span>
                        )}
                      </div>
                      <p className={"cardDesc"}>{project.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className={"emptyState"}>
                <Building2 size={32} color="#C3C6D1" />
                <p>Aucun projet dans votre portfolio. Ajoutez-en un ci-dessous.</p>
              </div>
            )}
          </div>

          {/* Available Projects */}
          <div className={"section"}>
            <div className={"sectionHeader"}>
              <h3 className={"sectionTitle"}>
                Projets disponibles
                <span className={"sectionCount"}>{notInPortfolio.length}</span>
              </h3>
            </div>

            <div className={"projectGrid"}>
              {notInPortfolio.map((project) => (
                <div key={project.id} className={`card cardAvailable`}>
                  <div className={"cardCover"}>
                    {project.cover ? (
                      <img src={project.cover} alt={project.name} className={"cardImage"} />
                    ) : (
                      <div className={"cardPlaceholder"}><Building2 size={28} /></div>
                    )}
                    <div className={"cardPhaseBadge"}>PHASE {project.phase}</div>

                    {/* Hover overlay */}
                    <div className={"cardHover"}>
                      <button className={"cardHoverBtn"}>
                        <Eye size={14} /> Voir détail
                      </button>
                      <button
                        className={"cardHoverBtnPrimary"}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddClick(project);
                        }}
                      >
                        <Plus size={14} /> Ajouter au portfolio
                      </button>
                    </div>
                  </div>
                  <div className={"cardBody"}>
                    <span className={"cardTitle"}>{project.name}</span>
                    <p className={"cardDesc"}>{project.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Add to Portfolio Modal */}
      {selectedProject && (
        <AddToPortfolioModal
          isOpen={addModalOpen}
          onClose={handleModalClose}
          project={selectedProject}
        />
      )}
    </div>

    <style jsx>{`
.wrapper {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

/* Header */
.header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
}

.headerLeft {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.headerTitle {
  color: var(--color-primary-deep);
  font-size: 22px;
  font-weight: 500;
}

.headerDesc {
  color: var(--color-text-body);
  font-size: 14px;
}

.headerRight {
  display: flex;
  align-items: center;
  gap: 8px;
}

.viewPortfolioBtn {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 700;
  color: var(--color-primary-deep);
  cursor: pointer;
  transition: opacity var(--transition-fast);
}

.viewPortfolioBtn:hover {
  opacity: 0.7;
}

/* Toggle Bar */
.toggleBar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  background: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.toggleLeft {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.toggleLabel {
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text-dark);
}

.toggleDesc {
  font-size: 12px;
  color: var(--color-text-body);
}

.toggleSwitch {
  width: 44px;
  height: 24px;
  border-radius: 100px;
  position: relative;
  cursor: pointer;
  transition: background var(--transition-fast);
}

.toggleSwitch.on {
  background: var(--color-primary-deep);
}

.toggleSwitch.off {
  background: #C4C7CA;
}

.toggleKnob {
  width: 20px;
  height: 20px;
  background: white;
  border-radius: 50%;
  position: absolute;
  top: 2px;
  transition: left var(--transition-fast);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}

.toggleKnob.on {
  left: 22px;
}

.toggleKnob.off {
  left: 2px;
}

/* Portfolio URL */
.urlSection {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px 24px;
  background: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.urlLabel {
  font-size: 11px;
  font-weight: 700;
  color: rgba(66, 71, 80, 0.6);
  letter-spacing: 1px;
  text-transform: uppercase;
}

.urlRow {
  display: flex;
  align-items: center;
  gap: 8px;
}

.urlPrefix {
  font-size: 14px;
  color: var(--color-text-body);
  white-space: nowrap;
}

.urlInput {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: 14px;
  font-family: var(--font-lexend);
  font-weight: 500;
  color: var(--color-primary-deep);
}

.urlInput:focus {
  outline: none;
  border-color: var(--color-primary);
}

.urlCopyBtn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-md);
  background: var(--color-bg-hover);
  color: var(--color-text-body);
  transition: all var(--transition-fast);
  flex-shrink: 0;
}

.urlCopyBtn:hover {
  background: var(--color-primary-bg);
  color: var(--color-primary);
}

/* Cover section */
.coverSection {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  background: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.coverSectionTitle {
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text-dark);
}

.coverUpload {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 40px;
  border: 2px dashed #C3C6D1;
  border-radius: var(--radius-lg);
  background: #FAFBFF;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.coverUpload:hover {
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
}

.coverUploadIcon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary-bg);
  border-radius: var(--radius-xl);
  color: var(--color-primary);
}

.coverUploadText {
  font-size: 13px;
  color: var(--color-text-body);
  text-align: center;
}

.coverUploadText span {
  color: var(--color-primary);
  font-weight: 600;
}

.coverPreview {
  position: relative;
  height: 180px;
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.coverImage {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.coverOverlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(0, 0, 0, 0.4), transparent);
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  padding: 12px;
}

.coverChangeBtn {
  padding: 6px 14px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: var(--radius-md);
  font-size: 12px;
  font-weight: 600;
  color: var(--color-text-dark);
  cursor: pointer;
  transition: background var(--transition-fast);
}

.coverChangeBtn:hover {
  background: white;
}

/* Bio portfolio */
.bioSection {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 24px;
  background: var(--color-white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.bioTextarea {
  width: 100%;
  min-height: 80px;
  padding: 12px 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: 14px;
  font-family: var(--font-lexend);
  color: var(--color-text-dark);
  resize: vertical;
  line-height: 1.5;
}

.bioTextarea:focus {
  outline: none;
  border-color: var(--color-primary);
}

.bioHint {
  font-size: 11px;
  color: rgba(66, 71, 80, 0.6);
}

/* Projects Section */
.projectsSection {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.projectsSectionHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.projectsSectionTitle {
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text-dark);
}

.projectsCount {
  font-size: 12px;
  color: var(--color-text-body);
  padding: 3px 10px;
  background: var(--color-bg-hover);
  border-radius: 10px;
}

/* Project toggle card — Behance style */
.projectGrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.projectToggleCard {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--color-white);
  border: 2px solid transparent;
  transition: all var(--transition-fast);
  cursor: pointer;
}

.projectToggleCard:hover {
  box-shadow: var(--shadow-md);
}

.projectToggleCard.enabled {
  border-color: var(--color-primary);
}

.projectToggleCard.disabled {
  opacity: 0.5;
}

.projectToggleCover {
  width: 100%;
  height: 140px;
  object-fit: cover;
}

.projectToggleCoverPlaceholder {
  width: 100%;
  height: 140px;
  background: linear-gradient(135deg, #D5E4F7, #EBF1FF);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary);
  opacity: 0.4;
}

.projectToggleOverlay {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 2;
}

.projectToggleCheck {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-fast);
}

.projectToggleCheck.on {
  background: var(--color-primary);
  color: white;
}

.projectToggleCheck.off {
  background: rgba(255, 255, 255, 0.9);
  border: 1.5px solid #C3C6D1;
  color: transparent;
}

.projectToggleInfo {
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.projectToggleName {
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-dark);
}

.projectTogglePhase {
  font-size: 10px;
  font-weight: 700;
  color: var(--color-primary-deep);
  letter-spacing: 0.5px;
}

.projectToggleStatus {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 2px;
}

.projectToggleStatusDot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.projectToggleStatusLabel {
  font-size: 10px;
  color: var(--color-text-body);
}

/* Save */
.saveRow {
  display: flex;
  justify-content: flex-end;
  padding-top: 8px;
}

.saveBtn {
  padding: 14px 36px;
  background: var(--color-primary-deep);
  color: white;
  border-radius: var(--radius-lg);
  font-size: 15px;
  font-weight: 700;
  transition: background var(--transition-fast);
}

.saveBtn:hover {
  background: var(--color-primary);
}

@media (max-width: 900px) {
  .projectGrid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* ================================
   CARDS WITH HOVER ACTIONS
   ================================ */
.card {
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--color-white);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
  transition: all var(--transition-fast);
}

.card:hover {
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
}

.cardAvailable {
  opacity: 0.85;
}

.cardAvailable:hover {
  opacity: 1;
}

.cardCover {
  position: relative;
  height: 180px;
  overflow: hidden;
}

.cardImage {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cardPlaceholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #D5E4F7, #EBF1FF);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary);
  opacity: 0.4;
}

.cardBadge {
  position: absolute;
  top: 10px;
  right: 10px;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 3px 10px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 12px;
  font-size: 11px;
  font-weight: 700;
  color: var(--color-text-dark);
}

.cardPhaseBadge {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 3px 10px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 2px;
  font-size: 10px;
  font-weight: 700;
  color: var(--color-primary-deep);
  letter-spacing: 0.5px;
}

/* Hover overlay */
.cardHover {
  position: absolute;
  inset: 0;
  background: rgba(0, 27, 60, 0.7);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  opacity: 0;
  transition: opacity var(--transition-fast);
}

.card:hover .cardHover {
  opacity: 1;
}

.cardHoverBtn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 20px;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: var(--radius-md);
  color: white;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background var(--transition-fast);
  width: 200px;
  justify-content: center;
}

.cardHoverBtn:hover {
  background: rgba(255, 255, 255, 0.25);
}

.cardHoverBtnPrimary {
  composes: cardHoverBtn;
  background: var(--color-primary);
  border-color: var(--color-primary);
  font-weight: 600;
}

.cardHoverBtnPrimary:hover {
  background: var(--color-primary-deep);
}

.cardHoverBtnDanger {
  composes: cardHoverBtn;
  background: transparent;
  border-color: rgba(255, 100, 100, 0.5);
  color: #ff8a8a;
  font-size: 12px;
}

.cardHoverBtnDanger:hover {
  background: rgba(239, 68, 68, 0.3);
}

.cardBody {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.cardTitleRow {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.cardTitle {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-dark);
  line-height: 1.3;
}

.cardSoftware {
  padding: 2px 6px;
  background: rgba(0, 54, 107, 0.05);
  border-radius: 2px;
  font-size: 10px;
  font-weight: 900;
  color: var(--color-primary-deep);
  flex-shrink: 0;
}

.cardDesc {
  font-size: 12px;
  color: var(--color-text-body);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Section */
.section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sectionHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.sectionTitle {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text-dark);
  display: flex;
  align-items: center;
  gap: 8px;
}

.sectionCount {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 7px;
  background: var(--color-bg-hover);
  border-radius: 11px;
  font-size: 11px;
  font-weight: 600;
  color: var(--color-text-body);
}

.emptyState {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 48px;
  text-align: center;
  color: #888;
  font-size: 13px;
}
      `}</style>
    </>
  );
}