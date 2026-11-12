import React from "react";
import Header from "./components/header";
import {
  Article,
  AlbumGallery,
  Author,
  Comments,
  SocialLinks,
} from "./components/body";
const A = "/assets/";
import Footer from "./components/footer";
function App() {
  return (
    <>
      <Header />

      <main className="content">
        <Article />
        <AlbumGallery />
        <Author />
        <Comments />
      </main>

      <Footer />
    </>
  );
}

export default App;
