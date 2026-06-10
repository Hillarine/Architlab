"use client";

import { MoreVertical, FileText, GitBranch, Building2 } from "lucide-react";
import { ProjectCardData } from "@/types/project";
import { VISIBILITY_OPTIONS } from "@/types/constants";

interface ProjectCardProps {
  project: ProjectCardData;
  onClick?: () => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  const visibilityConfig = VISIBILITY_OPTIONS.find(
    (v) => v.id === project.visibility
  );

  const displayedMembers = project.members.slice(0, 2);
  const remainingMembers = project.totalMembers - displayedMembers.length;

  return (
    <>
    <div className={"card"} onClick={onClick}>
      {/* Cover */}
      <div className={"coverWrapper"}>
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt={project.name}
            className={"coverImage"}
          />
        ) : (
          <div className={"coverPlaceholder"}>
            <Building2 size={48} className={"coverPlaceholderIcon"} />
          </div>
        )}

        {/* Badges */}
        <div className={"badges"}>
          <span className={"phaseBadge"}>
            PHASE {project.phase}
          </span>
          {visibilityConfig && (
            <span
              className={"visibilityBadge"}
              style={{
                backgroundColor: visibilityConfig.bgColor,
                color: visibilityConfig.textColor,
              }}
            >
              {visibilityConfig.label}
            </span>
          )}
        </div>

        {/* More Button */}
        <button
          className={"moreButton"}
          onClick={(e) => {
            e.stopPropagation();
            // TODO: Menu contextuel
          }}
        >
          <MoreVertical size={16} />
        </button>
      </div>

      {/* Content */}
      <div className={"content"}>
        <div className={"textSection"}>
          <h3 className={"projectName"}>{project.name}</h3>
          <p className={"projectDescription"}>{project.description}</p>
        </div>

        {/* Footer */}
        <div className={"footer"}>
          {/* Avatars */}
          <div className={"avatars"}>
            {displayedMembers.map((member) => (
              <img
                key={member.id}
                src={member.avatar || `https://ui-avatars.com/api/?name=${member.name}&size=28`}
                alt={member.name}
                className={"avatar"}
              />
            ))}
            {remainingMembers > 0 && (
              <div className={"avatarMore"}>
                <span className={"avatarMoreText"}>
                  +{remainingMembers}
                </span>
              </div>
            )}
          </div>

          {/* Stats */}
          <div className={"stats"}>
            <div className={"stat"}>
              <span className={"statIcon"}>
                <FileText size={12} />
              </span>
              <span className={"statValue"}>{project.filesCount}</span>
            </div>
            <div className={"stat"}>
              <span className={"statIcon"}>
                <GitBranch size={12} />
              </span>
              <span className={"statValue"}>{project.versionsCount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <style jsx>{`
        .card {
          display: flex;
          flex-direction: column;
          background: #FFFFFF;
          border: 1px solid rgba(195, 198, 209, 0.5);
          border-radius: 8px;
          padding: 12px;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
            
        .card:hover {
          border-color: var(--color-primary-light);
          box-shadow: 0 4px 12px rgba(27, 77, 137, 0.08);
          transform: translateY(-2px);
        }
            
        /* Cover Image */
        .coverWrapper {
          position: relative;
          height: 192px;
          border-radius: 8px;
          overflow: hidden;
        }
            
        .coverImage {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
            
        .coverPlaceholder {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #D5E4F7 0%, #EBF1FF 100%);
          display: flex;
          align-items: center;
          justify-content: center;
        }
            
        .coverPlaceholderIcon {
          color: var(--color-primary);
          opacity: 0.3;
        }
            
        /* Badges on cover */
        .badges {
          position: absolute;
          top: 16px;
          left: 16px;
          display: flex;
          gap: 8px;
        }
            
        .phaseBadge {
          padding: 4px 8px;
          background: rgba(255, 255, 255, 0.9);
          border-radius: 2px;
          color: #00366B;
          font-size: 10px;
          font-family: var(--font-lexend);
          font-weight: 700;
          line-height: 15px;
          letter-spacing: -0.5px;
        }
            
        .visibilityBadge {
          padding: 4px 8px;
          border-radius: 2px;
          font-size: 10px;
          font-family: var(--font-lexend);
          font-weight: 700;
          line-height: 15px;
          letter-spacing: -0.5px;
        }
            
        .moreButton {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0, 0, 0, 0.2);
          border-radius: 12px;
          color: #FFFFFF;
          cursor: pointer;
          transition: background var(--transition-fast);
        }
            
        .moreButton:hover {
          background: rgba(0, 0, 0, 0.4);
        }
            
        /* Content */
        .content {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 16px 12px;
        }
            
        .textSection {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
            
        .projectName {
          color: #00366B;
          font-size: 18px;
          font-family: var(--font-lexend);
          font-weight: 400;
          line-height: 28px;
        }
            
        .projectDescription {
          color: #424750;
          font-size: 14px;
          font-family: var(--font-lexend);
          font-weight: 400;
          line-height: 20px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
            
        /* Footer */
        .footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 16px;
          border-top: 1px solid #ECEEF0;
        }
            
        .avatars {
          display: flex;
          align-items: center;
        }
            
        .avatar {
          width: 28px;
          height: 28px;
          border-radius: 12px;
          object-fit: cover;
          box-shadow: 0 0 0 2px #FFFFFF;
          margin-left: -6px;
        }
            
        .avatar:first-child {
          margin-left: 0;
        }
            
        .avatarMore {
          width: 28px;
          height: 28px;
          border-radius: 12px;
          background: #E6E8EA;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-left: -6px;
          box-shadow: 0 0 0 2px #FFFFFF;
          position: relative;
        }
            
        .avatarMoreText {
          color: #191C1E;
          font-size: 10px;
          font-family: var(--font-lexend);
          font-weight: 700;
          line-height: 15px;
        }
            
        .stats {
          display: flex;
          align-items: center;
          gap: 16px;
        }
            
        .stat {
          display: flex;
          align-items: center;
          gap: 4px;
        }
            
        .statIcon {
          display: flex;
          align-items: center;
          color: #737781;
        }
            
        .statValue {
          color: #737781;
          font-size: 12px;
          font-family: var(--font-lexend);
          font-weight: 500;
          line-height: 16px;
        }
      `}</style>
    </>
  );
}