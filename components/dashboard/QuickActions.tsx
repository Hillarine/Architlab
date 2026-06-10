import { Briefcase, UserPlus } from "lucide-react";

interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

const defaultActions: QuickAction[] = [
  {
    id: "portfolio",
    title: "Créer mon portfolio",
    description: "Rendre mes travaux publics",
    icon: <Briefcase size={18} color="#1B4D89" />,
  },
  {
    id: "invite",
    title: "Inviter un membre",
    description: "Collaboration immédiate",
    icon: <UserPlus size={18} color="#1B4D89" />,
  },
];

interface QuickActionsProps {
  actions?: QuickAction[];
}

export default function QuickActions({ actions = defaultActions }: QuickActionsProps) {
  return (
    <>
    <div className="wrapper">
      <h3 className="title">Actions rapides</h3>

      <div className="grid">
        {actions.map((action) => (
          <div
            key={action.id}
            className="card"
            onClick={action.onClick}
          >
            <div className="cardIcon">{action.icon}</div>
            <div className="cardContent">
              <span className="cardTitle">{action.title}</span>
              <span className="cardDescription">
                {action.description}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>

    <style jsx>{`
        .wrapper {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .title {
          padding: 0 8px;
          color: #00366B;
          font-size: 18px;
          font-family: var(--font-lexend);
          font-weight: 400;
          line-height: 28px;
        }

        .grid {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
          background: #FFFFFF;
          border-bottom: 2px solid transparent;
          border-radius: 8px;
          box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.05);
          cursor: pointer;
          transition: border-color var(--transition-fast), transform var(--transition-fast);
        }

        .card:hover {
          border-bottom-color: var(--color-primary);
          transform: translateY(-1px);
        }

        .cardIcon {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-primary-bg);
          border-radius: 8px;
          flex-shrink: 0;
        }

        .cardContent {
          display: flex;
          flex-direction: column;
        }

        .cardTitle {
          color: #191C1E;
          font-size: 14px;
          font-family: var(--font-lexend);
          font-weight: 700;
          line-height: 20px;
        }

        .cardDescription {
          color: #424750;
          font-size: 10px;
          font-family: var(--font-lexend);
          font-weight: 400;
          line-height: 15px;
        }
      `}</style>
    </>
  );
}