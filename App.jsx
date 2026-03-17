import { useState } from 'react';
import SessionScreen from './components/SessionScreen.jsx';
import { CONCEPTS } from './data/questions.js';

export default function App() {
  const [screen, setScreen]         = useState('home');   // home | session | done
  const [conceptIndex, setConceptIndex] = useState(0);
  const [masteredIds, setMasteredIds]   = useState([]);
  const [streak] = useState(7);        // Would come from DB in production
  const [daysLeft, setDaysLeft] = useState(34);

  const currentConcept = CONCEPTS[conceptIndex];

  function startSession(idx) {
    setConceptIndex(idx);
    setScreen('session');
  }

  function handleConceptComplete() {
    setMasteredIds(prev => [...prev, currentConcept.id]);
    setDaysLeft(d => Math.max(1, d - 1));
    if (conceptIndex < CONCEPTS.length - 1) {
      setConceptIndex(conceptIndex + 1);
      setScreen('session');
    } else {
      setScreen('done');
    }
  }

  if (screen === 'session') {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
        {/* Top nav */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '14px 20px',
          borderBottom: '1px solid var(--border)',
          background: 'var(--surface)',
        }}>
          <button onClick={() => setScreen('home')} style={{
            background: 'none', border: 'none', color: 'var(--muted)',
            cursor: 'pointer', fontSize: 14, fontWeight: 700, fontFamily: 'var(--font)',
            display: 'flex', alignItems: 'center', gap: 6,
          }}>
            ← Back
          </button>
          <div style={{ fontWeight: 900, fontSize: 15, letterSpacing: '-0.3px' }}>
            <span style={{ color: 'var(--accent)' }}>Code</span>Path
          </div>
          <div style={{ fontSize: 13, color: 'var(--amber)', fontWeight: 700 }}>
            🔥 {streak}
          </div>
        </div>
        <SessionScreen
          concept={currentConcept}
          streak={streak}
          daysLeft={daysLeft}
          onConceptComplete={handleConceptComplete}
        />
      </div>
    );
  }

  if (screen === 'done') {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', padding: 24,
        textAlign: 'center',
      }}>
        <div style={{ fontSize: 64, marginBottom: 20 }}>🎉</div>
        <h1 style={{ fontSize: 32, fontWeight: 900, marginBottom: 8 }}>Session Complete!</h1>
        <p style={{ fontSize: 17, color: 'var(--muted)', marginBottom: 32 }}>
          You finished today's session. Come back tomorrow to keep your streak!
        </p>
        <button onClick={() => setScreen('home')} style={{
          padding: '14px 36px', borderRadius: 99,
          background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
          border: 'none', color: '#fff', fontSize: 16, fontWeight: 800,
          cursor: 'pointer', fontFamily: 'var(--font)',
        }}>
          Back to home
        </button>
      </div>
    );
  }

  // Home screen
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Header */}
      <div style={{
        padding: '20px 24px 0',
        borderBottom: '1px solid var(--border)',
        background: 'var(--surface)',
      }}>
        <div style={{ maxWidth: 640, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: '-0.5px' }}>
                <span style={{ color: 'var(--accent)' }}>Code</span>Path
              </div>
              <div style={{ fontSize: 13, color: 'var(--muted)' }}>Python Basics</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 22, fontWeight: 900, color: 'var(--amber)' }}>🔥 {streak}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)' }}>day streak</div>
            </div>
          </div>

          {/* Forecast bar */}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
            gap: 10, marginBottom: 20,
          }}>
            <StatCard label="Days to finish" value={daysLeft} color="var(--accent)" icon="📅" />
            <StatCard label="Concepts done" value={`${masteredIds.length}/52`} color="var(--green)" icon="✅" />
            <StatCard label="This module" value="M1" color="var(--amber)" icon="📚" />
          </div>
        </div>
      </div>

      {/* Concept list */}
      <div style={{ maxWidth: 640, margin: '0 auto', padding: '20px 16px' }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--muted)', marginBottom: 14, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          Module 1 · Getting Started
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {CONCEPTS.map((concept, idx) => {
            const mastered = masteredIds.includes(concept.id);
            const unlocked = idx === 0 || masteredIds.includes(CONCEPTS[idx - 1]?.id);
            const active = idx === conceptIndex && !mastered;

            return (
              <div key={concept.id} style={{
                background: mastered ? '#0f2a1a' : active ? 'var(--surface)' : 'var(--surface)',
                border: `1.5px solid ${mastered ? 'var(--green)' : active ? 'var(--accent)' : 'var(--border)'}`,
                borderRadius: 'var(--radius)',
                padding: '16px 18px',
                display: 'flex', alignItems: 'center', gap: 14,
                opacity: unlocked ? 1 : 0.45,
                transition: 'all 0.2s',
                cursor: unlocked && !mastered ? 'pointer' : 'default',
              }}
              onClick={() => unlocked && !mastered && startSession(idx)}
              onMouseOver={e => { if (unlocked && !mastered) e.currentTarget.style.borderColor = 'var(--accent)'; }}
              onMouseOut={e => { if (!mastered && !active) e.currentTarget.style.borderColor = 'var(--border)'; }}
              >
                {/* Icon */}
                <div style={{
                  width: 42, height: 42, borderRadius: '50%', flexShrink: 0,
                  background: mastered ? 'rgba(61,220,132,0.12)' : active ? 'rgba(124,106,255,0.12)' : 'var(--surface2)',
                  border: `1.5px solid ${mastered ? 'var(--green)' : active ? 'var(--accent)' : 'var(--border)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 18,
                }}>
                  {mastered ? '✓' : unlocked ? '▶' : '🔒'}
                </div>

                {/* Info */}
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 2 }}>{concept.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                    {concept.questions.length} questions ·{' '}
                    {Array.from({ length: concept.difficulty }).map((_, i) => <span key={i} style={{ color: 'var(--amber)' }}>★</span>)}
                  </div>
                </div>

                {/* Status */}
                <div style={{
                  fontSize: 12, fontWeight: 700, padding: '4px 10px', borderRadius: 99,
                  background: mastered ? 'rgba(61,220,132,0.12)' : active ? 'rgba(124,106,255,0.12)' : 'var(--surface2)',
                  color: mastered ? 'var(--green)' : active ? 'var(--accent)' : 'var(--muted)',
                  border: `1px solid ${mastered ? 'var(--green)' : active ? 'var(--accent)' : 'var(--border)'}`,
                }}>
                  {mastered ? 'Mastered' : active ? 'Start' : unlocked ? 'Unlocked' : 'Locked'}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer note */}
        <div style={{
          marginTop: 24, padding: '14px 16px',
          background: 'var(--surface)', borderRadius: 'var(--radius)',
          border: '1px solid var(--border)',
          fontSize: 13, color: 'var(--muted)', lineHeight: 1.6,
        }}>
          <strong style={{ color: 'var(--text)' }}>30 minutes a day</strong> keeps the streak alive.
          At your current pace you'll finish Python Basics in{' '}
          <strong style={{ color: 'var(--accent)' }}>{daysLeft} days</strong>.
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, color, icon }) {
  return (
    <div style={{
      background: 'var(--surface2)',
      borderRadius: 'var(--radius-sm)',
      padding: '12px 14px',
      border: '1px solid var(--border)',
    }}>
      <div style={{ fontSize: 14, marginBottom: 3 }}>{icon}</div>
      <div style={{ fontSize: 20, fontWeight: 900, color }}>{value}</div>
      <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>{label}</div>
    </div>
  );
}
