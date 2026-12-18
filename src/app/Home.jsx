import { useState } from 'react'
import NavBar from '../components/NavBar'
import Profile from './Profile'
import Discover from './Discover'
import Like from './Like'
import Chats from './Chats'
import Chat from './Chat'
import Settings from './Settings'

function Home() {
  const [active, setActive] = useState('discover') // pantalla por defecto
  const [chatId, setChatId] = useState(null) // chat abierto (null = lista de chats)

  // al cambiar de pestaña se cierra el chat abierto
  const handleTab = (id) => {
    setChatId(null)
    setActive(id)
  }

  const SCREENS = {
    profile: <Profile />,
    discover: <Discover />,
    likes: <Like />,
    chats:
      chatId === null
        ? <Chats onOpenChat={setChatId} />
        : <Chat key={chatId} chatId={chatId} onBack={() => setChatId(null)} />,
    settings: <Settings />,
  }

  return (
    <div className="home">
      <main className="home-main">
        <section className="home-panel">{SCREENS[active]}</section>
      </main>

      <NavBar active={active} onChange={handleTab} />
    </div>
  )
}

export default Home