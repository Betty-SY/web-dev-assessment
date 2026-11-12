import React from "react";
const A = "/assets/";
function Header() {
  return (
    <header className="site-header">
      <img className="logo" src={A + "logo.svg"} alt="Erased Tapes logo" />
      <nav aria-label="Main navigation">
        <a href="#blog">Our Blog</a>
        <a href="#albums">Our Artists</a>
        <a href="#author">Our Story</a>
      </nav>
    </header>
  );
}
export default Header;
