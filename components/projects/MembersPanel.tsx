"use client";

import { Mail, MoreHorizontal, Trash2, UserPlus } from "lucide-react";
import { ProjectMember, ROLE_CONFIG } from "@/types/member";


interface MembersPanelProps {
  members: ProjectMember[];
  onInvite: () => void;
  onRemove: (memberId: string) => void;
}

export default function MembersPanel({ members, onInvite, onRemove }: MembersPanelProps) {
  const categories = ["admins", "architects", "clients", "engineers"] as const;

  const grouped = categories
    .map((cat) => ({
      key: cat,
      label: cat.charAt(0).toUpperCase() + cat.slice(1),
      members: members.filter((m) => m.category === cat),
    }))
    .filter((g) => g.members.length > 0);

  return (
    <>
    <div className={"wrapper"}>
      <div className={"header"}>
        <h2 className={"memberCount"}>{members.length} membres</h2>
        <button className={"inviteBtn"} onClick={onInvite}>
          <UserPlus size={16} /> Inviter
        </button>
      </div>

      {grouped.map((group) => (
        <div key={group.key} className={"category"}>
          <div className={"categoryHeader"}>
            <span className={"categoryTitle"}>{group.label}</span>
            <span className={"categoryCount"}>{group.members.length} Members</span>
          </div>

          <div className={"memberList"}>
            {group.members.map((member) => {
              const roleConfig = ROLE_CONFIG[member.role];
              return (
                <div key={member.id} className={"memberRow"}>
                  <div className={"memberInfo"}>
                    {member.avatar ? (
                      <img src={member.avatar} alt="" className={"memberAvatar"} />
                    ) : (
                      <div
                        className={"memberAvatarPlaceholder"}
                        style={{ background: roleConfig.bg, color: roleConfig.text }}
                      >
                        {member.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                    )}
                    <div className={"memberText"}>
                      <span className={"memberName"}>{member.name}</span>
                      <span className={"memberEmail"}>{member.email}</span>
                    </div>
                  </div>

                  <span
                    className={"roleBadge"}
                    style={{ background: roleConfig.bg, color: roleConfig.text }}
                  >
                    {roleConfig.label}
                  </span>

                  <div className={"memberActions"}>
                    <button className={"actionBtn"}><Mail size={16} /></button>
                    <button className={"actionBtn"}><MoreHorizontal size={16} /></button>
                    <button
                      className={"actionBtn"}
                      onClick={() => onRemove(member.id)}
                      style={{ color: "var(--color-error)" }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>

        <style jsx>{`
            .wrapper { display: flex; flex-direction: column; gap: 40px; }
                    
            .header { display: flex; align-items: flex-end; justify-content: space-between; }
                    
            .memberCount {
              color: var(--color-text-dark); font-size: 22px; font-weight: 500;
              line-height: 40px;
            }
                    
            .inviteBtn {
              display: flex; align-items: center; gap: 8px;
              padding: 10px 24px; background: linear-gradient(90deg, #00366B, #1B4D89);
              color: white; border-radius: var(--radius-lg);
              font-size: 14px; font-weight: 600;
              box-shadow: 0px 4px 6px -4px rgba(0,0,0,0.1), 0px 10px 15px -3px rgba(0,0,0,0.1);
              transition: opacity var(--transition-fast);
            }
            .inviteBtn:hover { opacity: 0.9; }
                    
            /* Category */
            .category { display: flex; flex-direction: column; gap: 20px; }
                    
            .categoryHeader { display: flex; align-items: center; gap: 16px; }
                    
            .categoryTitle {
              color: var(--color-text-dark); font-size: 16px; font-weight: 700; line-height: 28px;
            }
                    
            .categoryCount {
              padding: 3px 12px; background: #ECEEF0; border-radius: 12px;
              color: var(--color-text-body); font-size: 11px; font-weight: 500;
            }
                    
            /* Member List */
            .memberList {
              background: white; border-radius: var(--radius-lg);
              box-shadow: var(--shadow-lg); overflow: hidden;
            }
                    
            .memberRow {
              display: flex; align-items: center; justify-content: space-between;
              padding: 14px 24px;
            }
                    
            .memberRow + .memberRow {
              border-top: 1px solid #F2F4F6;
            }
                    
            .memberInfo { display: flex; align-items: center; flex: 1; gap: 14px; }
                    
            .memberAvatar {
              width: 44px; height: 44px; border-radius: var(--radius-xl);
              object-fit: cover;
            }
                    
            .memberAvatarPlaceholder {
              width: 44px; height: 44px; border-radius: var(--radius-xl);
              display: flex; align-items: center; justify-content: center;
              font-size: 14px; font-weight: 700;
            }
                    
            .memberText { display: flex; flex-direction: column; gap: 1px; }
            .memberName { color: var(--color-text-dark); font-size: 14px; font-weight: 600; }
            .memberEmail { color: var(--color-text-body); font-size: 11px; }
                    
            /* Role badge */
            .roleBadge {
              display: inline-flex; align-items: center;
              padding: 3px 12px; border-radius: 12px;
              font-size: 9px; font-weight: 700;
              letter-spacing: 1px; width: 180px;
            }
                    
            /* Actions */
            .memberActions { display: flex; align-items: center; gap: 8px; }
                    
            .actionBtn {
              display: flex; align-items: center; justify-content: center;
              width: 34px; height: 34px; border-radius: var(--radius-sm);
              color: #888; transition: all var(--transition-fast);
            }
            .actionBtn:hover { background: var(--color-bg-hover); color: var(--color-primary); }
      `}</style>
    </>
  );
}