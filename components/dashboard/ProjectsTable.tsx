import { Project } from "@/types/project";
import Badge from "@/components/ui/Badge";
import { PHASE_COLORS, PHASE_LABELS, STATUS_COLORS } from "@/types/constants";

interface ProjectsTableProps {
  projects: Project[];
  onViewAll?: () => void;
}

export default function ProjectsTable({ projects, onViewAll }: ProjectsTableProps) {
  return (
    <>
    <div className="wrapper">
      <div className="header">
        <h3 className="title">Projets récents organisation</h3>
        <span className="viewAll" onClick={onViewAll}>
          Voir tout
        </span>
      </div>

      <div className="table">
        {/* Head */}
        <div className="tableHead">
          <div className="tableRow">
            <div className="tableHeadCell">Nom du Projet</div>
            <div className="tableHeadCell">Phase</div>
            <div className="tableHeadCell">Modifié</div>
            <div className="tableHeadCell">Fichiers</div>
          </div>
        </div>

        {/* Body */}
        {projects.map((project) => (
          <div key={project.id} className="tableRow">
            <div className={`tableCell projectName`}>
              <div className='dot' style={{ backgroundColor: STATUS_COLORS[project.status] }} />;
              <span className="projectNameText">{project.name}</span>
            </div>
            <div className="tableCell">
              <Badge
                label={PHASE_LABELS[project.phase]}
                bgColor={PHASE_COLORS[project.phase].bg}
                textColor={PHASE_COLORS[project.phase].text}
              />
            </div>
            <div className="tableCell">
              <span className="filesText">{project.filesCount}</span>
            </div>
          </div>
        ))}
      </div>
    </div>

    <style jsx>{`
        .wrapper {
        display: flex;
        flex-direction: column;
        gap: 24px;
        }

        .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        }

        .title {
        color: var(--color-primary);
        font-size: 20px;
        font-family: var(--font-lexend);
        font-weight: 600;
        line-height: 28px;
        }

        .viewAll {
        color: #00366B;
        font-size: 12px;
        font-family: var(--font-lexend);
        font-weight: 400;
        line-height: 20px;
        cursor: pointer;
        transition: text-decoration var(--transition-fast);
        }

        .viewAll:hover {
        text-decoration: underline;
        }

        /* Table */
        .table {
        width: 100%;
        background: #FFFFFF;
        border-radius: 8px;
        box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.05);
        overflow: hidden;
        }

        .tableHead {
        background: #F2F4F6;
        }

        .tableRow {
        display: grid;
        grid-template-columns: 2fr 1fr 1fr 0.5fr;
        align-items: center;
        padding: 0 24px;
        }

        .tableRow + .tableRow {
        border-top: 1px solid #F2F4F6;
        }

        .tableHeadCell {
        padding: 16px 0;
        color: #424750;
        font-size: 10px;
        font-family: var(--font-lexend);
        font-weight: 700;
        letter-spacing: 1px;
        text-transform: uppercase;
        }

        .tableHeadCell:nth-child(3) {
        text-align: center;
        }

        .tableHeadCell:nth-child(4) {
        text-align: right;
        }

        .tableCell {
        padding: 16px 0;
        }

        .tableCell:nth-child(3) {
        text-align: center;
        }

        .tableCell:nth-child(4) {
        text-align: right;
        }

        /* Project Name Cell */
        .projectName {
        display: flex;
        align-items: center;
        gap: 12px;
        }

        .projectNameText {
        color: #191C1E;
        font-size: 16px;
        font-family: var(--font-lexend);
        font-weight: 500;
        }

        /* Modified Cell */
        .modifiedText {
        color: #424750;
        font-size: 14px;
        font-family: var(--font-lexend);
        font-weight: 400;
        line-height: 20px;
        }

        /* Files Cell */
        .filesText {
        color: #191C1E;
        font-size: 16px;
        font-family: var(--font-lexend);
        font-weight: 500;
        }

        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
        }
      `}</style>
    </>
  );
}