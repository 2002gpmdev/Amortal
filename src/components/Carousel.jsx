import { useState, useEffect } from 'react'
import '../styles/Carousel.css'

function Carousel({ images, interval = 3000 }) {
  const [current, setCurrent] = useState(0)

  // Cambia de foto cada `interval` ms y limpia el intervalo al desmontar
  useEffect(() => {
    if (images.length < 2) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length)
    }, interval)
    return () => clearInterval(timer)
  }, [images.length, interval])

  return (
    <div className="carousel">
      {images.map((img, i) => (
        <img
          key={img}
          src={img}
          alt=""
          aria-hidden="true"
          className={i === current ? 'active' : ''}
        />
      ))}
    </div>
  )
}

export default Carousel