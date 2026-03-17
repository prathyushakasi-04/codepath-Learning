import { useState } from 'react';

export default function VoiceTutor({ explanation, analogy, onDismiss, wrongCount }) {
  const [speaking, setSpeaking] = useState(false);
  const [spoken, setSpoken] = useState(false);

  const message = wrongCount >= 2 ? analogy : explanation;

  function speak() {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(message);
    utt.rate = 0.92;
    utt.pitch = 1.05;
    // Pick a friendly voice if available
    const voices = window.speechSynthesis.getVoices();
    const friendly = voices.find(v => v.name.includes('Samantha') || v.name.includes('Karen') || v.name.includes('Daniel') || v.lang === 'en-US');
    if (friendly) utt.voice = friendly;
    utt.onstart = () => setSpeaking(true);
    utt.onend = () => { setSpeaking(false); setSpoken(true); };
    window.speechSynthesis.speak(utt);
  }

  function stopSpeaking() {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }

  return (
    <div className="pop-in" style={{
      background: 'linear-gradient(135deg, #1e1b35 0%, #231f3d 100%)',
      border: '1.5px solid var(--accent)',
      borderRadius: 'var(--radius)',
      padding: '20px 22px',
      marginTop: 16,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Glow effect */}
      <div style={{
        position: 'absolute', top: -40, right: -40,
        width: 120, height: 120,
        background: 'var(--accent)', opacity: 0.08,
        borderRadius: '50%', pointerEvents: 'none',
      }} />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'var(--accent)', opacity: 0.15,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18, flexShrink: 0,
        }}>
          <span style={{ opacity: 1 }}>🤖</span>
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--accent)' }}>
            {wrongCount >= 2 ? "Let me explain it a different way!" : "Here's a hint!"}
          </div>
          <div style={{ fontSize: 11, color: 'var(--muted)' }}>
            {wrongCount >= 2 ? 'Real-world analogy' : 'AI Tutor'}
          </div>
        </div>
        <button onClick={onDismiss} style={{
          marginLeft: 'auto', background: 'none', border: 'none',
          color: 'var(--muted)', cursor: 'pointer', fontSize: 18,
          padding: '2px 6px', borderRadius: 6,
          transition: 'color 0.2s',
        }} onMouseOver={e => e.target.style.color = 'var(--text)'}
           onMouseOut={e => e.target.style.color = 'var(--muted)'}>
          ×
        </button>
      </div>

      {/* Message */}
      <p style={{
        fontSize: 15, lineHeight: 1.7, color: 'var(--text)',
        marginBottom: 16,
      }}>
        {message}
      </p>

      {/* Voice controls */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <button onClick={speaking ? stopSpeaking : speak} style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '8px 16px', borderRadius: 99,
          background: speaking ? 'var(--accent2)' : 'var(--accent)',
          border: 'none', color: '#fff',
          fontSize: 13, fontWeight: 700,
          cursor: 'pointer', fontFamily: 'var(--font)',
          transition: 'all 0.2s',
          animation: speaking ? 'pulse 1.2s ease infinite' : 'none',
        }}>
          <span style={{ fontSize: 16 }}>{speaking ? '⏹' : '🔊'}</span>
          {speaking ? 'Stop' : spoken ? 'Play again' : 'Read to me'}
        </button>

        {/* Sound wave when speaking */}
        {speaking && (
          <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
            {[1, 0.6, 0.8, 0.4, 0.9, 0.5, 0.7].map((h, i) => (
              <div key={i} style={{
                width: 3, borderRadius: 2,
                background: 'var(--accent)',
                height: `${h * 20}px`,
                animation: `pulse ${0.4 + i * 0.08}s ease infinite alternate`,
              }} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
