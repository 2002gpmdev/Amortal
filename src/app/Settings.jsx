import { useState } from 'react'
import { CITIES } from '../data/cities.js'
import { GENDERS } from '../data/genders.js'

const AGE_LIMITS = { min: 18, max: 99 }
const HEIGHT_LIMITS = { min: 140, max: 220 }

function Settings() {
  const [form, setForm] = useState({
    ageMin: 18,
    ageMax: 35,
    heightMin: 150,
    heightMax: 200,
    cities: [],
    genders: [],
    onlyActive: false,
  })
  const [cityQuery, setCityQuery] = useState('')
  const [cityOpen, setCityOpen] = useState(false)

  // El mínimo nunca puede superar al máximo, y al revés
  const handleMin = (minKey, maxKey) => (e) => {
    const value = Number(e.target.value)
    setForm((prev) => ({ ...prev, [minKey]: Math.min(value, prev[maxKey]) }))
  }

  const handleMax = (minKey, maxKey) => (e) => {
    const value = Number(e.target.value)
    setForm((prev) => ({ ...prev, [maxKey]: Math.max(value, prev[minKey]) }))
  }

  // --- Ciudades ---
  const filteredCities = CITIES.filter(
    (c) =>
      !form.cities.includes(c) &&
      c.toLowerCase().includes(cityQuery.toLowerCase())
  )

  const addCity = (city) => {
    setForm((prev) => ({ ...prev, cities: [...prev.cities, city] }))
    setCityQuery('')
  }

  const removeCity = (city) => {
    setForm((prev) => ({ ...prev, cities: prev.cities.filter((c) => c !== city) }))
  }

  // --- Géneros ---
  const toggleGender = (gender) => {
    setForm((prev) => ({
      ...prev,
      genders: prev.genders.includes(gender)
        ? prev.genders.filter((g) => g !== gender)
        : [...prev.genders, gender],
    }))
  }

  // TODO: guardar los ajustes en el backend
  const handleSubmit = (e) => e.preventDefault()

  // TODO: abrir el formulario para cambiar el correo cuando exista la lógica
  const handleChangeEmail = () => console.log('Cambiar correo electrónico')

  // TODO: abrir el formulario para cambiar la contraseña cuando exista la lógica
  const handleChangePassword = () => console.log('Cambiar contraseña')

  // TODO: pedir confirmación y deshabilitar la cuenta cuando exista la lógica
  const handleDisable = () => console.log('Deshabilitar cuenta')

  return (
    <form className="settings" onSubmit={handleSubmit}>
      <header className="settings-top">
        <h1>Settings</h1>
        <p>Elige a quién quieres ver en Descubrir.</p>
      </header>

      <div className="settings-body">
        {/* COLUMNA IZQUIERDA */}
        <div className="settings-col">
          {/* RANGO DE EDAD */}
          <section className="settings-card">
            <div className="settings-card-head">
              <h3>Rango de edad</h3>
              <span className="settings-value">
                {form.ageMin} – {form.ageMax} años
              </span>
            </div>

            <div className="settings-slider-row">
              <label htmlFor="ageMin">Mínima</label>
              <input
                id="ageMin"
                className="settings-slider"
                type="range"
                min={AGE_LIMITS.min}
                max={AGE_LIMITS.max}
                value={form.ageMin}
                onChange={handleMin('ageMin', 'ageMax')}
              />
            </div>

            <div className="settings-slider-row">
              <label htmlFor="ageMax">Máxima</label>
              <input
                id="ageMax"
                className="settings-slider"
                type="range"
                min={AGE_LIMITS.min}
                max={AGE_LIMITS.max}
                value={form.ageMax}
                onChange={handleMax('ageMin', 'ageMax')}
              />
            </div>
          </section>

          {/* RANGO DE ALTURA */}
          <section className="settings-card">
            <div className="settings-card-head">
              <h3>Rango de altura</h3>
              <span className="settings-value">
                {form.heightMin} – {form.heightMax} cm
              </span>
            </div>

            <div className="settings-slider-row">
              <label htmlFor="heightMin">Mínima</label>
              <input
                id="heightMin"
                className="settings-slider"
                type="range"
                min={HEIGHT_LIMITS.min}
                max={HEIGHT_LIMITS.max}
                value={form.heightMin}
                onChange={handleMin('heightMin', 'heightMax')}
              />
            </div>

            <div className="settings-slider-row">
              <label htmlFor="heightMax">Máxima</label>
              <input
                id="heightMax"
                className="settings-slider"
                type="range"
                min={HEIGHT_LIMITS.min}
                max={HEIGHT_LIMITS.max}
                value={form.heightMax}
                onChange={handleMax('heightMin', 'heightMax')}
              />
            </div>
          </section>

          {/* ACTIVIDAD */}
          <section className="settings-card">
            <h3>Actividad</h3>
            <label className="settings-switch">
              <span>Solo personas activas en las últimas 24 horas</span>
              <input
                type="checkbox"
                checked={form.onlyActive}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, onlyActive: e.target.checked }))
                }
              />
              <span className="settings-switch-track" aria-hidden="true" />
            </label>
          </section>
        </div>

        {/* COLUMNA DERECHA */}
        <div className="settings-col">
          {/* UBICACIÓN */}
          <section className="settings-card">
            <h3>Ubicación</h3>
            <p className="settings-hint">
              Añade una o varias ciudades donde quieres buscar.
            </p>

            <div className="settings-combo">
              <input
                className="settings-input"
                type="text"
                autoComplete="off"
                placeholder="Busca una ciudad"
                aria-label="Buscar ciudad"
                value={cityQuery}
                onChange={(e) => {
                  setCityQuery(e.target.value)
                  setCityOpen(true)
                }}
                onFocus={() => setCityOpen(true)}
                onBlur={() => setCityOpen(false)}
              />

              {cityOpen && (
                <ul className="settings-options" role="listbox">
                  {filteredCities.length === 0 && (
                    <li className="settings-option-empty">Sin resultados</li>
                  )}
                  {filteredCities.map((city) => (
                    <li
                      key={city}
                      role="option"
                      onMouseDown={(e) => {
                        e.preventDefault()
                        addCity(city)
                      }}
                    >
                      {city}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {form.cities.length > 0 && (
              <div className="settings-chips">
                {form.cities.map((city) => (
                  <span key={city} className="settings-chip">
                    📍 {city}
                    <button
                      type="button"
                      className="settings-chip-remove"
                      aria-label={`Quitar ${city}`}
                      onClick={() => removeCity(city)}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </section>

          {/* A QUIÉN QUIERO VER */}
          <section className="settings-card">
            <h3>Quiero ver</h3>
            <p className="settings-hint">Puedes marcar todas las opciones que quieras.</p>

            <div className="settings-chips" role="group" aria-label="Identidad de género">
              {GENDERS.map((gender) => (
                <label key={gender} className="settings-option">
                  <input
                    type="checkbox"
                    checked={form.genders.includes(gender)}
                    onChange={() => toggleGender(gender)}
                  />
                  <span>{gender}</span>
                </label>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* ABAJO DEL TODO: cuenta a la izquierda, guardar y peligro a la derecha */}
      <footer className="settings-footer">
        <div className="settings-footer-group">
          <button type="button" className="settings-secondary" onClick={handleChangeEmail}>
            Cambiar correo electrónico
          </button>

          <button type="button" className="settings-secondary" onClick={handleChangePassword}>
            Cambiar contraseña
          </button>
        </div>

        <div className="settings-footer-group">
          <button type="submit" className="settings-save">
            Guardar cambios
          </button>

          <button type="button" className="settings-danger" onClick={handleDisable}>
            Deshabilitar cuenta
          </button>
        </div>
      </footer>
    </form>
  )
}

export default Settings