import React from 'react'
import "./style.css"

const Header = () => {
  return (
   <header class="main-header">
  <div class="logo-section">
    <div class="logo-icon">ASD</div>
    <span class="logo-text">AI SPAM DETECTOR</span>
  </div>

  <nav class="nav-links">
    <a href="#" class="nav-item active">Dashboard</a>
    {/* <a href="#" class="nav-item">History</a> */}
    {/* <a href="#" class="nav-item">API</a> */}
  </nav>

  <div class="user-section">
    <div class="divider"></div>
    <div class="user-avatar">
      <i class="user-icon">U</i>
    </div>
  </div>
</header>
  )
}

export default Header