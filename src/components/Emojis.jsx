const EMOJIS = [
  '😀', '😁', '😂', '🤣', '😊', '😍', '🥰', '😘',
  '😉', '😎', '🤩', '🥳', '😏', '😌', '🤗', '🤭',
  '😅', '😬', '🙄', '😴', '🤔', '😢', '😭', '😡',
  '👍', '👎', '👏', '🙌', '🙏', '💪', '👋', '🤝',
  '❤️', '💖', '💕', '💞', '💔', '🔥', '✨', '🎉',
  '🌹', '🍷', '☕', '🍕', '🎬', '🎶', '🌅', '🏖️',
]

// Selector de emojis reutilizable. Quien lo usa decide dónde colocarlo y qué hace con el emoji.
function Emojis({ onSelect }) {
  return (
    <div className="emojis" role="group" aria-label="Emojis">
      {EMOJIS.map((emoji) => (
        <button
          key={emoji}
          type="button"
          className="emojis-btn"
          onClick={() => onSelect(emoji)}
        >
          {emoji}
        </button>
      ))}
    </div>
  )
}

export default Emojis