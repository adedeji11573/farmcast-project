import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { clearSession, getUser } from '../api/session'
import { clearFarm } from '../redux/farmSlice'

const navLink = ({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`

const Navbar = ({ token }) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const user = token ? getUser() : null
  const profile = useSelector(state => state.profile)
  const savedCount = useSelector(state => state.savedDates.length)

  const logout = () => {
    clearSession()
    dispatch(clearFarm())
    navigate("/login", { replace: true })
  }

  return (
    <nav className="navbar navbar-expand-lg topbar">
      <div className="container-fluid">
        <Link to={token ? "/dashboard" : "/"} className="navbar-brand brand">
          <span className="brand__mark">F</span>
          <span className="brand__word">FarmCast</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {!token && (
              <li className="nav-item">
                <NavLink to={"/"} end className={navLink}>Home</NavLink>
              </li>
            )}

           
            {token && (
              <>
                <li className="nav-item">
                  <NavLink to={"/dashboard"} className={navLink}>Dashboard</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to={"/forecast"} className={navLink}>7-day forecast</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to={"/saved"} className={navLink}>
                    Saved dates{savedCount > 0 && <span className="mono" style={{ marginLeft: 6 }}>{savedCount}</span>}
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink to={"/profile"} className={navLink}>Farm profile</NavLink>
                </li>
              </>
            )}
          </ul>

          {token ? (
            <div className="d-flex align-items-center gap-2">
              {profile?.location && (
                <span className="chip" title="Farm location">⌖ {profile.location.name}</span>
              )}

              {user && (
                <span className="chip" title={user.email}>
                  {user.firstname} {user.lastname}
                </span>
              )}

              <button className="btn btn--sm btn-line" type="button" onClick={logout}>
                Log out
              </button>
            </div>
          ) : (
            <div className="d-flex align-items-center gap-2">
              <Link to={"/login"} className="btn btn--sm btn-line">Log in</Link>
              <Link to={"/register"} className="btn btn--sm btn-ink">Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
