import Carousel from '../components/Carousel'
import img1 from '../assets/personasFelices.png'
import img2 from '../assets/personasFelices2.png'
import img3 from '../assets/personasFelices3.png'
import img4 from '../assets/personasFelices4.png'
import img5 from '../assets/personasFelices5.png'

const PHOTOS = [img1, img2, img3, img4, img5]

// Solo lo que se usa en la etiqueta sobre el carrusel (datos de ejemplo hasta tener backend)
const NAME = 'Gabriel'
const CITY = 'Valencia'
const BIRTHDATE = '1998-05-14'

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

const AGE = getAge(BIRTHDATE)

// TODO: abrir el editor de perfil cuando exista la lógica
const handleEditProfile = () => console.log('Editar perfil')

function Profile() {
  return (
    <div className="profile">
      {/* IZQUIERDA: carrusel de fotos */}
      <section className="profile-photos">
        <Carousel images={PHOTOS} interval={4000} />

        <div className="profile-photos-tag">
          <h2>{NAME}, {AGE}</h2>
          <p>📍 {CITY}</p>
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

        {/* SOBRE MÍ */}
        <article className="profile-card">
          <h3>Sobre mí</h3>
          <p className="profile-bio">
            Desarrollador, amante del cine y de las rutas de fin de semana.
            Busco a alguien con quien reír, viajar y no tomarse todo demasiado
            en serio.
          </p>
        </article>

        {/* DATOS PERSONALES */}
        <article className="profile-card">
          <h3>Datos personales</h3>
          <ul className="profile-list">
            <li className="profile-row">
              <span className="profile-row-icon" aria-hidden="true">📏</span>
              <div className="profile-row-text">
                <span className="profile-row-label">Altura</span>
                <span className="profile-row-value">178 cm</span>
              </div>
            </li>

            <li className="profile-row">
              <span className="profile-row-icon" aria-hidden="true">🙋</span>
              <div className="profile-row-text">
                <span className="profile-row-label">Me identifico como</span>
                <span className="profile-row-value">Hombre</span>
              </div>
            </li>

            <li className="profile-row">
              <span className="profile-row-icon" aria-hidden="true">💞</span>
              <div className="profile-row-text">
                <span className="profile-row-label">Orientación</span>
                <span className="profile-row-value">Heterosexual</span>
              </div>
            </li>
          </ul>
        </article>

        {/* LO QUE BUSCO */}
        <article className="profile-card">
          <h3>Lo que busco</h3>
          <ul className="profile-list">
            <li className="profile-row">
              <span className="profile-row-icon" aria-hidden="true">🎯</span>
              <div className="profile-row-text">
                <span className="profile-row-label">Busco</span>
                <span className="profile-row-value">Una relación seria</span>
              </div>
            </li>
          </ul>
        </article>

        {/* INTERESES */}
        <article className="profile-card">
          <h3>Intereses</h3>
          <div className="profile-chips">
            <span className="profile-chip">🎬 Cine</span>
            <span className="profile-chip">🥾 Senderismo</span>
            <span className="profile-chip">🎮 Videojuegos</span>
            <span className="profile-chip">🍕 Cocinar</span>
            <span className="profile-chip">✈️ Viajar</span>
            <span className="profile-chip">🎸 Música en directo</span>
            <span className="profile-chip">📚 Lectura</span>
            <span className="profile-chip">🏋️ Gimnasio</span>
            <span className="profile-chip">🐶 Perros</span>
            <span className="profile-chip">☕ Café</span>
            <span className="profile-chip">📷 Fotografía</span>
            <span className="profile-chip">🎲 Juegos de mesa</span>
            <span className="profile-chip">🏖️ Playa</span>
            <span className="profile-chip">🍷 Vinos</span>
            <span className="profile-chip">🎨 Arte</span>
            <span className="profile-chip">🚴 Ciclismo</span>
          </div>
        </article>

        {/* ESTILO DE VIDA */}
        <article className="profile-card">
          <h3>Estilo de vida</h3>
          <ul className="profile-list">
            <li className="profile-row">
              <span className="profile-row-icon" aria-hidden="true">🚬</span>
              <div className="profile-row-text">
                <span className="profile-row-label">Tabaco</span>
                <span className="profile-row-value">No fumo</span>
              </div>
            </li>

            <li className="profile-row">
              <span className="profile-row-icon" aria-hidden="true">🍷</span>
              <div className="profile-row-text">
                <span className="profile-row-label">Alcohol</span>
                <span className="profile-row-value">Socialmente</span>
              </div>
            </li>

            <li className="profile-row">
              <span className="profile-row-icon" aria-hidden="true">👶</span>
              <div className="profile-row-text">
                <span className="profile-row-label">Hijos</span>
                <span className="profile-row-value">Quiero hijos algún día</span>
              </div>
            </li>
          </ul>
        </article>
      </section>
    </div>
  )
}

export default Profile