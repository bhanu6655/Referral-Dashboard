import {Link, useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import './Navbar.css'

const Navbar = () => {
  const navigate = useNavigate()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login')
  }

  return (
    <nav className="navbar" aria-label="Primary">
      <div className="navbar-content">
        <Link to="/" className="nav-logo" aria-label="Go to dashboard home">
          Go Business
        </Link>

        <div className="nav-buttons">
          <Link to="/" className="home-link" style={{ textDecoration: 'none', color: '#1f2937', fontWeight: 500, marginRight: '16px' }}>
            Home
          </Link>

          <button
            type="button"
            className="logout-btn"
            onClick={onClickLogout}
          >
            Log out
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
