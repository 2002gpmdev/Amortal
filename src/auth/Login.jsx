import { useState, useEffect } from 'react'
import '../styles/Login.css'
import img1 from '../assets/personasFelices.png'
import img2 from '../assets/personasFelices2.png'
import img3 from '../assets/personasFelices3.png'
import img4 from '../assets/personasFelices4.png'
import img5 from '../assets/personasFelices5.png'

const images = [img1, img2, img3, img4, img5]
const SLIDE_INTERVAL = 3000 // ms entre fotos del carrusel

function Login() {
  const [current, setCurrent] = useState(0)
  const [form, setForm] = useState({ email: '', password: '' })

  // Carrusel: cambia de foto cada 3s y limpia el intervalo al desmontar
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length)
    }, SLIDE_INTERVAL)
    return () => clearInterval(timer)
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: conectar con el backend cuando esté listo
    console.log('Login:', form)
  }

  return (
    <div className="login-page">
      <main className="login-main">
        <section className="login-photo">
          {images.map((img, i) => (
            <img
              key={img}
              src={img}
              alt=""
              aria-hidden="true"
              className={i === current ? 'active' : ''}
            />
          ))}
        </section>

        <p className="login-caption">Si... ¡Se muere por amor!</p>

        <section className="login-form">
          <form className="login-card" onSubmit={handleSubmit}>
            <div className="login-brand">
              <img src="/logo2.svg" alt="Logo AMORtal" />
              <span>
                <span className="brand-amor">AMOR</span>
                <span className="brand-tal">tal</span>
              </span>
            </div>

            <h1>Iniciar sesión</h1>

            <input
              type="email"
              name="email"
              placeholder="Correo electrónico"
              aria-label="Correo electrónico"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Contraseña"
              aria-label="Contraseña"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <button type="submit" className="btn-primary">
              Iniciar sesión
            </button>

            {/* TODO: enlazar a la ruta de recuperar contraseña con react-router */}
            <button type="button" className="login-forgot">
              ¿Has olvidado la contraseña?
            </button>

            <hr />

            {/* TODO: navegar a /register cuando exista esa página */}
            <button type="button" className="btn-secondary">
              Crear cuenta
            </button>
          </form>
        </section>
      </main>

      <footer className="login-footer">
        © {new Date().getFullYear()} AMORtal - Gabriel Pedraza Martínez - Todos
        los derechos reservados
      </footer>
    </div>
  )
}

export default Login