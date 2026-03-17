export default function ProgressBar({ current, total, masteryScore }) {
  const pct = Math.round((current / total) * 100);
  return (
    <div style={{ padding: '0 0 8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <span style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 600 }}>
          Question {current} of {total}
        </span>
        <span style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 700 }}>
          Mastery {masteryScore}%
        </span>
      </div>
      <div style={{
        height: 8,
        background: 'var(--surface2)',
        borderRadius: 99,
        overflow: 'hidden',
        border: '1px solid var(--border)',
      }}>
        <div style={{
          height: '100%',
          width: `${pct}%`,
          background: `linear-gradient(90deg, var(--accent), var(--accent2))`,
          borderRadius: 99,
          transition: 'width 0.5s cubic-bezier(.4,0,.2,1)',
        }} />
      </div>
    </div>
  );
}
