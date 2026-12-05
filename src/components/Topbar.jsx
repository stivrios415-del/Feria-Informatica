import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useBranding } from '../hooks/useLogo'

export default function Topbar({ children }) {
  const { logo, nombre, subtitulo } = useBranding()

  useEffect(() => {
    document.title = subtitulo ? `${nombre} - ${subtitulo}` : nombre
  }, [nombre, subtitulo])

  return (
    <div className="topbar">
      <img src={logo} alt="logo" />
      <h1>
        {nombre.toUpperCase()} {subtitulo && <span>{subtitulo.toUpperCase()}</span>}
      </h1>
      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/ranking">Ranking</Link>
        {children}
      </nav>
    </div>
  )
}
