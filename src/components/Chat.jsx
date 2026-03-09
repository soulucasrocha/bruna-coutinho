import { useState, useRef, useEffect } from 'react'

function now() {
  const d = new Date()
  return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0')
}

const BOT_REPLIES = [
  'Claro! Posso te ajudar com isso 😊',
  'Ótima pergunta! Deixa eu verificar...',
  'Entendido! ✅',
  'Com certeza! Pode contar comigo 🙌',
  'Perfeito! Vou providenciar isso agora.',
]
let replyIdx = 0

function TypingDots() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 4,
      background: '#182533',
      borderRadius: '12px 12px 12px 4px',
      padding: '10px 14px',
      maxWidth: 60,
      alignSelf: 'flex-start',
    }}>
      {[0, 0.2, 0.4].map((delay, i) => (
        <span key={i} style={{
          width: 7, height: 7, background: '#8b9bb4',
          borderRadius: '50%', display: 'inline-block',
          animation: `typingDot 1.2s ease ${delay}s infinite`,
        }} />
      ))}
    </div>
  )
}

export default function Chat() {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Olá! Como posso ajudar? 😊', sent: false, time: now() },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [imgError, setImgError] = useState(false)
  const messagesRef = useRef(null)

  useEffect(() => {
    if (messagesRef.current)
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight
  }, [messages, typing])

  function send() {
    const text = input.trim()
    if (!text) return
    setInput('')
    setMessages(prev => [...prev, { id: Date.now(), text, sent: true, time: now() }])
    setTimeout(() => {
      setTyping(true)
      setTimeout(() => {
        setTyping(false)
        const reply = BOT_REPLIES[replyIdx % BOT_REPLIES.length]
        replyIdx++
        setMessages(prev => [...prev, { id: Date.now() + 1, text: reply, sent: false, time: now() }])
      }, 1200)
    }, 600)
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() }
  }

  return (
    <div style={{
      width: '100%',
      maxWidth: 420,
      background: '#17212b',
      borderRadius: 16,
      overflow: 'hidden',
      boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
      display: 'flex',
      flexDirection: 'column',
      height: '90vh',
      maxHeight: 700,
    }}>

      {/* Header */}
      <div style={{
        background: '#17212b',
        borderBottom: '1px solid #1e2c3a',
        padding: '10px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        flexShrink: 0,
      }}>
        <span style={{ color: '#2ea6ff', fontSize: 24, cursor: 'pointer', lineHeight: 1 }}>‹</span>

        <div style={{ position: 'relative' }}>
          <div style={{
            width: 40, height: 40, borderRadius: '50%',
            overflow: 'hidden', flexShrink: 0,
            background: 'linear-gradient(135deg, #2ea6ff, #1a7fcf)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {!imgError ? (
              <img
                src="/imagens/perfilbruna.jpeg"
                alt=""
                onError={() => setImgError(true)}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <span style={{ color: '#fff', fontSize: 18, fontWeight: 700 }}>B</span>
            )}
          </div>
          <span style={{
            position: 'absolute', bottom: 1, right: 1,
            width: 10, height: 10, background: '#4cd964',
            borderRadius: '50%', border: '2px solid #17212b',
          }} />
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ color: '#fff', fontSize: 15, fontWeight: 600 }}>Bruna Coutinho</div>
          <div style={{ color: '#4cd964', fontSize: 12, marginTop: 1 }}>online</div>
        </div>

        <div style={{ display: 'flex', gap: 16, color: '#8b9bb4' }}>
          <span style={{ fontSize: 20, cursor: 'pointer' }}>📞</span>
          <span style={{ fontSize: 20, cursor: 'pointer' }}>⋮</span>
        </div>
      </div>

      {/* Messages */}
      <div
        ref={messagesRef}
        style={{
          flex: 1,
          padding: '12px 10px',
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          background: '#0e1621',
          overflowY: 'auto',
          scrollBehavior: 'smooth',
        }}
      >
        <div style={{ textAlign: 'center', margin: '4px 0 10px' }}>
          <span style={{
            background: 'rgba(0,0,0,0.35)',
            color: '#aabbcc', fontSize: 12,
            padding: '3px 12px', borderRadius: 12,
          }}>Hoje</span>
        </div>

        {messages.map((msg, i) => {
          const prevSame = i > 0 && messages[i - 1].sent === msg.sent
          return (
            <div key={msg.id} style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: msg.sent ? 'flex-end' : 'flex-start',
              marginTop: prevSame ? 2 : 8,
            }}>
              <div style={{
                background: msg.sent ? '#2b5278' : '#182533',
                borderRadius: msg.sent ? '12px 4px 12px 12px' : '4px 12px 12px 12px',
                padding: '8px 12px 5px',
                maxWidth: '75%',
                wordBreak: 'break-word',
              }}>
                <div style={{ color: '#e8eaed', fontSize: 14.5, lineHeight: 1.55 }}>{msg.text}</div>
                <div style={{
                  color: msg.sent ? '#8899aa' : '#627d96',
                  fontSize: 11, textAlign: 'right', marginTop: 3,
                  display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4,
                }}>
                  {msg.time}
                  {msg.sent && <span style={{ color: '#2ea6ff', fontSize: 13 }}>✓✓</span>}
                </div>
              </div>
            </div>
          )
        })}

        {typing && <TypingDots />}
      </div>

      {/* Footer */}
      <div style={{
        background: '#17212b',
        borderTop: '1px solid #1e2c3a',
        padding: '8px 12px',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        flexShrink: 0,
      }}>
        <span style={{ color: '#8b9bb4', fontSize: 22, cursor: 'pointer', userSelect: 'none' }}>🙂</span>
        <input
          style={{
            flex: 1, background: '#0e1621', borderRadius: 20,
            padding: '10px 16px', color: '#e8eaed', fontSize: 14,
            border: 'none', outline: 'none', fontFamily: 'inherit',
          }}
          placeholder="Mensagem..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          maxLength={1000}
          autoComplete="off"
        />
        <span style={{ color: '#8b9bb4', fontSize: 22, cursor: 'pointer', userSelect: 'none' }}>📎</span>
        <button
          onClick={send}
          style={{
            width: 40, height: 40, background: '#2ea6ff', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: input.trim() ? 16 : 20, flexShrink: 0,
            cursor: 'pointer', border: 'none', color: '#fff',
          }}
        >{input.trim() ? '➤' : '🎤'}</button>
      </div>
    </div>
  )
}
