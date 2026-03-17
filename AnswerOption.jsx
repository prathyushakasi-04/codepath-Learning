export default function AnswerOption({ label, selected, correct, incorrect, disabled, onClick }) {
  let bg = 'var(--surface2)';
  let border = 'var(--border)';
  let color = 'var(--text)';

  if (correct)   { bg = '#0f2a1a'; border = 'var(--green)'; color = 'var(--green)'; }
  if (incorrect) { bg = '#2a0f15'; border = 'var(--red)';   color = 'var(--red)'; }
  if (selected && !correct && !incorrect) { bg = '#1e1a38'; border = 'var(--accent)'; }

  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={correct ? 'pop-in' : incorrect ? '' : ''}
      style={{
        width: '100%',
        padding: '13px 18px',
        background: bg,
        border: `1.5px solid ${border}`,
        borderRadius: 'var(--radius-sm)',
        color,
        fontFamily: 'var(--font)',
        fontSize: 15,
        fontWeight: 600,
        textAlign: 'left',
        cursor: disabled ? 'default' : 'pointer',
        transition: 'all 0.2s',
        animation: incorrect ? 'shake 0.4s ease' : 'none',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}
      onMouseOver={e => { if (!disabled) e.currentTarget.style.borderColor = 'var(--accent)'; }}
      onMouseOut={e => { if (!disabled && !correct && !incorrect && !selected) e.currentTarget.style.borderColor = 'var(--border)'; }}
    >
      <span style={{
        width: 26, height: 26, borderRadius: '50%',
        background: correct ? 'var(--green)' : incorrect ? 'var(--red)' : 'var(--surface)',
        border: `1px solid ${border}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 13, flexShrink: 0,
        color: correct || incorrect ? '#fff' : 'var(--muted)',
      }}>
        {correct ? '✓' : incorrect ? '✗' : ''}
      </span>
      {label}
    </button>
  );
}
