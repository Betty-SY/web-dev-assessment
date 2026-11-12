import React from "react";
import { SocialLinks } from "./body";
function Footer() {
  return (
    <footer>
      <nav>
        <a href="#blog">Our Blog</a>
        <a href="#albums">Our Artists</a>
        <a href="#author">Our Story</a>
      </nav>
      <p>Copyright © 2023 Erased Disks Ltd.</p>
      <SocialLinks />
    </footer>
  );
}
export default Footer;
