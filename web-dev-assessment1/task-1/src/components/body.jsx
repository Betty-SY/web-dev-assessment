import React from "react";
const A = "/assets/";
const sections = [
  [
    "Montes ridiculus mus tellus nunc vulputate. Cras facilisi congue et facilisis porttitor litora etiam praesent porttitor. Sollicitudin cubilia scelerisque diam taciti lacus. Dapibus penatibus augue dapibus sagittis; rhoncus accumsan. Accumsan urna et, ultrices placerat justo rutrum. Tristique mattis ante cras accumsan convallis phasellus fermentum magna. Rhoncus curabitur pharetra proin ante nam adipiscing accumsan hac. Rutrum efficitur nullam integer ut ex id. Pulvinar vel at vestibulum vivamus sed nascetur eget.",
    "Laoreet volutpat hendrerit est aliquam; fusce quam tempor. Nisi interdum praesent pellentesque non non blandit cubilia et. Aptent maximus vehicula nullam odio tempor. Placerat dis facilisis potenti iaculis, primis vivamus nec at magnis. Aadipiscing curabitur vestibulum imperdiet dolor primis. Inceptos penatibus inceptos eu habitasse aptent vehicula platea litora congue. Ultricies mauris fringilla rhoncus pharetra iaculis vitae. Venenatis himenaeos eget molestie dignissim consectetur tellus litora. Porta a iaculis mi primis rhoncus.",
    "Curae habitasse elementum amet nunc, natoque at. Tortor vel blandit sociosqu auctor aliquam maximus porta feugiat. Eros phasellus platea mauris condimentum natoque hendrerit tellus id. Ex imperdiet vitae maximus adipiscing neque quam tempor orci. Lobortis porta lacinia cubilia tellus vel placerat; facilisis mi euismod. Neque eu orci nulla penatibus elit nec.",
    "Parturient habitasse facilisis purus donec, enim platea maximus. Primis class varius augue sed class ultricies. Posuere curabitur tristique penatibus montes hac ac imperdiet. Risus per sociosqu, cursus leo condimentum ac fringilla. Nibh curabitur eros tempus nec; nam curae hendrerit. Mattis placerat maximus mollis praesent, eros adipiscing dui.",
  ],
  [
    "Habitasse ornare fames facilisis montes pulvinar habitasse fringilla. Risus porta cursus duis vivamus quam adipiscing nec. Ante at posuere eget aptent natoque vivamus ante. Aenean enim dapibus viverra sem efficitur. Felis nam semper integer justo in. Facilisi augue urna torquent lacinia facilisi inceptos. Natoque varius feugiat massa scelerisque natoque, cras tempor inceptos.",
    "Amet ac leo, imperdiet hac litora auctor. Suscipit congue duis sociosqu auctor euismod vivamus urna diam. Nunc enim himenaeos litora facilisi, tincidunt torquent. Eros sapien laoreet duis, volutpat rutrum pulvinar. Natoque semper sapien aptent quis habitant aliquam condimentum luctus. Tempus pellentesque congue varius dapibus pharetra. Fermentum diam auctor bibendum rhoncus leo. Vestibulum tincidunt fames convallis ligula semper porttitor.",
    "Magnis maximus morbi, litora accumsan vivamus facilisi etiam pharetra. Platea congue orci sagittis purus scelerisque. Velit taciti maecenas praesent nam lobortis metus vehicula habitasse porttitor. Porta gravida placerat lobortis litora elit feugiat venenatis. Cras magna himenaeos consequat aliquet ad nec pharetra. Ligula eleifend imperdiet aptent primis placerat. Nec magnis tempus vulputate ipsum ad sagittis mus.",
  ],
  [
    "Vulputate nullam tempus montes eu tellus integer adipiscing pulvinar. Pharetra eu luctus id a potenti. Pulvinar egestas conubia ante varius lobortis iaculis metus. Netus sem imperdiet hendrerit vehicula netus est gravida tortor. Nunc ridiculus per montes nulla, facilisis lacinia per leo. Hendrerit scelerisque nulla in suspendisse sit tortor sagittis. Suscipit dictumst ipsum laoreet cras egestas suscipit orci. Per molestie felis erat platea blandit commodo.",
    "Ad venenatis sapien habitant posuere donec porttitor vel nisi. Sodales laoreet donec diam rhoncus lectus euismod orci torquent curae. Fames rhoncus torquent sed convallis; potenti cras. Dictumst arcu libero nulla malesuada mi ridiculus platea. Interdum ullamcorper fringilla himenaeos mollis; in arcu pharetra massa. Nunc mauris taciti montes sapien molestie orci ac quis.",
  ],
];
const comments = [
  [
    "soundseeker92",
    "This article beautifully captures the essence of experimental sound. Erased Tapes is truly pushing boundaries.",
  ],
  [
    "Ted Baker",
    "I've been following the label for years—so glad someone's writing about their impact.",
  ],
  [
    "Queen_of_noise",
    "I discovered Erased Tapes through Ólafur Arnalds. This article brought back memories.",
  ],
];
const albums = [
  "all-encores.jpg",
  "articulation.jpg",
  "blurred.jpg",
  "encores-2.jpg",
  "eulogy-for-evolution.jpg",
];
const socials = [
  ["facebook-icon.png", "Facebook"],
  ["instagram-icon.svg", "Instagram"],
  ["twitter-icon.svg", "Twitter"],
];
function Article() {
  return (
    <article className="article" id="blog">
      <h1>Erased Tapes:</h1>
      <h2 className="subtitle">Exploring the Sonic Frontier</h2>
      <p className="lead">
        "Sapien leo scelerisque per convallis torquent nunc. Lobortis eleifend a
        nam sit turpis nostra. Tempus suspendisse libero curae faucibus lobortis
        litora bibendum praesent! Eget quam magna, diam commodo interdum sapien
        magnis."
      </p>
      <div className="columns">
        {sections.map((group, i) => (
          <section className="article-section" key={i}>
            <h2>Heading</h2>
            {group.map((para, j) => (
              <p key={j}>{para}</p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
function AlbumGallery() {
  return (
    <section className="albums" id="albums" aria-label="Album artwork">
      {albums.map((album, i) => (
        <img
          key={album}
          className={i === 0 ? "featured" : ""}
          src={A + album}
          alt={album.replace(".jpg", "").replaceAll("-", " ")}
        />
      ))}
    </section>
  );
}
function Author() {
  return (
    <section className="author" id="author">
      <div className="author-copy">
        <h2>The Author</h2>
        <p>
          [['soundseeker92', "This article beautifully captures the essence of
          experimental sound. Erased Tapes is truly pushing boundaries. Makes me
          want to revisit Nils Frahm's early work. I wonder what you think about
          their older stuff?"], ['Ted Baker', "I've been following the label for
          years—so glad someone's finally writing about their impact."],
          ['Queen_of_noise', 'I discovered Erased Tapes through Ólafur
          Arnalds—this article brought back memories and be and my friends
          listening together. A bit too poetic for my taste, but still
          compelling.']]
        </p>
      </div>
      <img
        className="portrait"
        src={A + "profile_picture.jpg"}
        alt="Author portrait"
      />
      <SocialLinks />
    </section>
  );
}
function Comments() {
  return (
    <section className="comments" id="comments">
      <h2>Comments</h2>
      {comments.map(([name, comment]) => (
        <div className="comment" key={name}>
          <strong>{name}</strong>
          <p>{comment}</p>
        </div>
      ))}
    </section>
  );
}
function SocialLinks() {
  return (
    <div className="socials">
      {socials.map(([file, name]) => (
        <a href="#social" aria-label={name} key={name}>
          <img src={A + file} alt={name} />
        </a>
      ))}
    </div>
  );
}
export { Article, AlbumGallery, Author, Comments, SocialLinks };