import { useState, useEffect, useRef } from 'react'
import Emojis from '../components/Emojis'
import imgThem from '../assets/personasFelices.png'
import imgMe from '../assets/personasFelices2.png'

// Datos de ejemplo hasta tener backend: luego se pedirán por chatId
const NAMES = { 1: 'Sara', 2: 'Andrea', 3: 'Nuria', 4: 'Irene', 5: 'Claudia', 6: 'Laura' }

const INITIAL_MESSAGES = [
  { id: 1, from: 'them', text: '¡Hola! Vi que también te gusta el cine 🎬', time: '20:41' },
  { id: 2, from: 'me', text: '¡Hola! Sí, soy de los que se queda a ver los créditos.', time: '20:43' },
  { id: 3, from: 'them', text: 'Jajaja, ¡yo también! ¿Cuál fue la última peli que viste?', time: '20:44' },
  { id: 4, from: 'me', text: 'Una de ciencia ficción que me dejó pensando varios días. ¿Y tú?', time: '20:47' },
  { id: 5, from: 'them', text: 'Yo vi una comedia romántica, no me juzgues 😅', time: '20:50' },
]

const nowTime = () =>
  new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })

function Chat({ chatId, onBack }) {
  const name = NAMES[chatId] ?? 'Sara' // de momento, cualquier id abre un chat
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [text, setText] = useState('')
  const [emojiOpen, setEmojiOpen] = useState(false)

  const listRef = useRef(null)
  const inputRef = useRef(null)

  // Siempre baja al último mensaje
  useEffect(() => {
    listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages])

  const handleSubmit = (e) => {
    e.preventDefault()
    const clean = text.trim()
    if (!clean) return

    // TODO: enviar el mensaje al backend con chatId
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), from: 'me', text: clean, time: nowTime() },
    ])
    setText('')
    setEmojiOpen(false)
  }

  const addEmoji = (emoji) => {
    setText((prev) => prev + emoji)
    inputRef.current.focus()
  }

  return (
    <div className="conv">
      {/* CABECERA */}
      <header className="conv-header">
        <button type="button" className="conv-back" onClick={onBack}>
          ← Chats
        </button>
        <img className="conv-avatar" src={imgThem} alt="" />
        <h2>{name}</h2>

        <button type="button" className="conv-report">
          🚩 Denunciar chat
        </button>
      </header>

      {/* MENSAJES */}
      <ul className="conv-list" ref={listRef}>
        {messages.map((m) => (
          <li key={m.id} className={`conv-msg ${m.from}`}>
            <img
              className="conv-avatar"
              src={m.from === 'me' ? imgMe : imgThem}
              alt=""
            />
            <div className="conv-bubble">
              <p>{m.text}</p>
              <time>{m.time}</time>
            </div>
          </li>
        ))}
      </ul>

      {/* BARRA PARA ESCRIBIR */}
      <form className="conv-composer" onSubmit={handleSubmit}>
        {emojiOpen && <Emojis onSelect={addEmoji} />}

        <button
          type="button"
          className="conv-emoji-toggle"
          aria-label="Abrir emojis"
          aria-expanded={emojiOpen}
          onClick={() => setEmojiOpen((open) => !open)}
        >
          😊
        </button>

        <input
          ref={inputRef}
          className="conv-input"
          type="text"
          autoComplete="off"
          placeholder="Escribe un mensaje..."
          aria-label="Mensaje"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && setEmojiOpen(false)}
        />

        <button type="submit" className="conv-send">
          Enviar
        </button>
      </form>
    </div>
  )
}

export default Chat