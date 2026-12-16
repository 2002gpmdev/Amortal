import { useState } from 'react'
import NavBar from '../components/NavBar'
import Profile from './Profile'

// Marcadores de posición: sustituye cada uno por su componente cuando exista
const SCREENS = {
  profile: <Profile />,
  discover: <h2>Discover</h2>,
  likes: <h2>Like</h2>,
  chats: <h2>Chats</h2>,
  settings: <h2>Settings</h2>,
}

function Home() {
  const [active, setActive] = useState('profile') // cámbialo a 'discover' cuando exista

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