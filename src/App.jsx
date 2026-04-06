import { useState } from 'react'
import './index.css'

const choices = ['Rock', 'Paper', 'Scissor']
const emoji = { Rock: '🗿', Paper: '📄', Scissor: '✂️' }

function decideWinner(u, c) {
  if (!u || !c) return ''
  if (u === c) return 'tie'
  if (
    (u === 'Rock' && c === 'Scissor') ||
    (u === 'Scissor' && c === 'Paper') ||
    (u === 'Paper' && c === 'Rock')
  ) return 'win'
  return 'lose'
}

const resultConfig = {
  win:  { label: '🎉 You Win!',        color: '#2b8a3e', bg: '#ebfbee' },
  lose: { label: '😞 Computer Wins',   color: '#c92a2a', bg: '#fff5f5' },
  tie:  { label: '🤝 It\'s a Tie!',    color: '#495057', bg: '#f1f3f5' },
}

export default function App() {
  const [userMove, setUserMove] = useState('')
  const [compMove, setCompMove] = useState('')
  const [result, setResult]     = useState('')
  const [score, setScore]       = useState({ win: 0, lose: 0, tie: 0 })
  const [rounds, setRounds]     = useState(0)
  const [animKey, setAnimKey]   = useState(0)

  function handleClick(move) {
    const comp = choices[Math.floor(Math.random() * choices.length)]
    const outcome = decideWinner(move, comp)
    setUserMove(move)
    setCompMove(comp)
    setResult(outcome)
    setRounds(r => r + 1)
    setScore(s => ({ ...s, [outcome]: s[outcome] + 1 }))
    setAnimKey(k => k + 1)
  }

  function resetGame() {
    setUserMove('')
    setCompMove('')
    setResult('')
    setRounds(0)
    setScore({ win: 0, lose: 0, tie: 0 })
    setAnimKey(0)
  }

  const res = resultConfig[result]

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        {/* Header */}
        <div style={styles.header}>
          <div style={styles.badge}>Rock · Paper · Scissors</div>
          <h1 style={styles.title}>Game Arena</h1>
          <p style={styles.subtitle}>Choose your move and challenge the computer</p>
        </div>

        {/* Score Board */}
        <div style={styles.scoreboard}>
          {[
            { label: 'Wins',   value: score.win,  color: '#2b8a3e' },
            { label: 'Rounds', value: rounds,      color: '#343a40' },
            { label: 'Losses', value: score.lose,  color: '#c92a2a' },
          ].map(s => (
            <div key={s.label} style={styles.scoreItem}>
              <span style={{ ...styles.scoreValue, color: s.color }}>{s.value}</span>
              <span style={styles.scoreLabel}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Battle Display */}
        <div style={styles.battleSection} key={animKey}>
          <PlayerCard
            label="Computer"
            move={compMove}
            side="computer"
          />
          <div style={styles.vsTag}>VS</div>
          <PlayerCard
            label="You"
            move={userMove}
            side="player"
          />
        </div>

        {/* Result Banner */}
        <div style={{
          ...styles.resultBanner,
          opacity: result ? 1 : 0,
          transform: result ? 'translateY(0) scale(1)' : 'translateY(6px) scale(0.97)',
          backgroundColor: res?.bg || '#f1f3f5',
          color: res?.color || '#495057',
          border: `1.5px solid ${res?.color || '#dee2e6'}22`,
        }}>
          {res?.label || '—'}
        </div>

        {/* Buttons */}
        <div style={styles.buttonRow}>
          {choices.map(choice => (
            <MoveButton
              key={choice}
              choice={choice}
              active={userMove === choice}
              onClick={() => handleClick(choice)}
            />
          ))}
        </div>

        {/* Reset */}
        <button style={styles.resetBtn} onClick={resetGame}>
          ↺ Reset Game
        </button>
      </div>
    </div>
  )
}

function PlayerCard({ label, move, side }) {
  return (
    <div style={styles.playerCard}>
      <span style={styles.playerLabel}>{label}</span>
      <div style={{
        ...styles.emojiBox,
        fontSize: move ? 52 : 36,
        color: move ? '#212529' : '#ced4da',
        transform: move ? 'scale(1)' : 'scale(0.85)',
        transition: 'all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}>
        {move ? emoji[move] : (side === 'computer' ? '🤖' : '🙋')}
      </div>
      <span style={styles.moveName}>{move || '—'}</span>
    </div>
  )
}

function MoveButton({ choice, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        ...styles.moveBtn,
        backgroundColor: active ? '#343a40' : '#ffffff',
        color: active ? '#ffffff' : '#212529',
        border: active ? '2px solid #343a40' : '2px solid #dee2e6',
        transform: active ? 'translateY(-3px)' : 'translateY(0)',
        boxShadow: active
          ? '0 6px 16px rgba(0,0,0,0.15)'
          : '0 1px 3px rgba(0,0,0,0.08)',
      }}
      onMouseEnter={e => {
        if (!active) {
          e.currentTarget.style.borderColor = '#868e96'
          e.currentTarget.style.transform = 'translateY(-2px)'
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.10)'
        }
      }}
      onMouseLeave={e => {
        if (!active) {
          e.currentTarget.style.borderColor = '#dee2e6'
          e.currentTarget.style.transform = 'translateY(0)'
          e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.08)'
        }
      }}
    >
      <span style={{ fontSize: 28, display: 'block', marginBottom: 6 }}>{emoji[choice]}</span>
      <span style={{ fontWeight: 600, fontSize: 13 }}>{choice}</span>
    </button>
  )
}

const styles = {
  page: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    boxShadow: '0 8px 32px rgba(0,0,0,0.10), 0 1px 3px rgba(0,0,0,0.05)',
    padding: '40px 36px',
    width: '100%',
    maxWidth: 520,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 28,
    border: '1px solid #e9ecef',
  },
  header: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: '#868e96',
    backgroundColor: '#f1f3f5',
    padding: '5px 14px',
    borderRadius: 100,
    border: '1px solid #dee2e6',
  },
  title: {
    fontSize: 30,
    fontWeight: 800,
    color: '#212529',
    letterSpacing: '-0.5px',
  },
  subtitle: {
    fontSize: 14,
    color: '#868e96',
    fontWeight: 400,
  },
  scoreboard: {
    display: 'flex',
    gap: 0,
    width: '100%',
    backgroundColor: '#f8f9fa',
    borderRadius: 14,
    border: '1px solid #e9ecef',
    overflow: 'hidden',
  },
  scoreItem: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '14px 8px',
    borderRight: '1px solid #e9ecef',
    ':lastChild': { borderRight: 'none' },
  },
  scoreValue: {
    fontSize: 26,
    fontWeight: 800,
    lineHeight: 1,
  },
  scoreLabel: {
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    color: '#adb5bd',
    marginTop: 4,
  },
  battleSection: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    backgroundColor: '#f8f9fa',
    borderRadius: 16,
    border: '1px solid #e9ecef',
    padding: '20px 16px',
    gap: 8,
  },
  playerCard: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  playerLabel: {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: '#adb5bd',
  },
  emojiBox: {
    lineHeight: 1,
    userSelect: 'none',
  },
  moveName: {
    fontSize: 13,
    fontWeight: 600,
    color: '#495057',
    minHeight: 20,
  },
  vsTag: {
    fontSize: 13,
    fontWeight: 800,
    color: '#ced4da',
    letterSpacing: '0.1em',
    padding: '6px 12px',
    backgroundColor: '#ffffff',
    border: '1px solid #e9ecef',
    borderRadius: 8,
  },
  resultBanner: {
    width: '100%',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 700,
    padding: '14px 20px',
    borderRadius: 12,
    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
  buttonRow: {
    display: 'flex',
    gap: 12,
    width: '100%',
  },
  moveBtn: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px 8px',
    borderRadius: 14,
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
    outline: 'none',
    letterSpacing: '0.02em',
  },
  resetBtn: {
    backgroundColor: 'transparent',
    border: '1.5px solid #dee2e6',
    color: '#868e96',
    padding: '10px 24px',
    borderRadius: 10,
    fontSize: 13,
    fontWeight: 600,
    fontFamily: 'inherit',
    cursor: 'pointer',
    transition: 'all 0.18s ease',
    letterSpacing: '0.02em',
  },
}