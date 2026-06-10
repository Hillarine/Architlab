// src/app/projects/page.tsx

'use client';

import ProjectCard from '@/components/projects/PortfolioProject';
import FilterBar from '@/components/ui/FilterBar';
import { projects } from '@/types/project';
import { useState, useMemo } from 'react';


export default function ProjectsPage() {
  const [filters, setFilters] = useState({
    disciplines: [] as string[],
    phases: [] as string[],
    tags: [] as string[],
    sortBy: 'recent',
    search: '',
  });
  const [visibleCount, setVisibleCount] = useState(6);

  const filtered = useMemo(() => {
    let result = [...projects];
    if (filters.search) {
      const s = filters.search.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(s) || p.company.toLowerCase().includes(s) || p.description.toLowerCase().includes(s)
      );
    }
    if (filters.disciplines.length > 0) result = result.filter((p) => p.disciplines.some((d) => filters.disciplines.includes(d)));
    if (filters.phases.length > 0) result = result.filter((p) => filters.phases.includes(p.phase));
    if (filters.tags.length > 0) result = result.filter((p) => p.tags.some((t) => filters.tags.includes(t)));
    if (filters.sortBy === 'popular') result.sort((a, b) => b.views - a.views);
    if (filters.sortBy === 'trending') result.sort((a, b) => b.likes - a.likes);
    return result;
  }, [filters]);

  const visible = filtered.slice(0, visibleCount);

  return (
    <div style={{ minHeight: '100vh', background: '#F7F9FB' }}>
      {/* Hero */}
      <div
        style={{
          position: 'relative',
          background: 'linear-gradient(135deg, #00366B 0%, #1B4D89 60%, #2A5F9E 100%)',
          overflow: 'hidden',
        }}
      >
        {/* Dot Pattern */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.04,
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '32px 32px',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: -100,
            right: -100,
            width: 400,
            height: 400,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.03)',
            filter: 'blur(60px)',
          }}
        />

        <div
          style={{
            position: 'relative',
            maxWidth: 1440,
            margin: '0 auto',
            padding: '80px 48px 72px',
          }}
        >
          <div style={{ maxWidth: 640 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 3, height: 28, background: '#FFDCC3', borderRadius: 2 }} />
              <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>
                Portfolio BTP
              </span>
            </div>
            <h1
              style={{
                fontSize: 56,
                fontWeight: 300,
                color: '#fff',
                lineHeight: 1.1,
                letterSpacing: -2,
                marginBottom: 16,
              }}
            >
              Project<br />
              <span style={{ fontWeight: 800 }}>Discovery</span>
            </h1>
            <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.55)', fontWeight: 400, lineHeight: 1.6 }}>
              Explorez <strong style={{ color: '#fff', fontWeight: 600 }}>{projects.length} ateliers techniques</strong>{' '}
              de professionnels du BTP. Architecture, structure, HVAC et plus.
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '48px 48px 80px' }}>
        <FilterBar filters={filters} onFiltersChange={setFilters} totalCount={filtered.length} />

        {filtered.length > 0 ? (
          <>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
                gap: 32,
              }}
            >
              {visible.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </div>

            {visibleCount < filtered.length && (
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: 56 }}>
                <button
                  onClick={() => setVisibleCount((p) => p + 6)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '14px 36px',
                    fontSize: 15,
                    fontWeight: 700,
                    color: '#00366B',
                    background: '#E6E8EA',
                    borderRadius: 10,
                    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                    transition: 'all 0.2s',
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <polyline points="19 12 12 19 5 12" />
                  </svg>
                  Charger plus de projets
                </button>
              </div>
            )}
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '96px 0' }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                background: '#ECEEF0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C3C6D1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#191C1E', marginBottom: 8 }}>Aucun projet trouvé</h3>
            <p style={{ fontSize: 14, color: '#737781', marginBottom: 24 }}>Modifiez vos filtres pour voir plus de résultats.</p>
            <button
              onClick={() => setFilters({ disciplines: [], phases: [], tags: [], sortBy: 'recent', search: '' })}
              style={{ fontSize: 14, fontWeight: 600, color: '#00366B' }}
            >
              Effacer les filtres
            </button>
          </div>
        )}
      </div>
    </div>
  );
}