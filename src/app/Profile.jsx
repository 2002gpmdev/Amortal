import Carousel from '../components/Carousel'
import img1 from '../assets/personasFelices.png'
import img2 from '../assets/personasFelices2.png'
import img3 from '../assets/personasFelices3.png'
import img4 from '../assets/personasFelices4.png'
import img5 from '../assets/personasFelices5.png'

const PHOTOS = [img1, img2, img3, img4, img5]

// Datos de ejemplo hasta tener backend
const USER = {
  name: 'Gabriel',
  city: 'Valencia',
  birthdate: '1998-05-14',
  height: '178 cm',
  gender: 'Hombre',
  orientation: 'Heterosexual',
  bio: 'Desarrollador, amante del cine y de las rutas de fin de semana. Busco a alguien con quien reír, viajar y no tomarse todo demasiado en serio.',
  lookingFor: 'Una relación seria',
  interests: [
    '🎬 Cine', '🥾 Senderismo', '🎮 Videojuegos', '🍕 Cocinar',
    '✈️ Viajar', '🎸 Música en directo', '📚 Lectura', '🏋️ Gimnasio',
    '🐶 Perros', '☕ Café', '📷 Fotografía', '🎲 Juegos de mesa',
    '🏖️ Playa', '🍷 Vinos', '🎨 Arte', '🚴 Ciclismo',
  ],
  smoke: 'No fumo',
  drink: 'Socialmente',
  kids: 'Quiero hijos algún día',
}

const getAge = (birthdate) => {
  const born = new Date(`${birthdate}T00:00:00`)
  const today = new Date()
  let age = today.getFullYear() - born.getFullYear()
  const hadBirthday =
    today.getMonth() > born.getMonth() ||
    (today.getMonth() === born.getMonth() && today.getDate() >= born.getDate())
  if (!hadBirthday) age -= 1
  return age
}

const formatDate = (birthdate) =>
  new Date(`${birthdate}T00:00:00`).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

const AGE = getAge(USER.birthdate)

const PERSONAL_ROWS = [
  { icon: '🧑', label: 'Nombre', value: USER.name },
  { icon: '📍', label: 'Ciudad', value: USER.city },
  { icon: '🎂', label: 'Nacimiento', value: `${formatDate(USER.birthdate)} · ${AGE} años` },
  { icon: '📏', label: 'Altura', value: USER.height },
  { icon: '🙋', label: 'Me identifico como', value: USER.gender },
  { icon: '💞', label: 'Orientación', value: USER.orientation },
]

const LIFESTYLE_ROWS = [
  { icon: '🚬', label: 'Tabaco', value: USER.smoke },
  { icon: '🍷', label: 'Alcohol', value: USER.drink },
  { icon: '👶', label: 'Hijos', value: USER.kids },
]

// TODO: abrir el editor de perfil cuando exista la lógica
const handleEditProfile = () => console.log('Editar perfil')

function InfoRow({ icon, label, value }) {
  return (
    <li className="profile-row">
      <span className="profile-row-icon" aria-hidden="true">{icon}</span>
      <div className="profile-row-text">
        <span className="profile-row-label">{label}</span>
        <span className="profile-row-value">{value}</span>
      </div>
    </li>
  )
}

function Profile() {
  return (
    <div className="profile">
      {/* IZQUIERDA: carrusel de fotos */}
      <section className="profile-photos">
        <Carousel images={PHOTOS} interval={4000} />

        <div className="profile-photos-tag">
          <h2>{USER.name}, {AGE}</h2>
          <p>📍 {USER.city}</p>
        </div>
      </section>

      {/* DERECHA: información */}
      <section className="profile-info">
        <header className="profile-top">
          <h1>Mi perfil</h1>
          <button
            type="button"
            className="profile-btn profile-btn-main"
            onClick={handleEditProfile}
          >
            ✏️ Editar perfil
          </button>
        </header>

        <article className="profile-card">
          <h3>Sobre mí</h3>
          <p className="profile-bio">{USER.bio}</p>
        </article>

        <article className="profile-card">
          <h3>Datos personales</h3>
          <ul className="profile-list">
            {PERSONAL_ROWS.map((row) => <InfoRow key={row.label} {...row} />)}
          </ul>
        </article>

        <article className="profile-card">
          <h3>Lo que busco</h3>
          <ul className="profile-list">
            <InfoRow icon="🎯" label="Busco" value={USER.lookingFor} />
          </ul>
        </article>

        <article className="profile-card">
          <h3>Intereses</h3>
          <div className="profile-chips">
            {USER.interests.map((interest) => (
              <span key={interest} className="profile-chip">{interest}</span>
            ))}
          </div>
        </article>

        <article className="profile-card">
          <h3>Estilo de vida</h3>
          <ul className="profile-list">
            {LIFESTYLE_ROWS.map((row) => <InfoRow key={row.label} {...row} />)}
          </ul>
        </article>
      </section>
    </div>
  )
}

export default Profile