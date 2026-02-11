import React from 'react'
import '../style/modules/nav.css'

const Navbar = () => {
  return (
    <nav className="nav">
      <div className="nav-container">
        <img
          src="/images/netflixlogo.svg"
          alt="Netflix Logo"
          className="logo"
        />

        <div className="right-section">
          <select className="lang-btn">
            <option>English</option>
            <option>Hindi</option>
          </select>

          <button className="sign-in-btn">Sign In</button>
        </div>
      </div>
    </nav>
  )
}

console.log(Navbar)
export default Navbar