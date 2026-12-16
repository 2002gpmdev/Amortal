import { useState, useRef } from 'react'
import Cropper from 'react-easy-crop'
import '../styles/Register.css'
import Footer from '../components/Footer'
import { CITIES } from '../data/cities.js'
import getCroppedImg from '../utils/cropImage'

const GENDERS = ['Hombre', 'Mujer', 'No binario', 'Otro', 'Prefiero no decirlo']
const ORIENTATIONS = [
  'Heterosexual', 'Gay', 'Lesbiana', 'Bisexual',
  'Pansexual', 'Asexual', 'Otra', 'Prefiero no decirlo',
]
const MAX_PHOTOS = 5
const ASPECT = 4 / 5 // proporción vertical del recorte
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// Fecha máxima de nacimiento para ser mayor de 18 (formato YYYY-MM-DD)
const getMaxBirthdate = () => {
  const d = new Date()
  d.setFullYear(d.getFullYear() - 18)
  return d.toISOString().split('T')[0]
}

function Register() {
  const [form, setForm] = useState({
    name: '', email: '', birthdate: '', gender: '', orientation: '',
  })
  const [city, setCity] = useState('')
  const [cityQuery, setCityQuery] = useState('')
  const [cityOpen, setCityOpen] = useState(false)
  const [photos, setPhotos] = useState(Array(MAX_PHOTOS).fill(null))
  const [errors, setErrors] = useState({})

  // Estado del cropper
  const [cropSrc, setCropSrc] = useState(null)
  const [cropSlot, setCropSlot] = useState(null)
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [areaPixels, setAreaPixels] = useState(null)

  const fileInput = useRef(null)
  const maxBirthdate = getMaxBirthdate()

  const filteredCities = CITIES.filter((p) =>
    p.toLowerCase().includes(cityQuery.toLowerCase())
  )

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const selectCity = (p) => {
    setCity(p)
    setCityQuery(p)
    setCityOpen(false)
  }

  // --- Fotos ---
  const openFilePicker = (slot) => {
    setCropSlot(slot)
    fileInput.current.click()
  }

  const handleFile = (e) => {
    const file = e.target.files[0]
    e.target.value = '' // permite elegir el mismo archivo otra vez
    if (!file || !file.type.startsWith('image/')) return
    setCropSrc(URL.createObjectURL(file))
    setCrop({ x: 0, y: 0 })
    setZoom(1)
  }

  const closeCropper = () => {
    URL.revokeObjectURL(cropSrc)
    setCropSrc(null)
    setCropSlot(null)
  }

  const confirmCrop = async () => {
    try {
      const blob = await getCroppedImg(cropSrc, areaPixels)
      const url = URL.createObjectURL(blob)
      setPhotos((prev) => {
        const next = [...prev]
        if (next[cropSlot]) URL.revokeObjectURL(next[cropSlot].url)
        next[cropSlot] = { blob, url }
        return next
      })
      closeCropper()
    } catch (err) {
      console.error(err)
    }
  }

  const removePhoto = (slot) => {
    setPhotos((prev) => {
      const next = [...prev]
      if (next[slot]) URL.revokeObjectURL(next[slot].url)
      next[slot] = null
      return next
    })
  }

  // --- Validación y envío ---
  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Introduce tu nombre'
    if (!EMAIL_REGEX.test(form.email)) e.email = 'Correo electrónico no válido'
    if (!form.birthdate) e.birthdate = 'Introduce tu fecha de nacimiento'
    else if (form.birthdate > maxBirthdate) e.birthdate = 'Debes ser mayor de 18 años'
    if (!CITIES.includes(city)) e.city = 'Elige una ubicación de la lista'
    if (!form.gender) e.gender = 'Selecciona una opción'
    if (!form.orientation) e.orientation = 'Selecciona una opción'
    if (!photos.some(Boolean)) e.photos = 'Sube al menos 1 foto'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return

    // TODO: enviar al backend (FormData con las fotos)
    console.log('Registro:', { ...form, city, photos: photos.filter(Boolean).length })
  }

  return (
    <div className="register-page">
      <main className="register-main">
        <form className="register-card" onSubmit={handleSubmit} noValidate>
          {/* COLUMNA IZQUIERDA: marca + datos + identidad + botones */}
          <div className="register-col">
            <header className="register-header">
              <div className="register-brand">
                <img src="/logo2.svg" alt="Logo AMORtal" />
                <span>
                  <span className="brand-amor">AMOR</span>
                  <span className="brand-tal">tal</span>
                </span>
              </div>
              <h1>Crear cuenta</h1>
            </header>

            {/* 1. DATOS */}
            <fieldset className="register-section">
              <legend>Datos personales</legend>

              <div className="register-row">
                <div className="register-field">
                  <label htmlFor="name">Nombre</label>
                  <input id="name" name="name" type="text" autoComplete="given-name"
                    placeholder="Tu nombre en el perfil"
                    value={form.name} onChange={handleChange} />
                  {errors.name && <span className="register-error">{errors.name}</span>}
                </div>

                <div className="register-field">
                  <label htmlFor="email">Correo electrónico</label>
                  <input id="email" name="email" type="email" autoComplete="email"
                    placeholder="tu@correo.com"
                    value={form.email} onChange={handleChange} />
                  {errors.email && <span className="register-error">{errors.email}</span>}
                </div>
              </div>

              <div className="register-row">
                <div className="register-field">
                  <label htmlFor="birthdate">Fecha de nacimiento</label>
                  <input id="birthdate" name="birthdate" type="date"
                    max={maxBirthdate}
                    value={form.birthdate} onChange={handleChange} />
                  {errors.birthdate && <span className="register-error">{errors.birthdate}</span>}
                </div>

                <div className="register-field register-combo">
                  <label htmlFor="city">Ubicación</label>
                  <input id="city" type="text" autoComplete="off"
                    placeholder="Busca tu provincia"
                    value={cityQuery}
                    onChange={(e) => {
                      setCityQuery(e.target.value)
                      setCity('')
                      setCityOpen(true)
                    }}
                    onFocus={() => setCityOpen(true)}
                    onBlur={() => setCityOpen(false)} />
                  {cityOpen && (
                    <ul className="register-options" role="listbox">
                      {filteredCities.length === 0 && (
                        <li className="register-option-empty">Sin resultados</li>
                      )}
                      {filteredCities.map((p) => (
                        <li key={p} role="option"
                          onMouseDown={(e) => { e.preventDefault(); selectCity(p) }}>
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                  {errors.city && <span className="register-error">{errors.city}</span>}
                </div>
              </div>
            </fieldset>

            {/* 2. IDENTIDAD */}
            <fieldset className="register-section">
              <legend>Identidad y preferencias</legend>
              <div className="register-row">
                <div className="register-field">
                  <label htmlFor="gender">¿Cómo te identificas?</label>
                  <select id="gender" name="gender" value={form.gender} onChange={handleChange}>
                    <option value="">Selecciona...</option>
                    {GENDERS.map((g) => <option key={g} value={g}>{g}</option>)}
                  </select>
                  {errors.gender && <span className="register-error">{errors.gender}</span>}
                </div>

                <div className="register-field">
                  <label htmlFor="orientation">Orientación sexual</label>
                  <select id="orientation" name="orientation" value={form.orientation} onChange={handleChange}>
                    <option value="">Selecciona...</option>
                    {ORIENTATIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                  {errors.orientation && <span className="register-error">{errors.orientation}</span>}
                </div>
              </div>
            </fieldset>

            {/* BOTONES */}
            <div className="register-actions">
              <button type="submit" className="register-submit">Crear cuenta</button>
              {/* TODO: enlazar a /login con react-router */}
              <button type="button" className="register-back">¿Ya tienes cuenta? Inicia sesión</button>
            </div>
          </div>

          {/* COLUMNA DERECHA: fotos */}
          <div className="register-col">
            <fieldset className="register-section register-section-photos">
              <legend>Tus fotos (mínimo 1, máximo {MAX_PHOTOS})</legend>
              <div className="register-photos">
                {photos.map((photo, i) =>
                  photo ? (
                    <div key={i} className="register-slot filled">
                      <img src={photo.url} alt={`Foto ${i + 1}`} />
                      <button type="button" className="register-remove"
                        aria-label={`Eliminar foto ${i + 1}`}
                        onClick={() => removePhoto(i)}>×</button>
                    </div>
                  ) : (
                    <button key={i} type="button" className="register-slot empty"
                      aria-label={`Añadir foto ${i + 1}`}
                      onClick={() => openFilePicker(i)}>
                      <span>+</span>
                    </button>
                  )
                )}
              </div>
              {errors.photos && <span className="register-error">{errors.photos}</span>}
              <input ref={fileInput} type="file" accept="image/*" hidden onChange={handleFile} />
            </fieldset>
          </div>
        </form>
      </main>

      <Footer />

      {/* MODAL DEL CROPPER */}
      {cropSrc && (
        <div className="register-modal" role="dialog" aria-modal="true">
          <div className="register-modal-box">
            <h2>Encuadra tu foto</h2>
            <div className="register-cropper">
              <Cropper
                image={cropSrc}
                crop={crop}
                zoom={zoom}
                aspect={ASPECT}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={(_, pixels) => setAreaPixels(pixels)}
              />
            </div>
            <input type="range" min={1} max={3} step={0.05} value={zoom}
              aria-label="Zoom" onChange={(e) => setZoom(Number(e.target.value))} />
            <div className="register-modal-actions">
              <button type="button" className="register-back" onClick={closeCropper}>Cancelar</button>
              <button type="button" className="register-submit" onClick={confirmCrop}>Recortar y guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Register