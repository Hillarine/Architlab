import { MessageSquare, Upload, Edit3 } from "lucide-react";
import { ActivityItem } from "@/types/project";

interface ActivityFeedProps {
  activities: ActivityItem[];
}

const activityIcons: Record<string, React.ReactNode> = {
  comment: <MessageSquare size={14} color="#424750" />,
  upload: <Upload size={14} color="white" />,
  edit: <Edit3 size={12} color="#1B4D89" />,
  create: <Upload size={14} color="white" />,
};

export default function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <>
    <div className="wrapper">
      <h3 className="title">Activité récente</h3>

      <div className="feed">
        {activities.map((activity, index) => (
          <div key={activity.id} className="item">
            <div
              className="itemIcon"
              style={{ backgroundColor: activity.iconBg }}
            >
              {activityIcons[activity.type]}
            </div>

            {index < activities.length - 1 && (
              <div className="itemLine" />
            )}

            <div className="itemContent">
              <p className="itemTitle">
                {activity.title}
                {activity.fileName && (
                  <>
                    <br />
                    <span className="itemHighlight">
                      {activity.fileName}
                    </span>
                  </>
                )}
              </p>
              <p className="itemMeta">
                {activity.timestamp} • {activity.projectName}
              </p>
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

        .feed {
          display: flex;
          flex-direction: column;
          gap: 27px;
          padding: 24px;
          background: #FFFFFF;
          border-radius: 8px;
          box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.05);
        }

        /* Activity Item */
        .item {
          display: flex;
          gap: 16px;
          position: relative;
        }

        .itemIcon {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          flex-shrink: 0;
        }

        .itemLine {
          position: absolute;
          left: 16px;
          top: 32px;
          bottom: -27px;
          width: 1px;
          background: rgba(195, 198, 209, 0.3);
        }

        .item:last-child .itemLine {
          display: none;
        }

        .itemContent {
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex: 1;
        }

        .itemTitle {
          color: #191C1E;
          font-size: 14px;
          font-family: var(--font-lexend);
          font-weight: 400;
          line-height: 20px;
        }

        .itemHighlight {
          font-weight: 600;
        }

        .itemMeta {
          color: #424750;
          font-size: 12px;
          font-family: var(--font-lexend);
          font-weight: 400;
          line-height: 16px;
        }
      `}</style>
    </>
  );
}