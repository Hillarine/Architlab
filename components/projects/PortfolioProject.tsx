// src/components/ProjectCard.tsx

'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Project } from '@/types/project';

const phaseStyles: Record<string, { bg: string; color: string }> = {
  concept: { bg: '#FFDCC3', color: '#2F1500' },
  design: { bg: '#E0E3E5', color: '#424750' },
  construction: { bg: '#D5E4F7', color: '#586676' },
};

export default function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const phase = phaseStyles[project.phase] || phaseStyles.concept;

  return (
    <Link
      href={`/portfolio/${project.id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        background: '#fff',
        borderRadius: 16,
        overflow: 'hidden',
        boxShadow: isHovered
          ? '0 20px 60px -15px rgba(0,54,107,0.15)'
          : '0 4px 24px -4px rgba(0,54,107,0.06)',
        transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
        transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
        animation: `fadeInUp 0.5s ease-out ${index * 100}ms both`,
      }}
    >
      {/* Image */}
      <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '16/10' }}>
        <img
          src={project.coverImage}
          alt={project.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: isHovered ? 'scale(1.06)' : 'scale(1)',
            transition: 'transform 0.6s cubic-bezier(0.4,0,0.2,1)',
          }}
        />

        {/* Hover Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent 60%)',
            opacity: isHovered ? 1 : 0,
            transition: 'opacity 0.3s ease',
            display: 'flex',
            alignItems: 'flex-end',
            padding: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.9)', fontWeight: 500 }}>
                {(project.views || 0).toLocaleString()}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
              </svg>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.9)', fontWeight: 500 }}>
                {(project.likes || 0).toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Phase Badge */}
        <div
          style={{
            position: 'absolute',
            top: 14,
            left: 14,
            padding: '4px 12px',
            background: phase.bg,
            color: phase.color,
            fontSize: 10,
            fontWeight: 900,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            borderRadius: 20,
            boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
          }}
        >
          {project.phase}
        </div>

        {/* Version */}
        <div
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            padding: '3px 8px',
            background: 'rgba(0,0,0,0.3)',
            backdropFilter: 'blur(8px)',
            color: 'rgba(255,255,255,0.85)',
            fontSize: 10,
            fontWeight: 700,
            borderRadius: 6,
          }}
        >
          {project.version}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
        {/* Title Row */}
        <div>
          <h3
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: isHovered ? '#1B4D89' : '#191C1E',
              transition: 'color 0.2s',
              lineHeight: 1.4,
              marginBottom: 4,
            }}
          >
            {project.name}
          </h3>
          <p style={{ fontSize: 13, fontWeight: 600, color: '#00366B' }}>{project.company}</p>
        </div>

        {/* Description */}
        <p
          style={{
            fontSize: 13,
            color: '#424750',
            lineHeight: 1.65,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {project.description}
        </p>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 16,
            marginTop: 'auto',
            borderTop: '1px solid rgba(195,198,209,0.12)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#737781" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              <span style={{ fontSize: 12, color: '#737781', fontWeight: 500 }}>
                {project.filesCount} Files
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#737781" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span style={{ fontSize: 12, color: '#737781', fontWeight: 500 }}>{project.lastModified}</span>
            </div>
          </div>

          {/* Avatar group */}
          <div style={{ display: 'flex', marginLeft: -6 }}>
            {project.collaborators.slice(0, 3).map((c, i) => (
              <img
                key={c.id}
                src={c.avatar}
                alt={c.name}
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid #fff',
                  marginLeft: i > 0 ? -6 : 0,
                  boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
                }}
              />
            ))}
            {project.collaborators.length > 3 && (
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  background: '#E6E8EA',
                  border: '2px solid #fff',
                  marginLeft: -6,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 8,
                  fontWeight: 700,
                  color: '#191C1E',
                }}
              >
                +{project.collaborators.length - 3}
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}