const NAV_ITEMS = [
  { id: 'profile', icon: '👤', label: 'Profile' },
  { id: 'discover', icon: '🔍', label: 'Discover' },
  { id: 'likes', icon: '❤️', label: 'Like' },
  { id: 'chats', icon: '💬', label: 'Chats' },
  { id: 'settings', icon: '⚙️', label: 'Settings' },
]

function NavBar({ active, onChange }) {
  return (
    <nav className="navbar" aria-label="Navegación principal">
      {NAV_ITEMS.map(({ id, icon, label }) => (
        <button
          key={id}
          type="button"
          className={`nav-item ${active === id ? 'active' : ''}`}
          aria-current={active === id ? 'page' : undefined}
          onClick={() => onChange(id)}
        >
          <span className="nav-icon" aria-hidden="true">{icon}</span>
          <span className="nav-label">{label}</span>
        </button>
      ))}
    </nav>
  )
}

export default NavBar