const gallery = [
  {
    src: "/images/gallery-1.jpg",
    alt: "Duas mulheres se divertindo com patins em uma pista ao ar livre",
    className: "gallery-card gallery-card--wide",
  },
  {
    src: "/images/gallery-2.jpg",
    alt: "Grupo de amigos com patins em um cenário urbano colorido",
    className: "gallery-card",
  },
  {
    src: "/images/gallery-3.jpg",
    alt: "Mulher andando de patins em um parque ensolarado",
    className: "gallery-card",
  },
  {
    src: "/images/gallery-4.jpg",
    alt: "Patinadora descansando em um parque urbano",
    className: "gallery-card gallery-card--wide",
  },
];

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

function Sparkles() {
  return (
    <div className="sparkles" aria-hidden="true">
      <span>✦</span>
      <span>✦</span>
      <span>✦</span>
      <span>✦</span>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <header className="site-header">
          <a className="logo" href="#" aria-label="Snitap — início">
            <BrandMark />
            <span>Snitap</span>
          </a>

          <a className="bag" href="#colecao" aria-label="Ver coleção">
            <span aria-hidden="true" />
            <b>1</b>
          </a>
        </header>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">O seu movimento começa aqui</p>
            <h1 id="hero-title">
              Snitap, sua vida
              <br />
              mais{" "}
              <span className="words" aria-label="radical e divertida">
                <span className="words-track">
                  <b>radical</b>
                  <b>divertida</b>
                  <b>elétrica</b>
                  <b>radical</b>
                </span>
              </span>
            </h1>

            <p className="hero-description">
              Liberdade sobre quatro rodas, do seu jeito e no seu ritmo.
            </p>

            <div className="hero-actions">
              <a className="button button--primary" href="#colecao">
                <span aria-hidden="true">▱</span>
                Comprar agora
              </a>
              <a className="button button--secondary" href="#galeria">
                <span className="play" aria-hidden="true">
                  ▶
                </span>
                Veja em ação
              </a>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="sun-orbit sun-orbit--one" />
            <div className="sun-orbit sun-orbit--two" />
            <div className="cyan-blob" />
            <Sparkles />
            <img
              className="skate"
              src="/images/roller-skate.png"
              alt=""
              width="1000"
              height="1000"
            />
          </div>
        </div>
      </section>

      <div className="ticker" aria-label="Patins, diversão e movimento">
        <div className="ticker-track">
          {[0, 1].map((group) => (
            <div className="ticker-group" aria-hidden={group === 1} key={group}>
              {Array.from({ length: 8 }).map((_, index) => (
                <span key={index}>
                  <b>✦</b> Patins
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="gallery-section" id="galeria" aria-labelledby="gallery-title">
        <div className="section-heading">
          <p>Galeria de fotos</p>
          <h2 id="gallery-title">#usesnitap por aí</h2>
        </div>

        <div className="gallery-grid">
          {gallery.map((item, index) => (
            <figure className={item.className} key={item.src}>
              <img src={item.src} alt={item.alt} loading="lazy" />
              <figcaption>
                <span>Snitap</span>
                <b>{String(index + 1).padStart(2, "0")}</b>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="collection" id="colecao" aria-labelledby="collection-title">
        <div>
          <p className="eyebrow">Feito para acompanhar você</p>
          <h2 id="collection-title">
            Coloque seus sonhos
            <br />
            sobre rodas.
          </h2>
        </div>
        <a className="button button--dark" href="mailto:oi@snitap.com.br">
          Quero meu Snitap <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className="site-footer">
        <a className="logo" href="#" aria-label="Snitap — voltar ao início">
          <BrandMark />
          <span>Snitap</span>
        </a>

        <nav aria-label="Links do rodapé">
          <a href="#hero-title">Sobre</a>
          <a href="#colecao">Nossas lojas</a>
          <a href="#galeria">Galeria</a>
          <a href="https://www.pexels.com/" target="_blank" rel="noreferrer">
            Créditos
          </a>
        </nav>

        <div className="socials" aria-label="Redes sociais">
          <a href="#" aria-label="Instagram">
            ig
          </a>
          <a href="#" aria-label="YouTube">
            yt
          </a>
          <a href="#" aria-label="TikTok">
            tk
          </a>
        </div>
      </footer>
    </main>
  );
}
