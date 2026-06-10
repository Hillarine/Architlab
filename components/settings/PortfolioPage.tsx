"use client";

import {
  MapPin, Globe, Mail, Eye, ExternalLink, Star,
  FolderOpen, FileText, ArrowRight,
} from "lucide-react";

interface PortfolioPageProps {
  username: string;
}

const mockUser = {
  name: "Julian Moreau",
  handle: "@jmoreau_archit",
  bio: "Senior Architect & Structural Engineer specializing in sustainable BTP workflows. I develop open-source parametric components for high-rise residential projects. Exploring the intersection of BIM and digital fabrication.",
  location: "Lyon, France",
  website: "atelier-moreau.xyz",
  email: "j.moreau@architlab.pro",
  avatar: "https://i.pravatar.cc/160?img=15",
  publicProjects: 24,
  filesShared: 1200,
  memberSince: "January 14, 2023",
  badge: { level: "BTP Expert Level 4", desc: "Consistently delivering high-quality blueprints and technical documentation." },
};

const mockProjects = [
  { id: "1", title: "Sky-Garden Tower V2", software: "REVIT", description: "Complete structural BIM model for a 45-story residential tower with integrated vertical forest...", cover: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500", views: 1240, rating: 4.9 },
  { id: "2", title: "Timber Joint Parametrics", software: "RHINO", description: "A library of interlocking wood joints designed for robotic milling and sustainable assembly.", cover: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500", views: 856, rating: 5.0 },
  { id: "3", title: "Brutalist Shell Components", software: "DWG", description: "Ready-to-use concrete shell details for brutalist-inspired commercial infrastructure projects.", cover: "https://images.unsplash.com/photo-1545893835-abaa50cbe628?w=500", views: 2105, rating: 4.8 },
];

export default function PortfolioPage({ username }: PortfolioPageProps) {
  return (
    <>
    <div className={"wrapper"}>
      {/* Header */}
      <div className={"header"}>
        <div className={"headerMain"}>
          <div className={"headerDecor"} />
          <div className={"avatarWrapper"}>
            <img src={mockUser.avatar} alt={mockUser.name} className={"avatar"} />
          </div>
          <div className={"userInfo"}>
            <div>
              <h1 className={"userName"}>{mockUser.name}</h1>
              <p className={"userHandle"}>{mockUser.handle}</p>
            </div>
            <p className={"userBio"}>{mockUser.bio}</p>
            <div className={"userDetails"}>
              <span className={"userDetail"}>
                <span className={"userDetailIcon"}><MapPin size={14} /></span>
                {mockUser.location}
              </span>
              <span className={"userDetail"}>
                <span className={"userDetailIcon"}><Globe size={12} /></span>
                <span className={"userDetailLink"}>{mockUser.website}</span>
              </span>
              <span className={"userDetail"}>
                <span className={"userDetailIcon"}><Mail size={13} /></span>
                {mockUser.email}
              </span>
            </div>
            <div className={"userActions"}>
              <button className={"contactBtn"}>Contact</button>
              <button className={"followBtn"}>Follow</button>
            </div>
          </div>
        </div>

        <div className={"headerSidebar"}>
          <div className={"statsCard"}>
            <div className={"statRow"}>
              <div className={"statInfo"}>
                <span className={"statValue"}>{mockUser.publicProjects}</span>
                <span className={"statLabel"}>Public Projects</span>
              </div>
              <span className={"statIcon"}><FolderOpen size={24} /></span>
            </div>
            <div className={"statDivider"} />
            <div className={"statRow"}>
              <div className={"statInfo"}>
                <span className={"statValue"}>1.2k</span>
                <span className={"statLabel"}>Files Shared</span>
              </div>
              <span className={"statIcon"}><FileText size={24} /></span>
            </div>
            <div className={"statDivider"} />
            <div className={"memberSince"}>
              <span className={"memberSinceLabel"}>Member since</span>
              <span className={"memberSinceValue"}>{mockUser.memberSince}</span>
            </div>
          </div>

          <div className={"badgeCard"}>
            <span className={"badgeLabel"}>PRO BADGE</span>
            <h3 className={"badgeTitle"}>{mockUser.badge.level}</h3>
            <p className={"badgeDesc"}>{mockUser.badge.desc}</p>
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <div className={"projectsHeader"}>
        <div>
          <h2 className={"projectsTitle"}>Project Showcase</h2>
          <p className={"projectsSubtitle"}>
            Curated collection of structural and architectural assets.
          </p>
        </div>
      </div>

      <div className={"projectsGrid"}>
        {mockProjects.map((project) => (
          <div key={project.id} className={"projectCard"}>
            <div className={"projectCover"}>
              <img src={project.cover} alt={project.title} className={"projectImage"} />
              <div className={"projectRating"}>
                <Star size={12} fill="#F59E0B" color="#F59E0B" />
                {project.rating}
              </div>
            </div>
            <div className={"projectBody"}>
              <div className={"projectTitleRow"}>
                <span className={"projectTitle"}>{project.title}</span>
                <span className={"projectSoftware"}>{project.software}</span>
              </div>
              <p className={"projectDesc"}>{project.description}</p>
              <div className={"projectFooter"}>
                <div className={"projectViews"}>
                  <span className={"projectViewIcon"}><Eye size={13} /></span>
                  {project.views.toLocaleString()}
                </div>
                <span className={"projectLink"}>
                  VIEW PROJECT <ArrowRight size={10} />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={"loadMore"}>
        <button className={"loadMoreBtn"}>Load More Projects</button>
      </div>
    </div>

    <style jsx>{`
.wrapper {
  max-width: 1344px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding-bottom: 80px;
}

/* Header */
.header {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 32px;
}

.headerMain {
  display: flex;
  gap: 40px;
  padding: 40px;
  background: var(--color-bg-hover);
  border-radius: var(--radius-lg);
  position: relative;
  overflow: hidden;
}

.headerDecor {
  position: absolute;
  right: -80px;
  top: -80px;
  width: 256px;
  height: 256px;
  background: rgba(27, 77, 137, 0.05);
  border-radius: var(--radius-xl);
}

.avatarWrapper {
  position: relative;
  flex-shrink: 0;
}

.avatar {
  width: 160px;
  height: 160px;
  border-radius: var(--radius-xl);
  object-fit: cover;
  border: 4px solid white;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.userInfo {
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
  position: relative;
  z-index: 1;
}

.userName {
  color: var(--color-primary-deep);
  font-size: 36px;
  font-weight: 800;
  line-height: 40px;
  letter-spacing: -1.8px;
}

.userHandle {
  color: var(--color-text-body);
  font-size: 16px;
  font-weight: 500;
}

.userBio {
  color: var(--color-text-body);
  font-size: 16px;
  font-weight: 400;
  line-height: 1.6;
  max-width: 576px;
}

.userDetails {
  display: flex;
  gap: 16px;
  padding-top: 8px;
}

.userDetail {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: var(--color-text-body);
}

.userDetailIcon {
  display: flex;
  color: #888;
}

.userDetailLink {
  color: var(--color-primary-deep);
  font-weight: 500;
}

.userActions {
  display: flex;
  gap: 16px;
  padding-top: 16px;
}

.contactBtn {
  padding: 12px 32px;
  background: linear-gradient(90deg, #00366B, #1B4D89);
  color: white;
  border-radius: var(--radius-lg);
  font-size: 16px;
  font-weight: 600;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: opacity var(--transition-fast);
}

.contactBtn:hover { opacity: 0.9; }

.followBtn {
  padding: 12px 32px;
  background: #D5E4F7;
  color: #586676;
  border-radius: var(--radius-lg);
  font-size: 16px;
  font-weight: 600;
  transition: background var(--transition-fast);
}

.followBtn:hover { background: #C5D8F0; }

/* Sidebar stats */
.headerSidebar {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.statsCard {
  padding: 32px;
  background: white;
  border: 1px solid rgba(195, 198, 209, 0.15);
  border-radius: var(--radius-lg);
  box-shadow: 0 12px 40px rgba(25, 28, 30, 0.06);
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.statRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.statInfo {
  display: flex;
  flex-direction: column;
}

.statValue {
  color: var(--color-primary-deep);
  font-size: 30px;
  font-weight: 900;
  line-height: 36px;
}

.statLabel {
  color: var(--color-text-body);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1.2px;
  text-transform: uppercase;
}

.statDivider {
  height: 1px;
  background: rgba(195, 198, 209, 0.1);
}

.statIcon {
  display: flex;
  color: var(--color-primary);
  opacity: 0.3;
}

.memberSince {
  display: flex;
  flex-direction: column;
}

.memberSinceLabel {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-body);
}

.memberSinceValue {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text-dark);
}

/* Badge card */
.badgeCard {
  padding: 24px;
  background: #FFDCC3;
  border-radius: var(--radius-lg);
  position: relative;
  overflow: hidden;
}

.badgeLabel {
  display: inline-block;
  padding: 1px 8px;
  background: rgba(47, 21, 0, 0.1);
  border-radius: 2px;
  font-size: 10px;
  font-weight: 900;
  color: #2F1500;
  letter-spacing: -0.5px;
}

.badgeTitle {
  color: #2F1500;
  font-size: 20px;
  font-weight: 700;
  margin-top: 6px;
}

.badgeDesc {
  color: #2F1500;
  font-size: 14px;
  opacity: 0.8;
  line-height: 1.4;
  margin-top: 4px;
}

/* Projects section */
.projectsHeader {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding-top: 40px;
}

.projectsTitle {
  color: var(--color-primary-deep);
  font-size: 30px;
  font-weight: 900;
  letter-spacing: -0.75px;
}

.projectsSubtitle {
  color: var(--color-text-body);
  font-size: 16px;
  margin-top: 4px;
}

.projectsGrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
}

/* Project card */
.projectCard {
  background: white;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.04);
  transition: all var(--transition-fast);
  cursor: pointer;
}

.projectCard:hover {
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
  transform: translateY(-3px);
}

.projectCover {
  position: relative;
  height: 240px;
}

.projectImage {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.projectRating {
  position: absolute;
  top: 16px;
  right: 16px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 12px;
  font-size: 12px;
  font-weight: 700;
}

.projectBody {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.projectTitleRow {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.projectTitle {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text-dark);
  line-height: 28px;
}

.projectSoftware {
  padding: 2px 8px;
  background: rgba(0, 54, 107, 0.05);
  border-radius: 2px;
  font-size: 12px;
  font-weight: 900;
  color: var(--color-primary-deep);
  flex-shrink: 0;
}

.projectDesc {
  color: var(--color-text-body);
  font-size: 14px;
  line-height: 1.4;
  padding-bottom: 16px;
}

.projectFooter {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 16px;
  border-top: 1px solid rgba(195, 198, 209, 0.1);
}

.projectViews {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 500;
  color: var(--color-text-body);
}

.projectViewIcon {
  display: flex;
  color: #888;
}

.projectLink {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 700;
  color: var(--color-primary-deep);
}

/* Load more */
.loadMore {
  display: flex;
  justify-content: center;
  padding-top: 24px;
}

.loadMoreBtn {
  padding: 16px 40px;
  background: var(--color-bg-hover);
  border: 2px solid rgba(0, 54, 107, 0.1);
  border-radius: var(--radius-lg);
  font-size: 16px;
  font-weight: 700;
  color: var(--color-primary-deep);
  transition: all var(--transition-fast);
}

.loadMoreBtn:hover {
  background: var(--color-primary-bg);
}

@media (max-width: 1000px) {
  .header { grid-template-columns: 1fr; }
  .projectsGrid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 700px) {
  .headerMain { flex-direction: column; align-items: center; text-align: center; }
  .projectsGrid { grid-template-columns: 1fr; }
  .userDetails { flex-wrap: wrap; justify-content: center; }
  .userActions { justify-content: center; }
}
      `}</style>
    </>
  );
}