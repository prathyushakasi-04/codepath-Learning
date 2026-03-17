export default function ConceptComplete({ concept, streak, daysLeft, onNext }) {
  return (
    <div className="fade-up" style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', minHeight: '70vh', textAlign: 'center',
      padding: '40px 24px',
    }}>
      {/* Badge */}
      <div className="pop-in" style={{
        width: 100, height: 100, borderRadius: '50%',
        background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 44, marginBottom: 24,
        boxShadow: '0 0 40px rgba(124,106,255,0.4)',
      }}>
        ⭐
      </div>

      <h2 style={{ fontSize: 28, fontWeight: 900, marginBottom: 8 }}>
        Concept Mastered!
      </h2>
      <p style={{ fontSize: 18, color: 'var(--muted)', marginBottom: 28 }}>
        You nailed <strong style={{ color: 'var(--text)' }}>{concept.title}</strong>
      </p>

      {/* Stats */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: 12, width: '100%', maxWidth: 340, marginBottom: 32,
      }}>
        <StatCard icon="🔥" label="Day streak" value={streak} color="var(--amber)" />
        <StatCard icon="📅" label="Days to finish" value={daysLeft} color="var(--accent)" />
      </div>

      <button onClick={onNext} style={{
        padding: '14px 36px',
        background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
        border: 'none', borderRadius: 99,
        color: '#fff', fontSize: 16, fontWeight: 800,
        cursor: 'pointer', fontFamily: 'var(--font)',
        transition: 'transform 0.15s, box-shadow 0.15s',
        boxShadow: '0 4px 20px rgba(124,106,255,0.35)',
      }}
      onMouseOver={e => { e.target.style.transform = 'scale(1.04)'; e.target.style.boxShadow = '0 6px 28px rgba(124,106,255,0.5)'; }}
      onMouseOut={e => { e.target.style.transform = 'scale(1)'; e.target.style.boxShadow = '0 4px 20px rgba(124,106,255,0.35)'; }}>
        Next concept →
      </button>
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      padding: '16px 12px',
    }}>
      <div style={{ fontSize: 22, marginBottom: 4 }}>{icon}</div>
      <div style={{ fontSize: 26, fontWeight: 900, color }}>{value}</div>
      <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600 }}>{label}</div>
    </div>
  );
}
