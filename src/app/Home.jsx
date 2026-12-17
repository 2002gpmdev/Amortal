import { useState } from 'react'
import NavBar from '../components/NavBar'
import Profile from './Profile'
import Discover from './Discover'
import Like from './Like'
import Chats from './Chats'
import Settings from './Settings'

// Marcadores de posición: sustituye cada uno por su componente cuando exista
const SCREENS = {
  profile: <Profile />,
  discover: <Discover />,
  likes: <Like />,
  chats: <Chats />,
  settings: <Settings />,
}

function Home() {
  const [active, setActive] = useState('discover') // pantalla por defecto

  return (
    <div className="home">
      <main className="home-main">
        <section className="home-panel">{SCREENS[active]}</section>
      </main>

      <NavBar active={active} onChange={setActive} />
    </div>
  )
}

export default Home