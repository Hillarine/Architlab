"use client";

import { useState, useRef } from "react";
import { FileComment } from "@/types/file";

interface CommentThreadProps {
  comments: FileComment[];
  members: { id: string; name: string; avatar?: string }[];
  onAddComment: (content: string, mentions: string[]) => void;
  onReply: (parentId: string, content: string, mentions: string[]) => void;
}

export default function CommentThread({
  comments, members, onAddComment, onReply,
}: CommentThreadProps) {
  const [text, setText] = useState("");
  const [showMentions, setShowMentions] = useState(false);
  const [mentionQuery, setMentionQuery] = useState("");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleTextChange = (value: string) => {
    setText(value);

    // Detect @ mentions
    const lastAt = value.lastIndexOf("@");
    if (lastAt !== -1) {
      const afterAt = value.slice(lastAt + 1);
      if (!afterAt.includes(" ") && afterAt.length < 20) {
        setMentionQuery(afterAt.toLowerCase());
        setShowMentions(true);
        return;
      }
    }
    setShowMentions(false);
  };

  const insertMention = (member: { id: string; name: string }) => {
    const lastAt = text.lastIndexOf("@");
    const newText = text.slice(0, lastAt) + `@${member.name} `;
    setText(newText);
    setShowMentions(false);
    textareaRef.current?.focus();
  };

  const filteredMembers = members.filter((m) =>
    m.name.toLowerCase().includes(mentionQuery)
  );

  const extractMentions = (content: string): string[] => {
    const matches = content.match(/@[\w\s]+/g) || [];
    return matches.map((m) => m.slice(1).trim());
  };

  const handleSend = () => {
    if (!text.trim()) return;
    const mentions = extractMentions(text);
    if (replyingTo) {
      onReply(replyingTo, text, mentions);
      setReplyingTo(null);
    } else {
      onAddComment(text, mentions);
    }
    setText("");
  };

  const renderContent = (content: string) => {
    const parts = content.split(/(@[\w\s]+)/g);
    return parts.map((part, i) => {
      if (part.startsWith("@")) {
        return (
          <span key={i} className={"mention"}>{part}</span>
        );
      }
      return part;
    });
  };

  const renderComment = (comment: FileComment, isReply = false) => (
    <div key={comment.id}>
      <div className={"comment"}>
        <img
          src={comment.author.avatar || `https://ui-avatars.com/api/?name=${comment.author.name}&size=32`}
          alt="" className={"commentAvatar"}
        />
        <div className={"commentBody"}>
          <div className={"commentHeader"}>
            <span className={"commentAuthor"}>{comment.author.name}</span>
            <span className={"commentTime"}>{comment.createdAt}</span>
          </div>
          <p className={"commentText"}>{renderContent(comment.content)}</p>
          {!isReply && (
            <button
              className={"replyBtn"}
              onClick={() => setReplyingTo(comment.id)}
            >
              Répondre
            </button>
          )}
        </div>
      </div>

      {comment.replies && comment.replies.length > 0 && (
        <div className={"replies"}>
          {comment.replies.map((r) => renderComment(r, true))}
        </div>
      )}
    </div>
  );

  return (
    <>
    <div className={"wrapper"}>
      <h3 className={"title"}>
        Commentaires ({comments.length})
        {replyingTo && (
          <span style={{ fontSize: 12, fontWeight: 400, color: "#888", marginLeft: 8 }}>
            — Répondre à un commentaire
            <button
              style={{ color: "var(--color-primary)", marginLeft: 6, fontSize: 12, fontWeight: 600 }}
              onClick={() => setReplyingTo(null)}
            >
              Annuler
            </button>
          </span>
        )}
      </h3>

      <div className={"comments"}>
        {comments.map((c) => renderComment(c))}
      </div>

      {/* Input */}
      <div className={"inputArea"}>
        <img src="https://i.pravatar.cc/32?img=8" alt="" className={"inputAvatar"} />
        <div className={"inputWrapper"}>
          {showMentions && filteredMembers.length > 0 && (
            <div className={"mentionsDropdown"}>
              {filteredMembers.map((m) => (
                <div key={m.id} className={"mentionItem"} onClick={() => insertMention(m)}>
                  <img
                    src={m.avatar || `https://ui-avatars.com/api/?name=${m.name}&size=24`}
                    alt="" className={"mentionItemAvatar"}
                  />
                  <span className={"mentionItemName"}>{m.name}</span>
                </div>
              ))}
            </div>
          )}

          <textarea
            ref={textareaRef}
            className={"textarea"}
            placeholder="Écrire un commentaire... Tapez @ pour mentionner"
            value={text}
            onChange={(e) => handleTextChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
          <div className={"inputFooter"}>
            <span className={"mentionHint"}>Tapez @ pour mentionner un membre</span>
            <button className={"sendBtn"} onClick={handleSend}>Envoyer</button>
          </div>
        </div>
      </div>
    </div>

        <style jsx>{`
        .wrapper { display: flex; flex-direction: column; gap: 20px; }
                
        .title {
          color: var(--color-primary-deep); font-size: 16px; font-weight: 600;
        }
                
        .comments { display: flex; flex-direction: column; gap: 16px; }
                
        .comment {
          display: flex; gap: 12px; padding: 14px;
          background: white; border: 1px solid var(--color-border-light);
          border-radius: var(--radius-lg);
        }
                
        .commentAvatar {
          width: 32px; height: 32px; border-radius: 50%;
          object-fit: cover; flex-shrink: 0;
        }
                
        .commentBody { flex: 1; display: flex; flex-direction: column; gap: 6px; }
                
        .commentHeader { display: flex; align-items: center; gap: 8px; }
        .commentAuthor { font-size: 13px; font-weight: 600; color: var(--color-text-dark); }
        .commentTime { font-size: 11px; color: #888; }
                
        .commentText { font-size: 13px; color: var(--color-text-body); line-height: 1.5; }
                
        .mention {
          color: var(--color-primary); font-weight: 600;
          background: var(--color-primary-bg); padding: 1px 4px;
          border-radius: 3px; cursor: pointer;
        }
                
        .replyBtn {
          font-size: 12px; color: var(--color-primary); font-weight: 500;
          cursor: pointer; align-self: flex-start;
        }
        .replyBtn:hover { text-decoration: underline; }
                
        .replies {
          margin-left: 44px; display: flex; flex-direction: column; gap: 10px;
          padding-left: 16px; border-left: 2px solid var(--color-border-light);
        }
                
        /* Input */
        .inputArea {
          display: flex; gap: 10px; align-items: flex-start;
          padding: 14px; background: white;
          border: 1px solid var(--color-border-light); border-radius: var(--radius-lg);
        }
                
        .inputAvatar {
          width: 32px; height: 32px; border-radius: 50%;
          object-fit: cover; flex-shrink: 0;
        }
                
        .inputWrapper {
          flex: 1; display: flex; flex-direction: column; gap: 8px;
          position: relative;
        }
                
        .textarea {
          width: 100%; min-height: 60px; padding: 8px 12px;
          border: 1px solid var(--color-border); border-radius: var(--radius-md);
          font-size: 13px; font-family: var(--font-lexend);
          color: var(--color-text-dark); resize: vertical;
          transition: border-color var(--transition-fast);
        }
        .textarea:focus { border-color: var(--color-primary); }
        .textarea::placeholder { color: #A1A1AA; }
                
        .inputFooter { display: flex; align-items: center; justify-content: space-between; }
                
        .mentionHint { font-size: 11px; color: #888; }
                
        .sendBtn {
          padding: 6px 14px; background: var(--color-primary);
          color: white; border-radius: var(--radius-md);
          font-size: 12px; font-weight: 600;
          transition: background var(--transition-fast);
        }
        .sendBtn:hover { background: var(--color-primary-deep); }
                
        /* Mentions dropdown */
        .mentionsDropdown {
          position: absolute; bottom: 100%; left: 0;
          margin-bottom: 4px; min-width: 200px;
          background: white; border: 1px solid var(--color-border-light);
          border-radius: var(--radius-lg); box-shadow: var(--shadow-md);
          padding: 4px; max-height: 160px; overflow-y: auto;
        }
                
        .mentionItem {
          display: flex; align-items: center; gap: 8px;
          padding: 7px 10px; border-radius: var(--radius-md);
          cursor: pointer; transition: background var(--transition-fast);
        }
        .mentionItem:hover { background: var(--color-bg-hover); }
                
        .mentionItemAvatar {
          width: 24px; height: 24px; border-radius: 50%; object-fit: cover;
        }
                
        .mentionItemName { font-size: 13px; font-weight: 500; }
      `}</style>
    </>
  );
}