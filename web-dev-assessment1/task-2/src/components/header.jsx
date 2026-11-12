import React from "react";
function Header() {
  return (
    <header className="topbar">
      <a className="brand" href="#home">
        watch.it
      </a>
      <nav aria-label="Genres">
        <a href="#movies">Action</a>
        <a href="#movies">Comedy</a>
        <a href="#movies">Romance</a>
        <a href="#movies">Drama</a>
      </nav>
      <button
        type="button"
        onClick={() =>
          document
            .getElementById("movies")
            .scrollIntoView({ behavior: "smooth" })
        }
      >
        SEARCH
      </button>
    </header>
  );
}
export default Header;