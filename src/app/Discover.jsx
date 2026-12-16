import Carousel from '../components/Carousel'
import img1 from '../assets/personasFelices.png'
import img2 from '../assets/personasFelices2.png'
import img3 from '../assets/personasFelices3.png'
import img4 from '../assets/personasFelices4.png'
import img5 from '../assets/personasFelices5.png'

const PHOTOS = [img1, img2, img3, img4, img5]

// Persona de ejemplo hasta tener backend
const NAME = 'Lucía'
const CITY = 'Alicante'
const BIRTHDATE = '1999-09-03'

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

// TODO: enviar la reacción al backend y pasar a la siguiente persona
const handleReaction = (type) => console.log('Reacción:', type)

function Discover() {
  return (
    // "profile" reutiliza el layout de Profile; "discover" es para lo propio de esta pantalla
    <div className="profile discover">
      {/* IZQUIERDA: carrusel de fotos */}
      <section className="profile-photos">
        <Carousel images={PHOTOS} interval={4000} />

        <div className="profile-photos-tag">
          <h2>{NAME}, {AGE}</h2>
          <p>📍 {CITY}</p>
        </div>
      </section>

      {/* DERECHA: reacciones + información */}
      <section className="profile-info">
        {/* PANEL DE REACCIONES */}
        <div className="discover-actions">
          <button
            type="button"
            className="discover-action nope"
            onClick={() => handleReaction('nope')}
          >
            <span className="discover-action-icon" aria-hidden="true">✖️</span>
            <span className="discover-action-label">No me gusta</span>
          </button>

          <button
            type="button"
            className="discover-action like"
            onClick={() => handleReaction('like')}
          >
            <span className="discover-action-icon" aria-hidden="true">❤️</span>
            <span className="discover-action-label">Me gusta</span>
          </button>

          <button
            type="button"
            className="discover-action love"
            onClick={() => handleReaction('love')}
          >
            <span className="discover-action-icon" aria-hidden="true">💖</span>
            <span className="discover-action-label">Me encanta</span>
          </button>

  <button type="button" className="discover-action">
            <span className="discover-action-icon" aria-hidden="true">🚩</span>
            <span className="discover-action-label">Denunciar</span>
          </button>

        </div>

        {/* SOBRE ELLA */}
        <article className="profile-card">
          <h3>Sobre mí</h3>
          <p className="profile-bio">
            Fotógrafa y viajera. Me encanta el mar, el café de las mañanas y los
            planes improvisados. Si sabes cocinar, ya tienes media cita ganada.
          </p>
        </article>

        {/* DATOS PERSONALES */}
        <article className="profile-card">
          <h3>Datos personales</h3>
          <ul className="profile-list">
            <li className="profile-row">
              <span className="profile-row-icon" aria-hidden="true">📍</span>
              <div className="profile-row-text">
                <span className="profile-row-label">Ciudad</span>
                <span className="profile-row-value">Alicante</span>
              </div>
            </li>

            <li className="profile-row">
              <span className="profile-row-icon" aria-hidden="true">📏</span>
              <div className="profile-row-text">
                <span className="profile-row-label">Altura</span>
                <span className="profile-row-value">165 cm</span>
              </div>
            </li>

            <li className="profile-row">
              <span className="profile-row-icon" aria-hidden="true">🙋</span>
              <div className="profile-row-text">
                <span className="profile-row-label">Me identifico como</span>
                <span className="profile-row-value">Mujer</span>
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
                <span className="profile-row-value">Algo sin prisas</span>
              </div>
            </li>
          </ul>
        </article>

        {/* INTERESES */}
        <article className="profile-card">
          <h3>Intereses</h3>
          <div className="profile-chips">
            <span className="profile-chip">📷 Fotografía</span>
            <span className="profile-chip">🏖️ Playa</span>
            <span className="profile-chip">☕ Café</span>
            <span className="profile-chip">✈️ Viajar</span>
            <span className="profile-chip">🎬 Cine</span>
            <span className="profile-chip">🍷 Vinos</span>
            <span className="profile-chip">🐶 Perros</span>
            <span className="profile-chip">🎨 Arte</span>
            <span className="profile-chip">🧘 Yoga</span>
            <span className="profile-chip">📚 Lectura</span>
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
                <span className="profile-row-value">No lo tengo claro</span>
              </div>
            </li>
          </ul>
        </article>
      </section>
    </div>
  )
}

export default Discover