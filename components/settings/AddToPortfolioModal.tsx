"use client";

import { useState, useRef } from "react";
import {
  Upload, X, Check, Image, ArrowRight,
  ArrowLeft, Eye, Building2, Plus, ExternalLink,
} from "lucide-react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";

interface ProjectForPortfolio {
  id: string;
  name: string;
  phase: string;
  cover?: string;
  description: string;
}

interface AddToPortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: ProjectForPortfolio;
}

export default function AddToPortfolioModal({
  isOpen, onClose, project,
}: AddToPortfolioModalProps) {
  const [step, setStep] = useState(1);
  const [coverImage, setCoverImage] = useState(project.cover || "");
  const [title, setTitle] = useState(project.name);
  const [description, setDescription] = useState(project.description);
  const [tags, setTags] = useState<string[]>(["Architecture", "BTP"]);
  const [tagInput, setTagInput] = useState("");
  const [software, setSoftware] = useState("");
  const [discipline, setDiscipline] = useState("");
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const coverRef = useRef<HTMLInputElement>(null);
  const galleryRef = useRef<HTMLInputElement>(null);

  const handleCoverSelect = () => {
    setCoverImage("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800");
  };

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const addGalleryImage = () => {
    setGalleryImages([
      ...galleryImages,
      `https://picsum.photos/400/300?random=${Date.now()}`,
    ]);
  };

  const removeGalleryImage = (index: number) => {
    setGalleryImages(galleryImages.filter((_, i) => i !== index));
  };

  const handlePublish = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setLoading(false);
    setDone(true);
  };

  const handleClose = () => {
    setStep(1);
    setDone(false);
    onClose();
  };

  const totalSteps = 3;

  const getFooter = () => {
    if (done) {
      return (
        <Button onClick={handleClose}>Fermer</Button>
      );
    }

    return (
      <>
        {step > 1 && (
          <Button variant="outline" onClick={() => setStep(step - 1)}>
            <ArrowLeft size={14} /> Précédent
          </Button>
        )}
        <div style={{ flex: 1 }} />
        {step < totalSteps ? (
          <Button onClick={() => setStep(step + 1)}>
            Suivant <ArrowRight size={14} />
          </Button>
        ) : (
          <Button onClick={handlePublish} loading={loading}>
            Publier sur le portfolio
          </Button>
        )}
      </>
    );
  };

  return (
    <>
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={done ? "" : "Ajouter au portfolio"}
      size="large"
      footer={getFooter()}
    >
      {done ? (
        <div className={"successMessage"}>
          <div className={"successIcon"}>
            <Check size={32} />
          </div>
          <h3 className={"successTitle"}>
            Projet ajouté au portfolio !
          </h3>
          <p className={"successDesc"}>
            &quot;{title}&quot; est maintenant visible sur votre portfolio public.
          </p>
        </div>
      ) : (
        <div className={"wrapper"}>
          {/* Steps */}
          <div className={"steps"}>
            {[
              { num: 1, label: "Couverture" },
              { num: 2, label: "Informations" },
              { num: 3, label: "Aperçu" },
            ].map((s, i) => (
              <div key={s.num} style={{ display: "flex", alignItems: "center", flex: i < 2 ? 1 : "none" }}>
                <div className={"step"}>
                  <div className={`stepDot ${
                    step > s.num ? "stepDotDone" :
                    step === s.num ? "stepDotActive" :
                    "stepDotInactive"
                  }`}>
                    {step > s.num ? <Check size={14} /> : s.num}
                  </div>
                  <span className={`stepLabel ${step === s.num ? "active" : ""}`}>
                    {s.label}
                  </span>
                </div>
                {i < 2 && (
                  <div className={`stepLine ${step > s.num ? "done" : ""}`} />
                )}
              </div>
            ))}
          </div>

          {/* Step 1: Cover */}
          {step === 1 && (
            <div className={"coverSection"}>
              <div className={"field"}>
                <label className={"fieldLabel"}>
                  Image de couverture principale
                </label>
                <div
                  className={"coverDropzone"}
                  onClick={() => {
                    if (!coverImage) handleCoverSelect();
                  }}
                >
                  {coverImage ? (
                    <>
                      <img src={coverImage} alt="Cover" className={"coverPreview"} />
                      <button
                        className={"coverOverlayBtn"}
                        onClick={(e) => {
                          e.stopPropagation();
                          setCoverImage("");
                        }}
                      >
                        Changer
                      </button>
                    </>
                  ) : (
                    <>
                      <div className={"coverDropzoneIcon"}>
                        <Upload size={22} />
                      </div>
                      <p className={"coverDropzoneText"}>
                        Glissez une image ou <span>parcourir</span>
                      </p>
                      <p className={"coverDropzoneSub"}>
                        Recommandé : 1344 × 716px • JPG ou PNG
                      </p>
                    </>
                  )}
                </div>
              </div>

              <div className={"gallerySection"}>
                <label className={"fieldLabel"}>
                  Galerie d&apos;images (optionnel)
                </label>
                <div className={"galleryGrid"}>
                  {galleryImages.map((img, i) => (
                    <div key={i} className={"galleryItem"}>
                      <img src={img} alt="" className={"galleryImage"} />
                      <button
                        className={"galleryRemove"}
                        onClick={() => removeGalleryImage(i)}
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                  <div className={"galleryAdd"} onClick={addGalleryImage}>
                    <Plus size={20} />
                    <span>Ajouter</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Info */}
          {step === 2 && (
            <div className={"infoSection"}>
              <div className={"field"}>
                <label className={"fieldLabel"}>Titre du projet</label>
                <div className={"fieldInputWrapper"}>
                  <input
                    className={"fieldInput"}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Nom affiché sur le portfolio"
                  />
                </div>
              </div>

              <div className={"field"}>
                <label className={"fieldLabel"}>Description</label>
                <div className={"fieldTextareaWrapper"}>
                  <textarea
                    className={"fieldTextarea"}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Décrivez le projet, le contexte, les défis techniques..."
                  />
                </div>
                <span className={"fieldHint"}>
                  Cette description sera visible publiquement.
                </span>
              </div>

              <div className={"field"}>
                <label className={"fieldLabel"}>Logiciels utilisés</label>
                <div className={"fieldInputWrapper"}>
                  <input
                    className={"fieldInput"}
                    value={software}
                    onChange={(e) => setSoftware(e.target.value)}
                    placeholder="Ex: Revit, Rhino, AutoCAD..."
                  />
                </div>
              </div>

              <div className={"field"}>
                <label className={"fieldLabel"}>Discipline</label>
                <div className={"fieldInputWrapper"}>
                  <input
                    className={"fieldInput"}
                    value={discipline}
                    onChange={(e) => setDiscipline(e.target.value)}
                    placeholder="Ex: Architecture, Génie Civil..."
                  />
                </div>
              </div>

              <div className={"field"}>
                <label className={"fieldLabel"}>Tags</label>
                <div className={"tagsWrapper"}>
                  {tags.map((tag) => (
                    <span key={tag} className={"tag"}>
                      #{tag}
                      <span
                        className={"tagRemove"}
                        onClick={() => removeTag(tag)}
                      >
                        <X size={12} />
                      </span>
                    </span>
                  ))}
                  <input
                    className={"tagInput"}
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") { e.preventDefault(); addTag(); }
                    }}
                    placeholder="Ajouter un tag..."
                  />
                </div>
                <span className={"fieldHint"}>Appuyez sur Entrée pour ajouter</span>
              </div>
            </div>
          )}

          {/* Step 3: Preview */}
          {step === 3 && (
            <div className={"previewSection"}>
              <p style={{ fontSize: 13, color: "#888", marginBottom: 4 }}>
                Voici comment votre projet apparaîtra sur votre portfolio :
              </p>

              <div className={"previewCard"}>
                {coverImage ? (
                  <img src={coverImage} alt="" className={"previewCover"} />
                ) : (
                  <div className={"previewCoverPlaceholder"}>
                    <Building2 size={40} />
                  </div>
                )}
                <div className={"previewBody"}>
                  <h3 className={"previewTitle"}>{title || "Sans titre"}</h3>
                  <p className={"previewDesc"}>
                    {description || "Aucune description"}
                  </p>
                  {tags.length > 0 && (
                    <div className={"previewTags"}>
                      {tags.map((tag) => (
                        <span key={tag} className={"previewTag"}>#{tag}</span>
                      ))}
                    </div>
                  )}
                  <div className={"previewMeta"}>
                    <div className={"previewMetaLeft"}>
                      {software && (
                        <span className={"previewBadge"}>
                          {software.split(",")[0].trim().toUpperCase()}
                        </span>
                      )}
                    </div>
                    <span className={"previewLink"}>
                      VIEW PROJECT <ExternalLink size={10} />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </Modal>

    <style jsx>{`
.wrapper {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* Steps indicator */
.steps {
  display: flex;
  align-items: center;
  gap: 0;
  padding: 0 20px;
}

.step {
  display: flex;
  align-items: center;
  gap: 8px;
}

.stepDot {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 700;
  transition: all var(--transition-fast);
}

.stepDotActive {
  background: var(--color-primary-deep);
  color: white;
}

.stepDotDone {
  background: #D1FAE5;
  color: #064E3B;
}

.stepDotInactive {
  background: #E0E3E5;
  color: #888;
}

.stepLabel {
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-body);
}

.stepLabel.active {
  color: var(--color-primary-deep);
  font-weight: 600;
}

.stepLine {
  flex: 1;
  height: 2px;
  background: #E0E3E5;
  margin: 0 12px;
}

.stepLine.done {
  background: var(--color-primary-deep);
}

/* Step 1 : Cover */
.coverSection {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.coverDropzone {
  position: relative;
  height: 240px;
  border: 2px dashed #C3C6D1;
  border-radius: var(--radius-lg);
  background: #FAFBFF;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  cursor: pointer;
  transition: all var(--transition-fast);
  overflow: hidden;
}

.coverDropzone:hover {
  border-color: var(--color-primary);
  background: var(--color-primary-bg);
}

.coverDropzoneIcon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary-bg);
  border-radius: var(--radius-xl);
  color: var(--color-primary);
}

.coverDropzoneText {
  font-size: 14px;
  color: var(--color-text-body);
  text-align: center;
}

.coverDropzoneText span {
  color: var(--color-primary);
  font-weight: 600;
}

.coverDropzoneSub {
  font-size: 11px;
  color: #888;
}

.coverPreview {
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: absolute;
  inset: 0;
}

.coverOverlayBtn {
  position: absolute;
  bottom: 12px;
  right: 12px;
  padding: 6px 14px;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  border-radius: var(--radius-md);
  font-size: 12px;
  font-weight: 600;
  z-index: 2;
  cursor: pointer;
  transition: background var(--transition-fast);
}

.coverOverlayBtn:hover {
  background: rgba(0, 0, 0, 0.8);
}

/* Step 2 : Info */
.infoSection {
  display: flex;
  flex-direction: column;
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

.fieldInputWrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 15.5px 20px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: border-color var(--transition-fast);
}

.fieldInputWrapper:focus-within {
  border: 2px solid var(--color-primary-light);
  padding: 14.5px 19px;
}

.fieldInput {
  flex: 1;
  color: var(--color-text-dark);
  font-family: var(--font-lexend);
  font-weight: 300;
  font-size: 16px;
  line-height: 25px;
}

.fieldInput::placeholder {
  color: var(--color-border);
}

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
  color: #888;
}

/* Tags input */
.tagsWrapper {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  min-height: 48px;
  align-items: center;
}

.tagsWrapper:focus-within {
  border: 2px solid var(--color-primary-light);
  padding: 11px 15px;
}

.tag {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 3px 10px;
  background: var(--color-primary-bg);
  border-radius: var(--radius-md);
  font-size: 12px;
  font-weight: 500;
  color: var(--color-primary-deep);
}

.tagRemove {
  display: flex;
  align-items: center;
  cursor: pointer;
  color: var(--color-primary);
  opacity: 0.6;
}

.tagRemove:hover {
  opacity: 1;
}

.tagInput {
  flex: 1;
  min-width: 120px;
  font-size: 14px;
  font-family: var(--font-lexend);
  color: var(--color-text-dark);
}

.tagInput::placeholder {
  color: #A1A1AA;
}

/* Images gallery upload */
.gallerySection {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.galleryGrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.galleryItem {
  position: relative;
  height: 120px;
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.galleryImage {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.galleryRemove {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  color: white;
  cursor: pointer;
  font-size: 12px;
}

.galleryRemove:hover {
  background: var(--color-error);
}

.galleryAdd {
  height: 120px;
  border: 2px dashed #C3C6D1;
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  cursor: pointer;
  color: #888;
  font-size: 11px;
  transition: all var(--transition-fast);
}

.galleryAdd:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
  background: var(--color-primary-bg);
}

/* Step 3: Preview */
.previewSection {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.previewCard {
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.06);
}

.previewCover {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.previewCoverPlaceholder {
  width: 100%;
  height: 200px;
  background: linear-gradient(135deg, #D5E4F7, #EBF1FF);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary);
  opacity: 0.4;
}

.previewBody {
  padding: 20px;
  background: white;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.previewTitle {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text-dark);
}

.previewDesc {
  font-size: 13px;
  color: var(--color-text-body);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.previewTags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding-top: 4px;
}

.previewTag {
  font-size: 11px;
  color: rgba(0, 54, 107, 0.7);
}

.previewMeta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid rgba(195, 198, 209, 0.1);
  margin-top: 4px;
}

.previewMetaLeft {
  display: flex;
  align-items: center;
  gap: 8px;
}

.previewBadge {
  padding: 2px 8px;
  background: rgba(0, 54, 107, 0.05);
  border-radius: 2px;
  font-size: 11px;
  font-weight: 900;
  color: var(--color-primary-deep);
}

.previewLink {
  font-size: 12px;
  font-weight: 700;
  color: var(--color-primary-deep);
  display: flex;
  align-items: center;
  gap: 4px;
}

.successMessage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 32px;
  text-align: center;
}

.successIcon {
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #D1FAE5;
  border-radius: 50%;
  color: #064E3B;
}

.successTitle {
  font-size: 18px;
  font-weight: 600;
  color: var(--color-text-dark);
}

.successDesc {
  font-size: 13px;
  color: var(--color-text-body);
}
      `}</style>
    </>
  );
}