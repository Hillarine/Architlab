// src/app/profile/[username]/page.tsx

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { userProfile } from '@/types/project';

export default function ProfilePage() {
  const user = userProfile;
  const [visibleProjects, setVisibleProjects] = useState(3);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <div style={{ minHeight: '100vh', background: '#F7F9FB' }}>
      {/* Profile Header */}
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '48px 48px 0' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 400px',
            gap: 32,
          }}
        >
          {/* Main Profile Card */}
          <div
            style={{
              position: 'relative',
              display: 'flex',
              gap: 40,
              padding: 40,
              background: '#F2F4F6',
              borderRadius: 16,
              overflow: 'hidden',
            }}
          >
            {/* Decorative circle */}
            <div
              style={{
                position: 'absolute',
                top: -80,
                right: -80,
                width: 256,
                height: 256,
                borderRadius: '50%',
                background: 'rgba(27,77,137,0.04)',
              }}
            />

            {/* Avatar */}
            <div style={{ position: 'relative', flexShrink: 0 }}>
              <div
                style={{
                  width: 160,
                  height: 160,
                  borderRadius: 16,
                  overflow: 'hidden',
                  border: '4px solid #fff',
                  boxShadow: '0 12px 32px rgba(0,0,0,0.1)',
                }}
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              {/* Verified Badge */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 8,
                  right: 8,
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: '#00366B',
                  border: '3px solid #fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
            </div>

            {/* Info */}
            <div style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <h1 style={{ fontSize: 36, fontWeight: 800, color: '#00366B', letterSpacing: -1.5, lineHeight: 1.1 }}>
                  {user.name}
                </h1>
                <p style={{ fontSize: 15, color: '#424750', fontWeight: 500, marginTop: 2 }}>{user.username}</p>
              </div>

              <p style={{ fontSize: 16, color: '#424750', fontWeight: 400, lineHeight: 1.7, maxWidth: 560 }}>
                {user.bio}
              </p>

              {/* Links */}
              <div style={{ display: 'flex', gap: 20, paddingTop: 4, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#424750" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span style={{ fontSize: 13, color: '#424750' }}>{user.location}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00366B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                  </svg>
                  <span style={{ fontSize: 13, color: '#00366B', fontWeight: 500 }}>{user.website}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#424750" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <span style={{ fontSize: 13, color: '#424750' }}>{user.email}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: 12, paddingTop: 16 }}>
                <button
                  style={{
                    padding: '12px 32px',
                    background: 'linear-gradient(90deg, #00366B, #1B4D89)',
                    color: '#fff',
                    fontSize: 15,
                    fontWeight: 600,
                    borderRadius: 10,
                    boxShadow: '0 4px 12px rgba(0,54,107,0.25)',
                    transition: 'all 0.2s',
                  }}
                >
                  Contact
                </button>
                <button
                  style={{
                    padding: '12px 32px',
                    background: '#D5E4F7',
                    color: '#586676',
                    fontSize: 15,
                    fontWeight: 600,
                    borderRadius: 10,
                    transition: 'all 0.2s',
                  }}
                >
                  Follow
                </button>
              </div>
            </div>
          </div>

          {/* Stats Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Stats Card */}
            <div
              style={{
                background: '#fff',
                borderRadius: 16,
                border: '1px solid rgba(195,198,209,0.12)',
                boxShadow: '0 12px 40px rgba(25,28,30,0.06)',
                padding: 32,
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {/* Public Projects */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ fontSize: 30, fontWeight: 900, color: '#00366B', lineHeight: 1.2 }}>{user.publicProjects}</p>
                    <p style={{ fontSize: 11, fontWeight: 700, color: '#424750', letterSpacing: '0.1em', textTransform: 'uppercase' }}>PUBLIC PROJECTS</p>
                  </div>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(0,54,107,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00366B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                      <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
                    </svg>
                  </div>
                </div>

                <div style={{ height: 1, background: 'rgba(195,198,209,0.1)' }} />

                {/* Files Shared */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ fontSize: 30, fontWeight: 900, color: '#00366B', lineHeight: 1.2 }}>
                      {user.filesShared >= 1000 ? `${(user.filesShared / 1000).toFixed(1)}k` : user.filesShared}
                    </p>
                    <p style={{ fontSize: 11, fontWeight: 700, color: '#424750', letterSpacing: '0.1em', textTransform: 'uppercase' }}>FILES SHARED</p>
                  </div>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(0,54,107,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00366B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V9z" />
                      <polyline points="13 2 13 9 20 9" />
                    </svg>
                  </div>
                </div>

                <div style={{ height: 1, background: 'rgba(195,198,209,0.1)' }} />

                {/* Member Since */}
                <div>
                  <p style={{ fontSize: 13, color: '#424750', fontWeight: 500 }}>Member since</p>
                  <p style={{ fontSize: 17, color: '#191C1E', fontWeight: 700, marginTop: 2 }}>{user.memberSince}</p>
                </div>
              </div>
            </div>

            {/* Badge Card */}
            <div
              style={{
                position: 'relative',
                background: '#FFDCC3',
                borderRadius: 16,
                padding: '24px 24px 28px',
                overflow: 'hidden',
              }}
            >
              {/* Trophy decoration */}
              <div
                style={{
                  position: 'absolute',
                  right: -12,
                  bottom: -12,
                  opacity: 0.12,
                  fontSize: 80,
                  lineHeight: 1,
                }}
              >
                🏆
              </div>
              <div style={{ position: 'relative' }}>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '2px 8px',
                    background: 'rgba(47,21,0,0.1)',
                    borderRadius: 3,
                    fontSize: 9,
                    fontWeight: 900,
                    color: '#2F1500',
                    letterSpacing: -0.3,
                    marginBottom: 8,
                  }}
                >
                  PRO BADGE
                </span>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: '#2F1500', marginBottom: 4 }}>{user.badgeLevel}</h3>
                <p style={{ fontSize: 13, color: '#2F1500', opacity: 0.75, lineHeight: 1.5 }}>{user.badgeDescription}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 48px 80px' }}>
        {/* Section Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            padding: '56px 0 32px',
          }}
        >
          <div>
            <h2 style={{ fontSize: 30, fontWeight: 900, color: '#00366B', letterSpacing: -0.5, marginBottom: 4 }}>
              Project Showcase
            </h2>
            <p style={{ fontSize: 15, color: '#424750', fontWeight: 400 }}>
              Curated collection of structural and architectural assets.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                background: '#fff',
                border: '1px solid rgba(195,198,209,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#424750" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
              </svg>
            </button>
            <button
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                background: '#fff',
                border: '1px solid rgba(195,198,209,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#424750" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="8" y1="6" x2="21" y2="6" />
                <line x1="8" y1="12" x2="21" y2="12" />
                <line x1="8" y1="18" x2="21" y2="18" />
                <line x1="3" y1="6" x2="3.01" y2="6" />
                <line x1="3" y1="12" x2="3.01" y2="12" />
                <line x1="3" y1="18" x2="3.01" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Project Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 32,
          }}
        >
          {user.projects.slice(0, visibleProjects).map((project, i) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              onMouseEnter={() => setHoveredCard(project.id)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                background: '#fff',
                borderRadius: 14,
                overflow: 'hidden',
                boxShadow: hoveredCard === project.id
                  ? '0 20px 50px -12px rgba(0,54,107,0.14)'
                  : '0 8px 30px rgba(0,0,0,0.04)',
                transform: hoveredCard === project.id ? 'translateY(-4px)' : 'translateY(0)',
                transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
                animation: `fadeInUp 0.5s ease-out ${i * 120}ms both`,
              }}
            >
              {/* Image */}
              <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '16/9' }}>
                <img
                  src={project.coverImage}
                  alt={project.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: hoveredCard === project.id ? 'scale(1.05)' : 'scale(1)',
                    transition: 'transform 0.5s ease',
                  }}
                />
                {/* Rating Badge */}
                <div
                  style={{
                    position: 'absolute',
                    top: 14,
                    right: 14,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                    padding: '5px 12px',
                    background: 'rgba(255,255,255,0.92)',
                    borderRadius: 20,
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="#F59E0B" stroke="none">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#191C1E' }}>{project.rating}</span>
                </div>

                {/* Hover overlay */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.4), transparent 50%)',
                    opacity: hoveredCard === project.id ? 1 : 0,
                    transition: 'opacity 0.3s ease',
                  }}
                />
              </div>

              {/* Content */}
              <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <h3
                    style={{
                      fontSize: 17,
                      fontWeight: 700,
                      color: hoveredCard === project.id ? '#1B4D89' : '#191C1E',
                      lineHeight: 1.4,
                      transition: 'color 0.2s',
                    }}
                  >
                    {project.name}
                  </h3>
                  <span
                    style={{
                      padding: '2px 8px',
                      background: 'rgba(0,54,107,0.05)',
                      borderRadius: 3,
                      fontSize: 11,
                      fontWeight: 900,
                      color: '#00366B',
                      flexShrink: 0,
                      marginLeft: 12,
                    }}
                  >
                    {project.softwareTag}
                  </span>
                </div>

                <p
                  style={{
                    fontSize: 13,
                    color: '#424750',
                    lineHeight: 1.6,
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
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: 16,
                    marginTop: 'auto',
                    borderTop: '1px solid rgba(195,198,209,0.1)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#737781" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    <span style={{ fontSize: 12, color: '#424750', fontWeight: 500 }}>
                      {project.views.toLocaleString()}
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                      fontSize: 12,
                      fontWeight: 700,
                      color: '#00366B',
                    }}
                  >
                    VIEW PROJECT
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Load More */}
        {visibleProjects < user.projects.length && (
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 48 }}>
            <button
              onClick={() => setVisibleProjects((p) => p + 3)}
              style={{
                padding: '16px 40px',
                fontSize: 15,
                fontWeight: 700,
                color: '#00366B',
                background: '#F2F4F6',
                border: '2px solid rgba(0,54,107,0.1)',
                borderRadius: 10,
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#E6E8EA';
                e.currentTarget.style.borderColor = 'rgba(0,54,107,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#F2F4F6';
                e.currentTarget.style.borderColor = 'rgba(0,54,107,0.1)';
              }}
            >
              Load More Projects
            </button>
          </div>
        )}
      </div>
    </div>
  );
}