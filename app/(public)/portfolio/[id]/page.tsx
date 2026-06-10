// src/app/projects/[id]/page.tsx

'use client';

import CommentSection from '@/components/dashboard/CommentSection';
import { projects } from '@/types/project';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';

const phaseStyles: Record<string, { bg: string; color: string }> = {
  concept: { bg: '#FFDCC3', color: '#2F1500' },
  design: { bg: '#E0E3E5', color: '#424750' },
  construction: { bg: '#D5E4F7', color: '#586676' },
};

export default function ProjectDetailPage() {
  const params = useParams();
  const project = projects.find((p) => p.id === params.id);
  const [likeHover, setLikeHover] = useState(false);

  if (!project) {
    return (
      <div style={{ textAlign: 'center', padding: '120px 48px' }}>
        <h1 style={{ fontSize: 32, fontWeight: 700, color: '#191C1E' }}>Projet introuvable</h1>
        <p style={{ fontSize: 16, color: '#737781', marginTop: 12 }}>Ce projet n&apos;existe pas ou a été supprimé.</p>
      </div>
    );
  }

  const phase = phaseStyles[project.phase] || phaseStyles.concept;
  const mainCollab = project.collaborators[0];

  return (
    <div style={{ minHeight: '100vh', background: '#F7F9FB' }}>
      {/* Hero Banner */}
      <div
        style={{
          position: 'relative',
          height: 'clamp(400px, 55vh, 680px)',
          overflow: 'hidden',
        }}
      >
        <img
          src={project.coverImage}
          alt={project.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.15) 50%, transparent 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'flex-end',
            padding: '0 48px 56px',
            maxWidth: 1440,
            margin: '0 auto',
          }}
        >
          <div style={{ maxWidth: 720, animation: 'fadeInUp 0.6s ease-out' }}>
            {/* Badges */}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
              <span
                style={{
                  padding: '5px 14px',
                  borderRadius: 20,
                  fontSize: 10,
                  fontWeight: 900,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  background: phase.bg,
                  color: phase.color,
                }}
              >
                {project.phase}
              </span>
              <span
                style={{
                  padding: '5px 14px',
                  borderRadius: 20,
                  fontSize: 11,
                  fontWeight: 700,
                  background: 'rgba(255,255,255,0.12)',
                  color: 'rgba(255,255,255,0.8)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                {project.version}
              </span>
              {project.disciplines.slice(0, 2).map((d) => (
                <span
                  key={d}
                  style={{
                    padding: '5px 14px',
                    borderRadius: 20,
                    fontSize: 11,
                    fontWeight: 500,
                    background: 'rgba(255,255,255,0.08)',
                    color: 'rgba(255,255,255,0.75)',
                    border: '1px solid rgba(255,255,255,0.15)',
                  }}
                >
                  {d}
                </span>
              ))}
            </div>

            {/* Title */}
            <h1
              style={{
                fontSize: 'clamp(36px, 5vw, 64px)',
                fontWeight: 800,
                color: '#fff',
                lineHeight: 1.05,
                letterSpacing: -2.5,
                marginBottom: 16,
              }}
            >
              {project.name}
            </h1>

            {/* Meta */}
            <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
              {[
                {
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  ),
                  text: project.lastModified,
                },
                {
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  ),
                  text: `${project.views.toLocaleString()} views`,
                },
                {
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                    </svg>
                  ),
                  text: `${project.filesCount} fichiers`,
                },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {item.icon}
                  <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', fontWeight: 400 }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div
        style={{
          maxWidth: 1440,
          margin: '0 auto',
          padding: '56px 48px 96px',
          display: 'grid',
          gridTemplateColumns: '1fr 380px',
          gap: 56,
          alignItems: 'start',
        }}
      >
        {/* Main */}
        <div>
          {/* Section Header + Actions */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
            <h2 style={{ fontSize: 28, fontWeight: 700, color: '#00366B', letterSpacing: -0.5 }}>
              Technical Narrative
            </h2>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                onMouseEnter={() => setLikeHover(true)}
                onMouseLeave={() => setLikeHover(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 16px',
                  background: likeHover ? '#ECEEF0' : '#F2F4F6',
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 600,
                  color: '#424750',
                  transition: 'background 0.2s',
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                </svg>
                {project.likes.toLocaleString()}
              </button>
              <button
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 16px',
                  background: '#F2F4F6',
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 600,
                  color: '#424750',
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                </svg>
                {project.comments.length}
              </button>
              <button style={{ padding: 8, background: '#F2F4F6', borderRadius: 10 }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#424750" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
              </button>
            </div>
          </div>

          {/* Description */}
          <div style={{ marginBottom: 40 }}>
            {(project.fullDescription || project.description).split('\n\n').map((p, i) => (
              <p key={i} style={{ fontSize: 17, color: '#424750', fontWeight: 300, lineHeight: 1.75, marginBottom: 20 }}>
                {p}
              </p>
            ))}
          </div>

          {/* Specs */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 1,
              background: 'rgba(195,198,209,0.1)',
              borderRadius: 16,
              overflow: 'hidden',
              marginBottom: 40,
            }}
          >
            {[
              { value: project.filesCount.toString(), label: 'Fichiers' },
              { value: project.version, label: 'Version' },
              { value: project.collaborators.length.toString(), label: 'Contributeurs' },
              { value: project.disciplines.length.toString(), label: 'Disciplines' },
            ].map((stat) => (
              <div key={stat.label} style={{ background: '#fff', padding: '24px 16px', textAlign: 'center' }}>
                <p style={{ fontSize: 26, fontWeight: 800, color: '#00366B', marginBottom: 4 }}>{stat.value}</p>
                <p style={{ fontSize: 10, fontWeight: 700, color: '#737781', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Gallery */}
          {project.images.length > 0 && (
            <div style={{ marginBottom: 40 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: '#191C1E', marginBottom: 16 }}>Galerie technique</h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: project.images.length === 1 ? '1fr' : 'repeat(2, 1fr)',
                  gap: 12,
                }}
              >
                {project.images.map((img, i) => (
                  <div
                    key={i}
                    style={{
                      position: 'relative',
                      borderRadius: 12,
                      overflow: 'hidden',
                      aspectRatio: '16/10',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                      gridColumn: project.images.length === 3 && i === 0 ? 'span 2' : 'span 1',
                    }}
                  >
                    <img src={img} alt={`${project.name} ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Comments */}
          <CommentSection comments={project.comments} />
        </div>

        {/* Sidebar */}
        <aside style={{ position: 'sticky', top: 88 }}>
          {/* Author Card */}
          <div
            style={{
              background: '#fff',
              borderRadius: 20,
              border: '1px solid rgba(195,198,209,0.12)',
              boxShadow: '0 12px 40px rgba(25,28,30,0.06)',
              overflow: 'hidden',
              marginBottom: 24,
            }}
          >
            {/* Author Header */}
            <div style={{ padding: 32, textAlign: 'center', borderBottom: '1px solid rgba(195,198,209,0.1)' }}>
              <div style={{ position: 'relative', display: 'inline-block', marginBottom: 16 }}>
                <img
                  src={mainCollab?.avatar || 'https://via.placeholder.com/96'}
                  alt={mainCollab?.name || ''}
                  style={{
                    width: 88,
                    height: 88,
                    borderRadius: 16,
                    objectFit: 'cover',
                    border: '4px solid rgba(0,54,107,0.08)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: -2,
                    right: -2,
                    width: 22,
                    height: 22,
                    borderRadius: '50%',
                    background: '#22C55E',
                    border: '3px solid #fff',
                  }}
                />
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: '#191C1E', marginBottom: 4 }}>{project.company}</h3>
              <p style={{ fontSize: 13, color: '#737781', fontWeight: 500 }}>{mainCollab?.role || 'Lead Architect'}</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
                <Link
                  href={`/users/${mainCollab.name}`}
                  style={{
                    flex: 1,
                    padding: '11px 0',
                    background: '#00366B',
                    color: '#fff',
                    fontSize: 13,
                    fontWeight: 700,
                    borderRadius: 8,
                  }}
                >
                  Suivre
                </Link>
                <button
                  style={{
                    flex: 1,
                    padding: '10px 0',
                    border: '1.5px solid #737781',
                    color: '#424750',
                    fontSize: 13,
                    fontWeight: 700,
                    borderRadius: 8,
                  }}
                >
                  Contact
                </button>
              </div>
            </div>

            {/* Details */}
            <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 24 }}>
              {/* Software */}
              {project.softwareStack.length > 0 && (
                <div>
                  <p style={{ fontSize: 10, fontWeight: 900, letterSpacing: '0.1em', color: '#737781', textTransform: 'uppercase', marginBottom: 10 }}>
                    Software Stack
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {project.softwareStack.map((sw) => (
                      <span key={sw} style={{ padding: '4px 10px', background: '#E6E8EA', borderRadius: 6, fontSize: 11, fontWeight: 600, color: '#424750' }}>
                        {sw}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Disciplines */}
              <div>
                <p style={{ fontSize: 10, fontWeight: 900, letterSpacing: '0.1em', color: '#737781', textTransform: 'uppercase', marginBottom: 10 }}>
                  Disciplines
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {project.disciplines.map((d) => (
                    <div key={d} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#1B4D89' }} />
                      <span style={{ fontSize: 13, color: '#424750', fontWeight: 500 }}>{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Collaborators */}
              <div>
                <p style={{ fontSize: 10, fontWeight: 900, letterSpacing: '0.1em', color: '#737781', textTransform: 'uppercase', marginBottom: 10 }}>
                  Collaborateurs
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {project.collaborators.map((c) => (
                    <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <img src={c.avatar} alt={c.name} style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover', border: '2px solid #fff', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }} />
                      <div>
                        <p style={{ fontSize: 13, fontWeight: 600, color: '#191C1E', lineHeight: 1.2 }}>{c.name}</p>
                        {c.role && <p style={{ fontSize: 11, color: '#737781' }}>{c.role}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div>
                <p style={{ fontSize: 10, fontWeight: 900, letterSpacing: '0.1em', color: '#737781', textTransform: 'uppercase', marginBottom: 10 }}>
                  Tags
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {project.tags.map((tag) => (
                    <span key={tag} style={{ fontSize: 12, color: 'rgba(0,54,107,0.65)', fontWeight: 500 }}>
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Download */}
            <div style={{ padding: '16px 24px', borderTop: '1px solid rgba(195,198,209,0.1)' }}>
              <button
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#00366B',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(0,54,107,0.04)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                Télécharger les plans (PDF)
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </button>
            </div>
          </div>

          {/* CTA Card */}
          <div
            style={{
              background: 'linear-gradient(135deg, #00366B, #1B4D89)',
              borderRadius: 20,
              padding: 28,
              color: '#fff',
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: 'rgba(255,255,255,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16,
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
            </div>
            <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>Besoin d&apos;une revue technique ?</h4>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6, marginBottom: 20 }}>
              Nos experts peuvent fournir une validation structurelle de vos designs sous 48h.
            </p>
            <button
              style={{
                width: '100%',
                padding: '11px 0',
                background: '#fff',
                color: '#00366B',
                fontSize: 13,
                fontWeight: 700,
                borderRadius: 8,
              }}
            >
              Réserver une consultation
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}