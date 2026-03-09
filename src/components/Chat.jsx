import { useState, useRef, useEffect } from 'react'

const styles = {
  app: {
    width: '100%',
    maxWidth: '420px',
    background: '#17212b',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
    display: 'flex',
    flexDirection: 'column',
    height: '90vh',
    maxHeight: '700px',
  },
  header: {
    background: '#17212b',
    borderBottom: '1px solid #1e2c3a',
    padding: '12px 16px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexShrink: 0,
  },
  back: { color: '#2ea6ff', fontSize: '22px', cursor: 'pointer', lineHeight: 1 },
  avatar: {
    width: 40, height: 40, borderRadius: '50%',
    background: 'linear-gradient(135deg, #2ea6ff, #1a7fcf)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '18px', flexShrink: 0, overflow: 'hidden',
  },
  avatarImg: { width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' },
  info: { flex: 1 },
  name: { color: '#fff', fontSize: '15px', fontWeight: 600 },
  status: { color: '#2ea6ff', fontSize: '12px', marginTop: '1px' },
  menu: { color: '#8b9bb4', fontSize: '20px', cursor: 'pointer' },

  messages: {
    flex: 1,
    padding: '16px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    background: '#0e1621',
    overflowY: 'auto',
    scrollBehavior: 'smooth',
  },
  dateSep: { textAlign: 'center', color: '#627d96', fontSize: '12px', margin: '4px 0' },
  dateSepSpan: { background: '#0e1621', padding: '2px 10px', borderRadius: '10px' },

  bubble: {
    background: '#182533',
    borderRadius: '12px 12px 12px 4px',
    padding: '10px 14px',
    maxWidth: '85%',
    alignSelf: 'flex-start',
  },
  bubbleSent: {
    background: '#2b5278',
    borderRadius: '12px 12px 4px 12px',
    padding: '10px 14px',
    maxWidth: '85%',
    alignSelf: 'flex-end',
  },
  bubbleText: { color: '#e8eaed', fontSize: '14.5px', lineHeight: 1.55 },
  bubbleTime: { color: '#627d96', fontSize: '11px', textAlign: 'right', marginTop: '6px' },
  bubbleSentTime: { color: '#8899aa', fontSize: '11px', textAlign: 'right', marginTop: '6px' },

  typing: {
    display: 'flex', alignItems: 'center', gap: '4px',
    background: '#182533',
    borderRadius: '12px 12px 12px 4px',
    padding: '10px 14px',
    maxWidth: '60px',
    alignSelf: 'flex-start',
  },

  footer: {
    background: '#17212b',
    borderTop: '1px solid #1e2c3a',
    padding: '10px 12px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flexShrink: 0,
  },
  input: {
    flex: 1,
    background: '#0e1621',
    borderRadius: '20px',
    padding: '10px 16px',
    color: '#e8eaed',
    fontSize: '14px',
    border: 'none',
    outline: 'none',
    fontFamily: 'inherit',
  },
  sendBtn: {
    width: 40, height: 40,
    background: '#2ea6ff',
    borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '16px', flexShrink: 0,
    cursor: 'pointer', border: 'none', color: '#fff',
  },
  iconBtn: { color: '#8b9bb4', fontSize: '22px', cursor: 'pointer', userSelect: 'none' },
}

function now() {
  const d = new Date()
  return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0')
}

function TypingDots() {
  return (
    <div style={styles.typing}>
      <style>{`
        @keyframes typingDot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-4px); opacity: 1; }
        }
        .dot { width:7px; height:7px; background:#8b9bb4; border-radius:50%; display:inline-block; animation: typingDot 1.2s ease infinite; }
        .dot:nth-child(2) { animation-delay: 0.2s; }
        .dot:nth-child(3) { animation-delay: 0.4s; }
      `}</style>
      <span className="dot" />
      <span className="dot" />
      <span className="dot" />
    </div>
  )
}

export default function Chat() {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Olá! Como posso ajudar? 😊', sent: false, time: now() },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const messagesRef = useRef(null)

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight
    }
  }, [messages, typing])

  function send() {
    const text = input.trim()
    if (!text) return
    setInput('')

    const userMsg = { id: Date.now(), text, sent: true, time: now() }
    setMessages(prev => [...prev, userMsg])

    setTimeout(() => {
      setTyping(true)
      setTimeout(() => {
        setTyping(false)
        setMessages(prev => [
          ...prev,
          { id: Date.now() + 1, text: 'Mensagem recebida! ✅', sent: false, time: now() },
        ])
      }, 1200)
    }, 600)
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() }
  }

  return (
    <div style={styles.app}>
      {/* Header */}
      <div style={styles.header}>
        <span style={styles.back}>‹</span>
        <div style={styles.avatar}>
          <img
            src="/imagens/perfilbruna.jpeg"
            alt="avatar"
            style={styles.avatarImg}
            onError={e => { e.target.style.display = 'none' }}
          />
        </div>
        <div style={styles.info}>
          <div style={styles.name}>Nome</div>
          <div style={styles.status}>online</div>
        </div>
        <span style={styles.menu}>⋮</span>
      </div>

      {/* Messages */}
      <div style={styles.messages} ref={messagesRef}>
        <div style={styles.dateSep}>
          <span style={styles.dateSepSpan}>Hoje</span>
        </div>

        {messages.map(msg => (
          <div key={msg.id} style={msg.sent ? styles.bubbleSent : styles.bubble}>
            <div style={styles.bubbleText}>{msg.text}</div>
            <div style={msg.sent ? styles.bubbleSentTime : styles.bubbleTime}>
              {msg.time}{msg.sent ? ' ✓✓' : ''}
            </div>
          </div>
        ))}

        {typing && <TypingDots />}
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <span style={styles.iconBtn}>😊</span>
        <input
          style={styles.input}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Mensagem..."
          maxLength={300}
          autoComplete="off"
        />
        <span style={styles.iconBtn}>📎</span>
        <button style={styles.sendBtn} onClick={send}>➤</button>
      </div>
    </div>
  )
}
