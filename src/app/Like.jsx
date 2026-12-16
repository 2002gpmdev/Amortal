import Carousel from '../components/Carousel'
import img1 from '../assets/personasFelices.png'
import img2 from '../assets/personasFelices2.png'
import img3 from '../assets/personasFelices3.png'
import img4 from '../assets/personasFelices4.png'
import img5 from '../assets/personasFelices5.png'

const PHOTOS = [img1, img2, img3, img4, img5]

// Personas de ejemplo hasta tener backend
const PEOPLE = [
  { id: 1, name: 'Lucía', age: 26, city: 'Alicante' },
  { id: 2, name: 'Marta', age: 29, city: 'Valencia' },
  { id: 3, name: 'Carmen', age: 24, city: 'Murcia' },
  { id: 4, name: 'Elena', age: 31, city: 'Elche' },
  { id: 5, name: 'Paula', age: 27, city: 'Torrevieja' },
]

// TODO: abrir el perfil de la persona cuando exista la lógica
const handleOpenProfile = (id) => console.log('Abrir perfil:', id)

function Like() {
  return (
    <div className="likes">
      {PEOPLE.map((person) => (
        <article key={person.id} className="like-card">
          {/* carrusel pequeño */}
          <div className="like-photo">
            <Carousel images={PHOTOS} interval={4000} />
          </div>

          {/* nombre, edad y ciudad */}
          <div className="like-info">
            <h2>{person.name}, {person.age}</h2>
            <p>📍 {person.city}</p>
          </div>

          {/* botón */}
          <button
            type="button"
            className="like-btn"
            onClick={() => handleOpenProfile(person.id)}
          >
            Abrir perfil
          </button>
        </article>
      ))}
    </div>
  )
}

export default Like