import { useState, useEffect } from 'react';
import ProgressBar from './ProgressBar.jsx';
import CodeBlock from './CodeBlock.jsx';
import AnswerOption from './AnswerOption.jsx';
import VoiceTutor from './VoiceTutor.jsx';
import ConceptComplete from './ConceptComplete.jsx';
import { TYPE_LABELS } from '../data/questions.js';

export default function SessionScreen({ concept, streak, daysLeft, onConceptComplete }) {
  const questions = concept.questions;

  const [qIndex, setQIndex]           = useState(0);
  const [selected, setSelected]       = useState(null);
  const [answered, setAnswered]       = useState(false);
  const [wrongCount, setWrongCount]   = useState(0);
  const [showTutor, setShowTutor]     = useState(false);
  const [masteryScore, setMastery]    = useState(0);
  const [correctStreak, setCorrectStreak] = useState(0);
  const [complete, setComplete]       = useState(false);
  const [confused, setConfused]       = useState(false);

  const q = questions[qIndex];
  const isCorrect = selected === q?.answer;

  // Reset state when question changes
  useEffect(() => {
    setSelected(null);
    setAnswered(false);
    setShowTutor(false);
    setConfused(false);
  }, [qIndex]);

  function handleSelect(option) {
    if (answered) return;
    setSelected(option);
    setAnswered(true);

    if (option === q.answer) {
      // Correct
      const newStreak = correctStreak + 1;
      setCorrectStreak(newStreak);
      const newMastery = Math.min(100, masteryScore + Math.round(100 / questions.length));
      setMastery(newMastery);
      setShowTutor(false);
    } else {
      // Wrong
      const newWrong = wrongCount + 1;
      setWrongCount(newWrong);
      setCorrectStreak(0);
      // Show tutor after first wrong answer
      setTimeout(() => setShowTutor(true), 500);
    }
  }

  function handleNext() {
    if (qIndex < questions.length - 1) {
      setQIndex(qIndex + 1);
      setWrongCount(0);
    } else {
      setComplete(true);
    }
  }

  if (complete) {
    return (
      <ConceptComplete
        concept={concept}
        streak={streak}
        daysLeft={daysLeft}
        onNext={onConceptComplete}
      />
    );
  }

  return (
    <div className="fade-up" style={{ maxWidth: 640, margin: '0 auto', padding: '24px 16px' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <div style={{
          padding: '4px 12px', borderRadius: 99,
          background: 'var(--surface2)', border: '1px solid var(--border)',
          fontSize: 12, fontWeight: 700, color: 'var(--muted)',
        }}>
          {concept.module}
        </div>
        <h1 style={{ fontSize: 18, fontWeight: 900, flex: 1 }}>{concept.title}</h1>

        {/* Confused button */}
        <button
          onClick={() => { setConfused(true); setShowTutor(true); }}
          style={{
            padding: '6px 12px', borderRadius: 99,
            background: confused ? '#2a1f0f' : 'var(--surface2)',
            border: `1.5px solid ${confused ? 'var(--amber)' : 'var(--border)'}`,
            color: confused ? 'var(--amber)' : 'var(--muted)',
            fontSize: 12, fontWeight: 700, cursor: 'pointer',
            fontFamily: 'var(--font)', transition: 'all 0.2s',
          }}>
          😕 I'm confused
        </button>
      </div>

      {/* Progress */}
      <ProgressBar current={qIndex + 1} total={questions.length} masteryScore={masteryScore} />

      {/* Difficulty stars */}
      <div style={{ marginTop: 8, marginBottom: 20, display: 'flex', gap: 3 }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} style={{
            fontSize: 12,
            color: i < concept.difficulty ? 'var(--amber)' : 'var(--border)',
          }}>★</span>
        ))}
        <span style={{ fontSize: 12, color: 'var(--muted)', marginLeft: 6 }}>difficulty</span>
      </div>

      {/* Question card */}
      <div className="slide-in" style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '22px 24px',
        marginBottom: 16,
      }}>
        {/* Question type badge */}
        <div style={{
          display: 'inline-block',
          padding: '3px 10px', borderRadius: 99, marginBottom: 12,
          background: 'var(--surface2)', border: '1px solid var(--border)',
          fontSize: 12, fontWeight: 700, color: 'var(--accent)',
        }}>
          {TYPE_LABELS[q.type] || q.type}
        </div>

        {/* Code block */}
        {q.code && <CodeBlock code={q.code} />}

        {/* Question text */}
        <p style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.5, marginBottom: 20 }}>
          {q.question}
        </p>

        {/* Answer options */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {q.options.map((option) => (
            <AnswerOption
              key={option}
              label={option}
              selected={selected === option}
              correct={answered && option === q.answer}
              incorrect={answered && selected === option && option !== q.answer}
              disabled={answered}
              onClick={() => handleSelect(option)}
            />
          ))}
        </div>

        {/* Explanation after correct answer */}
        {answered && isCorrect && (
          <div className="pop-in" style={{
            marginTop: 16,
            padding: '12px 16px',
            background: '#0f2a1a',
            border: '1.5px solid var(--green)',
            borderRadius: 'var(--radius-sm)',
          }}>
            <div style={{ fontWeight: 800, color: 'var(--green)', marginBottom: 4, fontSize: 14 }}>
              ✓ Correct!
            </div>
            <p style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.6 }}>
              {q.explanation}
            </p>
          </div>
        )}
      </div>

      {/* Voice tutor — shows on wrong answer or confused */}
      {showTutor && (
        <VoiceTutor
          explanation={q.explanation}
          analogy={concept.analogy}
          wrongCount={wrongCount}
          onDismiss={() => setShowTutor(false)}
        />
      )}

      {/* Next button */}
      {answered && (
        <div className="fade-up" style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
          <button onClick={handleNext} style={{
            padding: '12px 28px',
            background: isCorrect
              ? 'linear-gradient(135deg, var(--green), #2aaa6a)'
              : 'linear-gradient(135deg, var(--accent), var(--accent2))',
            border: 'none', borderRadius: 99,
            color: '#fff', fontSize: 15, fontWeight: 800,
            cursor: 'pointer', fontFamily: 'var(--font)',
            transition: 'transform 0.15s',
            boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
          }}
          onMouseOver={e => e.target.style.transform = 'scale(1.04)'}
          onMouseOut={e => e.target.style.transform = 'scale(1)'}>
            {qIndex < questions.length - 1 ? 'Next question →' : 'Finish concept ✓'}
          </button>
        </div>
      )}

      {/* Streak badge */}
      <div style={{
        marginTop: 24,
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '8px 14px',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 99, width: 'fit-content',
      }}>
        <span style={{ fontSize: 16 }}>🔥</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--amber)' }}>{streak} day streak</span>
        <span style={{ color: 'var(--border)', fontSize: 12 }}>·</span>
        <span style={{ fontSize: 13, color: 'var(--muted)' }}>
          {daysLeft} days to finish
        </span>
      </div>
    </div>
  );
}
