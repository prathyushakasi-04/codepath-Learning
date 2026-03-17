export default function CodeBlock({ code }) {
  if (!code) return null;
  return (
    <div style={{
      background: '#0d0c14',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-sm)',
      padding: '14px 18px',
      margin: '12px 0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative top bar */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 3,
        background: 'linear-gradient(90deg, var(--accent), var(--accent2))',
      }} />
      <div style={{ display: 'flex', gap: 6, marginBottom: 10, marginTop: 2 }}>
        {['#ff5f57','#febc2e','#28c840'].map((c, i) => (
          <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c, opacity: 0.7 }} />
        ))}
      </div>
      <pre style={{
        fontFamily: 'var(--mono)',
        fontSize: 14,
        lineHeight: 1.7,
        color: '#e8e6f0',
        whiteSpace: 'pre-wrap',
        wordBreak: 'break-word',
      }}>
        {highlightSyntax(code)}
      </pre>
    </div>
  );
}

function highlightSyntax(code) {
  // Simple syntax highlighting via spans
  const lines = code.split('\n');
  return lines.map((line, i) => {
    const parts = [];
    let remaining = line;

    // Keywords
    const keywords = ['print', 'input', 'if', 'else', 'elif', 'for', 'while', 'def', 'return', 'in', 'and', 'or', 'not', 'True', 'False', 'None', 'import', 'from', 'break', 'continue'];

    // Very simple colorizer — wrap strings in green, keywords in purple, numbers in amber
    const tokenized = remaining
      .replace(/(\".*?\"|\'.*?\')/g, '<STR>$1</STR>')
      .replace(/\b(\d+\.?\d*)\b/g, '<NUM>$1</NUM>')
      .replace(new RegExp(`\\b(${keywords.join('|')})\\b`, 'g'), '<KW>$1</KW>');

    const segments = tokenized.split(/(<STR>.*?<\/STR>|<NUM>.*?<\/NUM>|<KW>.*?<\/KW>)/);

    return (
      <span key={i}>
        {segments.map((seg, j) => {
          if (seg.startsWith('<STR>')) return <span key={j} style={{ color: '#3ddc84' }}>{seg.replace(/<\/?STR>/g, '')}</span>;
          if (seg.startsWith('<NUM>')) return <span key={j} style={{ color: '#ffb547' }}>{seg.replace(/<\/?NUM>/g, '')}</span>;
          if (seg.startsWith('<KW>'))  return <span key={j} style={{ color: '#7c6aff' }}>{seg.replace(/<\/?KW>/g, '')}</span>;
          return <span key={j}>{seg}</span>;
        })}
        {i < lines.length - 1 ? '\n' : ''}
      </span>
    );
  });
}
