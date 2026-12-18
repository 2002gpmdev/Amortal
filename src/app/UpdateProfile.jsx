import { useState, useEffect, useRef } from 'react'
import Emojis from '../components/Emojis'
import { CITIES } from '../data/cities.js'
import { GENDERS } from '../data/genders.js'
import img1 from '../assets/personasFelices.png'
import img2 from '../assets/personasFelices2.png'
import img3 from '../assets/personasFelices3.png'
import img4 from '../assets/personasFelices4.png'
import img5 from '../assets/personasFelices5.png'

const MAX_PHOTOS = 5
const MAX_BIO = 300
const MAX_INTERESTS = 20

const ORIENTATIONS = [
  'Heterosexual', 'Gay', 'Lesbiana', 'Bisexual',
  'Pansexual', 'Asexual', 'Otra', 'Prefiero no decirlo',
]
const LOOKING_FOR = [
  'Una relación seria', 'Algo casual', 'Amistad',
  'Todavía no lo sé', 'Prefiero no decirlo',
]
const SMOKE = ['No fumo', 'Fumo a veces', 'Fumo', 'Lo estoy dejando']
const DRINK = ['No bebo', 'Socialmente', 'Con frecuencia']
const KIDS = ['Quiero hijos algún día', 'No quiero hijos', 'Ya tengo hijos', 'No lo tengo claro']

// Datos fijos: no se pueden editar (datos de ejemplo hasta tener backend)
const LOCKED = [
  { icon: '🧑', label: 'Nombre', value: 'Gabriel' },
  { icon: '🎂', label: 'Fecha de nacimiento', value: '14 de mayo de 1998' },
  { icon: '📏', label: 'Altura', value: '178 cm' },
]

// Datos editables de ejemplo hasta tener backend
const INITIAL_FORM = {
  bio: 'Desarrollador, amante del cine y de las rutas de fin de semana. Busco a alguien con quien reír, viajar y no tomarse todo demasiado en serio.',
  gender: 'Hombre',
  orientation: 'Heterosexual',
  lookingFor: 'Una relación seria',
  smoke: 'No fumo',
  drink: 'Socialmente',
  kids: 'Quiero hijos algún día',
}
const INITIAL_CITY = 'Valencia'
const INITIAL_INTERESTS = [
  '🎬 Cine', '🥾 Senderismo', '🎮 Videojuegos', '🍕 Cocinar',
  '✈️ Viajar', '🎸 Música en directo', '📚 Lectura', '🏋️ Gimnasio',
  '🐶 Perros', '☕ Café', '📷 Fotografía', '🎲 Juegos de mesa',
  '🏖️ Playa', '🍷 Vinos', '🎨 Arte', '🚴 Ciclismo',
]
const INITIAL_PHOTOS = [img1, img2, img3, img4, img5].map((url) => ({ url }))

// onBack la pasa Home: vuelve al perfil
function UpdateProfile({ onBack }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [city, setCity] = useState(INITIAL_CITY)
  const [cityQuery, setCityQuery] = useState(INITIAL_CITY)
  const [cityOpen, setCityOpen] = useState(false)
  const [interests, setInterests] = useState(INITIAL_INTERESTS)
  const [newInterest, setNewInterest] = useState('')
  const [photos, setPhotos] = useState(
    Array.from({ length: MAX_PHOTOS }, (_, i) => INITIAL_PHOTOS[i] ?? null)
  )
  const [photoSlot, setPhotoSlot] = useState(null)
  const [bioEmojiOpen, setBioEmojiOpen] = useState(false)
  const [interestEmojiOpen, setInterestEmojiOpen] = useState(false)
  const [errors, setErrors] = useState({})

  const fileInput = useRef(null)
  const bioInput = useRef(null)
  const interestInput = useRef(null)
  const photosRef = useRef(photos)

  // al salir del editor se liberan las fotos nuevas que quedaran en memoria
  useEffect(() => {
    photosRef.current = photos
  }, [photos])

  useEffect(() => {
    return () => {
      photosRef.current.forEach((p) => p?.file && URL.revokeObjectURL(p.url))
    }
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  // --- Sobre mí ---
  const addBioEmoji = (emoji) => {
    setForm((prev) =>
      prev.bio.length + emoji.length <= MAX_BIO
        ? { ...prev, bio: prev.bio + emoji }
        : prev
    )
    bioInput.current.focus()
  }

  // --- Ciudad ---
  const filteredCities = CITIES.filter((c) =>
    c.toLowerCase().includes(cityQuery.toLowerCase())
  )

  const selectCity = (c) => {
    setCity(c)
    setCityQuery(c)
    setCityOpen(false)
  }

  // --- Intereses ---
  const addInterest = () => {
    const clean = newInterest.trim()
    if (!clean || interests.length >= MAX_INTERESTS) return
    if (interests.some((i) => i.toLowerCase() === clean.toLowerCase())) return
    setInterests((prev) => [...prev, clean])
    setNewInterest('')
    setInterestEmojiOpen(false)
  }

  const removeInterest = (interest) => {
    setInterests((prev) => prev.filter((i) => i !== interest))
  }

  const addInterestEmoji = (emoji) => {
    setNewInterest((prev) => prev + emoji)
    interestInput.current.focus()
  }

  // --- Fotos ---
  const openFilePicker = (slot) => {
    setPhotoSlot(slot)
    fileInput.current.click()
  }

  const handleFile = (e) => {
    const file = e.target.files[0]
    e.target.value = '' // permite elegir el mismo archivo otra vez
    if (!file || !file.type.startsWith('image/')) return

    const old = photos[photoSlot]
    if (old?.file) URL.revokeObjectURL(old.url)

    const next = [...photos]
    next[photoSlot] = { url: URL.createObjectURL(file), file }
    setPhotos(next)
  }

  const removePhoto = (slot) => {
    const old = photos[slot]
    if (old?.file) URL.revokeObjectURL(old.url)

    const next = [...photos]
    next[slot] = null
    setPhotos(next)
  }

  // --- Validación y envío ---
  const validate = () => {
    const e = {}
    if (!CITIES.includes(city)) e.city = 'Elige una ubicación de la lista'
    if (!photos.some(Boolean)) e.photos = 'Deja al menos 1 foto'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return

    // TODO: enviar los cambios al backend (FormData con las fotos nuevas)
    console.log('Perfil actualizado:', {
      ...form,
      city,
      interests,
      photos: photos.filter(Boolean).length,
    })
    onBack()
  }

  return (
    <form className="update" onSubmit={handleSubmit} noValidate>
      {/* CABECERA */}
      <header className="update-top">
        <div>
          <h1>Editar perfil</h1>
          <p className="update-hint">
            Tu nombre, tu fecha de nacimiento y tu altura no se pueden cambiar.
          </p>
        </div>

        <div className="update-actions">
          <button type="button" className="update-btn" onClick={onBack}>
            Cancelar
          </button>
          <button type="submit" className="update-btn update-btn-main">
            Guardar cambios
          </button>
        </div>
      </header>

      <div className="update-body">
        {/* COLUMNA IZQUIERDA */}
        <div className="update-col">
          {/* FOTOS */}
          <section className="update-card">
            <h3>Fotos (mínimo 1, máximo {MAX_PHOTOS})</h3>

            <div className="update-photos">
              {photos.map((photo, i) =>
                photo ? (
                  <div key={i} className="update-slot filled">
                    <img src={photo.url} alt={`Foto ${i + 1}`} />
                    <button
                      type="button"
                      className="update-slot-remove"
                      aria-label={`Eliminar foto ${i + 1}`}
                      onClick={() => removePhoto(i)}
                    >
                      ×
                    </button>
                  </div>
                ) : (
                  <button
                    key={i}
                    type="button"
                    className="update-slot empty"
                    aria-label={`Añadir foto ${i + 1}`}
                    onClick={() => openFilePicker(i)}
                  >
                    <span>+</span>
                  </button>
                )
              )}
            </div>

            {errors.photos && <span className="update-error">{errors.photos}</span>}
            <input ref={fileInput} type="file" accept="image/*" hidden onChange={handleFile} />
          </section>

          {/* SOBRE MÍ */}
          <section className="update-card">
            <div className="update-card-head">
              <h3>Sobre mí</h3>
              <span className="update-counter">{form.bio.length}/{MAX_BIO}</span>
            </div>

            <div className="update-emoji-wrap">
              <textarea
                ref={bioInput}
                className="update-control update-textarea"
                name="bio"
                rows={4}
                maxLength={MAX_BIO}
                placeholder="Cuéntales algo sobre ti"
                aria-label="Sobre mí"
                value={form.bio}
                onChange={handleChange}
              />

              <button
                type="button"
                className="update-emoji-toggle update-emoji-corner"
                aria-label="Abrir emojis"
                aria-expanded={bioEmojiOpen}
                onClick={() => setBioEmojiOpen((open) => !open)}
              >
                😊
              </button>

              {bioEmojiOpen && <Emojis onSelect={addBioEmoji} />}
            </div>
          </section>

          {/* INTERESES */}
          <section className="update-card">
            <div className="update-card-head">
              <h3>Intereses</h3>
              <span className="update-counter">{interests.length}/{MAX_INTERESTS}</span>
            </div>

            <div className="update-chips">
              {interests.map((interest) => (
                <span key={interest} className="update-chip">
                  {interest}
                  <button
                    type="button"
                    className="update-chip-remove"
                    aria-label={`Quitar ${interest}`}
                    onClick={() => removeInterest(interest)}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>

            <div className="update-emoji-wrap update-add-row">
              <button
                type="button"
                className="update-emoji-toggle"
                aria-label="Abrir emojis"
                aria-expanded={interestEmojiOpen}
                onClick={() => setInterestEmojiOpen((open) => !open)}
              >
                😊
              </button>

              <input
                ref={interestInput}
                className="update-control"
                type="text"
                autoComplete="off"
                maxLength={30}
                placeholder="Añade un interés"
                aria-label="Nuevo interés"
                value={newInterest}
                onChange={(e) => setNewInterest(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addInterest()
                  }
                }}
              />

              <button type="button" className="update-btn" onClick={addInterest}>
                Añadir
              </button>

              {interestEmojiOpen && <Emojis onSelect={addInterestEmoji} />}
            </div>
          </section>
        </div>

        {/* COLUMNA DERECHA */}
        <div className="update-col">
          {/* DATOS FIJOS (solo lectura) */}
          <section className="update-card update-locked">
            <h3>Datos que no se pueden cambiar</h3>

            <ul className="update-locked-list">
              {LOCKED.map(({ icon, label, value }) => (
                <li key={label} className="update-locked-row">
                  <span className="update-locked-icon" aria-hidden="true">{icon}</span>
                  <div className="update-locked-text">
                    <span className="update-locked-label">{label}</span>
                    <span className="update-locked-value">{value}</span>
                  </div>
                  <span className="update-lock" aria-hidden="true">🔒</span>
                </li>
              ))}
            </ul>
          </section>

          {/* DATOS PERSONALES */}
          <section className="update-card">
            <h3>Datos personales</h3>

            <div className="update-field update-combo">
              <label htmlFor="city">Ciudad</label>
              <input
                id="city"
                className="update-control"
                type="text"
                autoComplete="off"
                placeholder="Busca tu ciudad"
                value={cityQuery}
                onChange={(e) => {
                  setCityQuery(e.target.value)
                  setCity('')
                  setCityOpen(true)
                }}
                onFocus={() => setCityOpen(true)}
                onBlur={() => setCityOpen(false)}
              />

              {cityOpen && (
                <ul className="update-options" role="listbox">
                  {filteredCities.length === 0 && (
                    <li className="update-option-empty">Sin resultados</li>
                  )}
                  {filteredCities.map((c) => (
                    <li
                      key={c}
                      role="option"
                      onMouseDown={(e) => {
                        e.preventDefault()
                        selectCity(c)
                      }}
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              )}

              {errors.city && <span className="update-error">{errors.city}</span>}
            </div>

            <div className="update-field">
              <label htmlFor="gender">Me identifico como</label>
              <select
                id="gender"
                className="update-control"
                name="gender"
                value={form.gender}
                onChange={handleChange}
              >
                {GENDERS.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>

            <div className="update-field">
              <label htmlFor="orientation">Orientación</label>
              <select
                id="orientation"
                className="update-control"
                name="orientation"
                value={form.orientation}
                onChange={handleChange}
              >
                {ORIENTATIONS.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
          </section>

          {/* LO QUE BUSCO */}
          <section className="update-card">
            <h3>Lo que busco</h3>

            <div className="update-field">
              <label htmlFor="lookingFor">Busco</label>
              <select
                id="lookingFor"
                className="update-control"
                name="lookingFor"
                value={form.lookingFor}
                onChange={handleChange}
              >
                {LOOKING_FOR.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
          </section>

          {/* ESTILO DE VIDA */}
          <section className="update-card">
            <h3>Estilo de vida</h3>

            <div className="update-field">
              <label htmlFor="smoke">Tabaco</label>
              <select
                id="smoke"
                className="update-control"
                name="smoke"
                value={form.smoke}
                onChange={handleChange}
              >
                {SMOKE.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>

            <div className="update-field">
              <label htmlFor="drink">Alcohol</label>
              <select
                id="drink"
                className="update-control"
                name="drink"
                value={form.drink}
                onChange={handleChange}
              >
                {DRINK.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>

            <div className="update-field">
              <label htmlFor="kids">Hijos</label>
              <select
                id="kids"
                className="update-control"
                name="kids"
                value={form.kids}
                onChange={handleChange}
              >
                {KIDS.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
          </section>
        </div>
      </div>
    </form>
  )
}

export default UpdateProfile