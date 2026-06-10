import {
  FolderOpen,
  Upload,
  HardDrive,
  Users,
} from "lucide-react";
import AvatarGroup from "../ui/AvatarGroup";

interface StatCardProps {
  label: string;
  value: number;
  type: "projects" | "files" | "storage" | "collaborators";
  storageUsed?: number;
  storageTotal?: number;
  collaborators?: { name: string; src?: string }[];
}

const icons = {
  projects: <FolderOpen size={18} />,
  files: <Upload size={20} />,
  storage: <HardDrive size={16} />,
  collaborators: <Users size={16} />,
};

export default function StatCard({
  label,
  value,
  type,
  storageUsed,
  storageTotal,
  collaborators,
}: StatCardProps) {
  return (
    <>
    <div className="card">
      <div className="header">
        <span className="label">{label}</span>
        <div className="icon">{icons[type]}</div>
      </div>

      {/* Standard number */}
      {type === "projects" || type === "files" ? (
        <div className="value">{value}</div>
      ) : null}

      {/* Storage */}
      {type === "storage" && storageUsed !== undefined && storageTotal !== undefined && (
        <div className="storageInfo">
          <div className="storageRow">
            <span className="storageText">
              {storageUsed}GB / {storageTotal}GB
            </span>
            <span className="storagePercent">
              {Math.round((storageUsed / storageTotal) * 100)}%
            </span>
          </div>
          <div className="storageBar">
            <div
              className="storageBarFill"
              style={{ width: `${(storageUsed / storageTotal) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Collaborators */}
      {type === "collaborators" && collaborators && (
        <div className="collaboratorsRow">
          <span className="value valueBold">{value}</span>
          <AvatarGroup avatars={collaborators} max={3} />
        </div>
      )}
    </div>

    <style jsx>{`
        .card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 18px;
          padding: 24px;
          background: #FFFFFF;
          border: 1px solid transparent;
          border-radius: 8px;
          box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.05);
        }

        .header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }

        .label {
          color: #424750;
          font-size: 14px;
          font-family: var(--font-lexend);
          font-weight: 500;
          line-height: 20px;
        }

        .icon {
          display: flex;
          align-items: center;
          color: #888888;
        }

        .value {
          color: #191C1E;
          font-size: 30px;
          font-family: var(--font-lexend);
          font-weight: 400;
          line-height: 36px;
        }

        .valueBold {
          font-weight: 700;
        }

        /* Storage specific */
        .storageInfo {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .storageRow {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .storageText {
          color: #191C1E;
          font-size: 12px;
          font-family: var(--font-lexend);
          font-weight: 400;
          line-height: 16px;
        }

        .storagePercent {
          color: #191C1E;
          font-size: 12px;
          font-family: var(--font-lexend);
          font-weight: 700;
          line-height: 16px;
        }

        .storageBar {
          width: 100%;
          height: 6px;
          background: #E2E8F0;
          border-radius: 3px;
          overflow: hidden;
        }

        .storageBarFill {
          height: 100%;
          background: var(--color-primary);
          border-radius: 3px;
          transition: width var(--transition-slow);
        }

        /* Collaborators specific */
        .collaboratorsRow {
          display: flex;
          align-items: center;
          gap: 16px;
        }
      `}</style>
    </>
  );
}