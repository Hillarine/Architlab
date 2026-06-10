// src/components/CommentSection.tsx

'use client';

import { useState } from 'react';
import { Comment } from '@/types/project';


export default function CommentSection({ comments }: { comments: Comment[] }) {
  const [text, setText] = useState('');

  return (
    <div style={{ marginTop: 64, paddingTop: 48, borderTop: '1px solid rgba(195,198,209,0.12)' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: '#191C1E', letterSpacing: -0.5 }}>
          Community Feedback
        </h2>
        <span style={{ fontSize: 13, color: '#737781', fontWeight: 500 }}>
          {comments.length} commentaires
        </span>
      </div>

      {/* Comments */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {comments.map((comment) => (
          <div
            key={comment.id}
            style={{
              display: 'flex',
              gap: 16,
              padding: 24,
              background: 'rgba(242,244,246,0.5)',
              borderRadius: 16,
              transition: 'background 0.2s',
            }}
          >
            <img
              src={comment.author.avatar}
              alt={comment.author.name}
              style={{ width: 44, height: 44, borderRadius: 12, objectFit: 'cover', border: '2px solid #fff', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', flexShrink: 0 }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#191C1E' }}>{comment.author.name}</span>
                <span style={{ fontSize: 12, color: '#737781' }}>{comment.date}</span>
              </div>
              <p style={{ fontSize: 14, color: '#424750', lineHeight: 1.6, marginBottom: 10 }}>{comment.content}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <button style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 700, color: '#00366B' }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14z" />
                  </svg>
                  {comment.likes}
                </button>
                <button style={{ fontSize: 12, fontWeight: 700, color: '#737781' }}>Reply</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div
        style={{
          display: 'flex',
          gap: 16,
          padding: 24,
          marginTop: 24,
          background: '#fff',
          border: '1px solid rgba(195,198,209,0.12)',
          borderRadius: 16,
          boxShadow: '0 1px 4px rgba(0,0,0,0.03)',
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: '#1B4D89',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontSize: 14,
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          JD
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Partagez votre critique technique..."
            rows={3}
            style={{
              width: '100%',
              padding: 16,
              background: '#F2F4F6',
              borderRadius: 12,
              fontSize: 14,
              color: '#191C1E',
              resize: 'none',
              lineHeight: 1.5,
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              style={{
                padding: '10px 24px',
                background: text.trim() ? 'linear-gradient(90deg, #00366B, #1B4D89)' : '#E0E3E5',
                color: text.trim() ? '#fff' : '#737781',
                fontSize: 13,
                fontWeight: 700,
                borderRadius: 8,
                transition: 'all 0.2s',
              }}
            >
              Poster un commentaire
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}