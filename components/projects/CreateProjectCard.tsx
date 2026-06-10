import { Plus } from "lucide-react";

interface CreateProjectCardProps {
  onClick: () => void;
}

export default function CreateProjectCard({ onClick }: CreateProjectCardProps) {
  return (
    <>
    <div className={"card"} onClick={onClick}>
      <div className={"icon"}>
        <Plus size={28} />
      </div>
      <div className={"textSection"}>
        <h3 className={"title"}>Créer un nouveau projet</h3>
        <p className={"subtitle"}>
          Démarrez une nouvelle
          <br />
          collaboration
        </p>
      </div>
    </div>

    <style jsx>{`
        .card {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 32px;
          border: 2px dashed rgba(195, 198, 209, 0.5);
          border-radius: 8px;
          cursor: pointer;
          transition: all var(--transition-fast);
          min-height: 380px;
        }

        .card:hover {
          border-color: var(--color-primary);
          background: rgba(27, 77, 137, 0.02);
        }

        .icon {
          width: 64px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #ECEEF0;
          border-radius: 12px;
          color: #424750;
          transition: all var(--transition-fast);
        }

        .card:hover .icon {
          background: var(--color-primary-bg);
          color: var(--color-primary);
        }

        .textSection {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding-top: 16px;
        }

        .title {
          color: #00366B;
          font-size: 16px;
          font-family: var(--font-lexend);
          font-weight: 700;
          line-height: 24px;
          text-align: center;
        }

        .subtitle {
          color: #424750;
          font-size: 14px;
          font-family: var(--font-lexend);
          font-weight: 400;
          line-height: 20px;
          text-align: center;
        }
      `}</style>
    </>
  );
}