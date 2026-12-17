import Carousel from '../components/Carousel'
import img1 from '../assets/personasFelices.png'
import img2 from '../assets/personasFelices2.png'
import img3 from '../assets/personasFelices3.png'
import img4 from '../assets/personasFelices4.png'
import img5 from '../assets/personasFelices5.png'

const PHOTOS = [img1, img2, img3, img4, img5]

// Personas de ejemplo hasta tener backend
const PEOPLE = [
  { id: 1, name: 'Sara', age: 28, city: 'Valencia' },
  { id: 2, name: 'Andrea', age: 25, city: 'Alicante' },
  { id: 3, name: 'Nuria', age: 30, city: 'Castellón' },
  { id: 4, name: 'Irene', age: 27, city: 'Murcia' },
  { id: 5, name: 'Claudia', age: 32, city: 'Elche' },
  { id: 6, name: 'Laura', age: 26, city: 'Gandia' },
]

// TODO: abrir la conversación cuando exista la lógica
const handleOpenChat = (id) => console.log('Abrir chat:', id)

function Chats() {
  return (
    <div className="chats">
      {PEOPLE.map((person) => (
        <article key={person.id} className="chat-card">
          {/* carrusel pequeño */}
          <div className="chat-photo">
            <Carousel images={PHOTOS} interval={4000} />
          </div>

          {/* nombre, edad y ciudad */}
          <div className="chat-info">
            <h2>{person.name}, {person.age}</h2>
            <p>📍 {person.city}</p>
          </div>

          {/* botón */}
          <button
            type="button"
            className="chat-btn"
            onClick={() => handleOpenChat(person.id)}
          >
            Abrir chat
          </button>
        </article>
      ))}
    </div>
  )
}

export default Chats