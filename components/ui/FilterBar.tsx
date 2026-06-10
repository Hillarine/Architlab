// src/components/FilterBar.tsx

'use client';

import { allDisciplines, allTags } from '@/types/constants';
import { useState, useRef, useEffect } from 'react';


interface FilterState {
  disciplines: string[];
  phases: string[];
  tags: string[];
  sortBy: string;
  search: string;
}

interface FilterBarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  totalCount: number;
}

type DropdownKey = 'disciplines' | 'phases' | 'tags' | 'sort' | null;

const phases = [
  { value: 'concept', label: 'Concept' },
  { value: 'design', label: 'Design' },
  { value: 'construction', label: 'Construction' },
];

const sortOptions = [
  { value: 'recent', label: 'Plus récents' },
  { value: 'popular', label: 'Plus populaires' },
  { value: 'trending', label: 'Tendances' },
];

export default function FilterBar({ filters, onFiltersChange, totalCount }: FilterBarProps) {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [hoveredBtn, setHoveredBtn] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpenDropdown(null);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const toggle = (key: DropdownKey) => setOpenDropdown(openDropdown === key ? null : key);

  const toggleArrayItem = (key: 'disciplines' | 'phases' | 'tags', item: string) => {
    const arr = filters[key];
    const next = arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];
    onFiltersChange({ ...filters, [key]: next });
  };

  const activeCount = filters.disciplines.length + filters.phases.length + filters.tags.length;

  const filterBtnStyle = (key: string, isActive: boolean) => ({
    display: 'flex' as const,
    alignItems: 'center' as const,
    gap: 8,
    padding: '10px 16px',
    fontSize: 13,
    fontWeight: 600 as const,
    borderRadius: 12,
    border: '1px solid',
    borderColor: isActive ? '#00366B' : hoveredBtn === key ? '#C3C6D1' : 'rgba(195,198,209,0.4)',
    background: isActive ? '#00366B' : '#fff',
    color: isActive ? '#fff' : '#424750',
    transition: 'all 0.2s ease',
    cursor: 'pointer' as const,
  });

  const dropdownStyle: React.CSSProperties = {
    position: 'absolute',
    top: 'calc(100% + 8px)',
    left: 0,
    background: '#fff',
    borderRadius: 16,
    boxShadow: '0 12px 40px rgba(0,0,0,0.1), 0 2px 8px rgba(0,0,0,0.04)',
    border: '1px solid rgba(195,198,209,0.15)',
    padding: 8,
    zIndex: 50,
    animation: 'scaleIn 0.2s ease-out',
    minWidth: 220,
  };

  return (
    <div ref={ref} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, marginBottom: 40 }}>
      {/* Search */}
      <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: 400 }}>
        <svg
          width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C3C6D1" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
          style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          placeholder="Rechercher un projet..."
          value={filters.search}
          onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
          style={{
            width: '100%',
            padding: '10px 16px 10px 42px',
            fontSize: 13,
            background: '#fff',
            border: '1px solid rgba(195,198,209,0.4)',
            borderRadius: 12,
            color: '#191C1E',
            transition: 'border-color 0.2s',
          }}
        />
      </div>

      {/* Disciplines */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => toggle('disciplines')}
          onMouseEnter={() => setHoveredBtn('disc')}
          onMouseLeave={() => setHoveredBtn(null)}
          style={filterBtnStyle('disc', filters.disciplines.length > 0)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
          </svg>
          Disciplines
          {filters.disciplines.length > 0 && (
            <span style={{
              width: 18, height: 18, borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)', fontSize: 10, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {filters.disciplines.length}
            </span>
          )}
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
            style={{ transform: openDropdown === 'disciplines' ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
        {openDropdown === 'disciplines' && (
          <div style={dropdownStyle}>
            <div style={{ padding: '8px 12px 12px', borderBottom: '1px solid rgba(195,198,209,0.12)' }}>
              <span style={{ fontSize: 10, fontWeight: 900, letterSpacing: '0.1em', color: '#737781', textTransform: 'uppercase' }}>
                Filtrer par discipline
              </span>
            </div>
            <div style={{ padding: 4, maxHeight: 240, overflowY: 'auto' }}>
              {allDisciplines.map((d) => (
                <label
                  key={d}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '8px 12px', borderRadius: 8, cursor: 'pointer',
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = '#F7F9FB')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <div style={{
                    width: 16, height: 16, borderRadius: 4,
                    border: `2px solid ${filters.disciplines.includes(d) ? '#00366B' : '#C3C6D1'}`,
                    background: filters.disciplines.includes(d) ? '#00366B' : '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.15s',
                  }}>
                    {filters.disciplines.includes(d) && (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </div>
                  <input type="checkbox" checked={filters.disciplines.includes(d)} onChange={() => toggleArrayItem('disciplines', d)} style={{ display: 'none' }} />
                  <span style={{ fontSize: 13, fontWeight: 500, color: '#424750' }}>{d}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Phases */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => toggle('phases')}
          onMouseEnter={() => setHoveredBtn('phases')}
          onMouseLeave={() => setHoveredBtn(null)}
          style={filterBtnStyle('phases', filters.phases.length > 0)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          Phases
          {filters.phases.length > 0 && (
            <span style={{
              width: 18, height: 18, borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)', fontSize: 10, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {filters.phases.length}
            </span>
          )}
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
            style={{ transform: openDropdown === 'phases' ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
        {openDropdown === 'phases' && (
          <div style={{ ...dropdownStyle, minWidth: 180 }}>
            <div style={{ padding: '8px 12px 12px', borderBottom: '1px solid rgba(195,198,209,0.12)' }}>
              <span style={{ fontSize: 10, fontWeight: 900, letterSpacing: '0.1em', color: '#737781', textTransform: 'uppercase' }}>
                Phase du projet
              </span>
            </div>
            <div style={{ padding: 4 }}>
              {phases.map((p) => (
                <button
                  key={p.value}
                  onClick={() => toggleArrayItem('phases', p.value)}
                  style={{
                    display: 'block', width: '100%', textAlign: 'left',
                    padding: '10px 14px', borderRadius: 8, fontSize: 13,
                    fontWeight: 600,
                    background: filters.phases.includes(p.value) ? '#00366B' : 'transparent',
                    color: filters.phases.includes(p.value) ? '#fff' : '#424750',
                    transition: 'all 0.15s',
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Tags */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => toggle('tags')}
          onMouseEnter={() => setHoveredBtn('tags')}
          onMouseLeave={() => setHoveredBtn(null)}
          style={filterBtnStyle('tags', filters.tags.length > 0)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
            <line x1="7" y1="7" x2="7.01" y2="7" />
          </svg>
          Tags
          {filters.tags.length > 0 && (
            <span style={{
              width: 18, height: 18, borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)', fontSize: 10, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {filters.tags.length}
            </span>
          )}
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
            style={{ transform: openDropdown === 'tags' ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
        {openDropdown === 'tags' && (
          <div style={{ ...dropdownStyle, minWidth: 280, padding: 16 }}>
            <p style={{ fontSize: 10, fontWeight: 900, letterSpacing: '0.1em', color: '#737781', textTransform: 'uppercase', marginBottom: 12 }}>
              Tags populaires
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleArrayItem('tags', tag)}
                  style={{
                    padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 600,
                    background: filters.tags.includes(tag) ? '#00366B' : '#ECEEF0',
                    color: filters.tags.includes(tag) ? '#fff' : '#424750',
                    transition: 'all 0.15s',
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sort */}
      <div style={{ position: 'relative', marginLeft: 8 }}>
        <button
          onClick={() => toggle('sort')}
          onMouseEnter={() => setHoveredBtn('sort')}
          onMouseLeave={() => setHoveredBtn(null)}
          style={{
            ...filterBtnStyle('sort', false),
            borderColor: hoveredBtn === 'sort' ? '#C3C6D1' : 'rgba(195,198,209,0.4)',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <polyline points="19 12 12 19 5 12" />
          </svg>
          {sortOptions.find((o) => o.value === filters.sortBy)?.label || 'Trier'}
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
            style={{ transform: openDropdown === 'sort' ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
        {openDropdown === 'sort' && (
          <div style={{ ...dropdownStyle, right: 0, left: 'auto', minWidth: 180 }}>
            {sortOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => { onFiltersChange({ ...filters, sortBy: opt.value }); setOpenDropdown(null); }}
                style={{
                  display: 'block', width: '100%', textAlign: 'left',
                  padding: '10px 14px', borderRadius: 8, fontSize: 13,
                  fontWeight: filters.sortBy === opt.value ? 700 : 500,
                  background: filters.sortBy === opt.value ? 'rgba(0,54,107,0.06)' : 'transparent',
                  color: filters.sortBy === opt.value ? '#00366B' : '#424750',
                  transition: 'all 0.15s',
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Clear */}
      {activeCount > 0 && (
        <button
          onClick={() => onFiltersChange({ ...filters, disciplines: [], phases: [], tags: [] })}
          style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 12px', fontSize: 12, fontWeight: 600, color: '#DC2626', borderRadius: 8 }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
          Effacer ({activeCount})
        </button>
      )}

      {/* Count */}
      <div style={{ marginLeft: 'auto' }}>
        <span style={{ fontSize: 13, color: '#737781' }}>
          <strong style={{ color: '#191C1E' }}>{totalCount}</strong> projets
        </span>
      </div>
    </div>
  );
}