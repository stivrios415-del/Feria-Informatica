import { Link } from 'react-router-dom'
import { useLogo } from '../hooks/useLogo'

export default function Topbar({ children }) {
  const logo = useLogo()
  return (
    <div className="topbar">
      <img src={logo} alt="logo" />
      <h1>
        FERIA DE INFORMÁTICA <span>GAMING EDITION</span>
      </h1>
      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/ranking">Ranking</Link>
        {children}
      </nav>
    </div>
  )
}
