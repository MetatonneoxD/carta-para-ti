import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AtmosphereCanvas } from "./components/AtmosphereCanvas";
import { DecorativeGrid, EightPointStar, FilmPerforation, GridSeal, OrbitLines } from "./components/Decorative";
import { PhotoGallery } from "./components/PhotoGallery";
import { MemoryCards } from "./components/MemoryCards";
import { SceneControls } from "./components/SceneControls";
import { PostcardButton } from "./components/PostcardButton";
import { content, moments, photos, scenes } from "./data/content";

function App() {
  const appRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = appRef.current;
    if (!root) return;

    const media = gsap.matchMedia();
    gsap.registerPlugin(ScrollTrigger);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.fromTo(".reading-thread-fill", { scaleY: 0 }, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: true }
        });

        gsap.fromTo(".hero-photo", { scale: 1.12, yPercent: 3 }, {
          scale: 1,
          yPercent: -5,
          ease: "none",
          scrollTrigger: { trigger: ".hero-scene", start: "top top", end: "bottom top", scrub: 1 }
        });

        gsap.fromTo(".hero-title", { yPercent: 0 }, {
          yPercent: -20,
          opacity: .32,
          ease: "none",
          scrollTrigger: { trigger: ".hero-scene", start: "top top", end: "bottom top", scrub: 1 }
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.fromTo(element, { autoAlpha: 0, y: 34 }, {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 87%", once: true }
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
          gsap.fromTo(element, { yPercent: 5 }, {
            yPercent: -5,
            ease: "none",
            scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: .8 }
          });
        });

        gsap.utils.toArray<HTMLElement>(".scene-light-wash").forEach((element) => {
          gsap.fromTo(element, { opacity: .08, scale: .86 }, {
            opacity: .34,
            scale: 1.12,
            ease: "none",
            scrollTrigger: { trigger: element.parentElement ?? element, start: "top bottom", end: "bottom top", scrub: 1 }
          });
        });
      }, root);
      return () => context.revert();
    });

    media.add("(prefers-reduced-motion: reduce)", () => {
      root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
        element.style.opacity = "1";
        element.style.visibility = "visible";
        element.style.transform = "none";
      });
    });

    return () => media.revert();
  }, []);

  const enterExperience = () => {
    document.getElementById("primer-encuentro")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
  };

  return (
    <div className="site-shell" ref={appRef}>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <div className="reading-thread" aria-hidden="true"><i className="reading-thread-fill" /></div>

      <header className="site-header">
        <a className="brand-mark" href="#inicio" aria-label="Volver al inicio">
          <GridSeal />
          <span>31 / 12 / 26</span>
        </a>
        <div className="header-date">{content.date}</div>
        <div className="header-actions">
          <SceneControls audioSrc={content.ambientAudioSrc} />
          <span className="header-year">{content.year}</span>
        </div>
      </header>

      <main id="contenido">
        <section className="hero-scene scene-dark" id="inicio">
          <DecorativeGrid className="hero-grid" />
          <div className="hero-vignette" aria-hidden="true" />
          <div className="hero-glow hero-glow-one scene-light-wash" aria-hidden="true" />
          <div className="hero-glow hero-glow-two" aria-hidden="true" />
          <AtmosphereCanvas className="hero-atmosphere" intensity="medium" seed={31} />

          <div className="hero-date-grid">
            <span>31</span><i /><span>XII</span><i /><span>2026</span>
          </div>

          <div className="hero-title-grid">
            <div className="hero-title-wrap">
              <p className="hero-eyebrow"><span /> FIN DE AÑO <span /></p>
              <h1 className="hero-title">{content.title}</h1>
              <div className="hero-year">{content.year}</div>
              <p className="hero-subline">{content.heroNote}</p>
            </div>
            <figure className="hero-image-frame" data-reveal>
              <img className="hero-photo" src={photos[2].src} alt={photos[2].alt} width="720" height="960" fetchPriority="high" decoding="async" />
              <span className="hero-image-corner corner-a" aria-hidden="true" />
              <span className="hero-image-corner corner-b" aria-hidden="true" />
              <span className="hero-image-grain" aria-hidden="true" />
              <EightPointStar className="hero-image-star" />
            </figure>
          </div>

          <div className="hero-enter-row">
            <button className="enter-button" type="button" onClick={enterExperience}>Entrar <span aria-hidden="true">↓</span></button>
            <OrbitLines className="hero-orbit" />
            <span className="hero-endmark" aria-hidden="true"><i /><i /><i /><i /></span>
          </div>
          <span className="hero-enter-caption">UNA NOCHE PARA MIRAR LO VIVIDO SIN PRISA</span>
          <div className="hero-bottom-grid" aria-hidden="true"><span /><i /><span /></div>
        </section>

        <section className="story-sequence" aria-label="Escenas de un año compartido">
          {scenes.map((scene, sceneIndex) => (
            <section key={scene.id} className={`story-scene tone-${scene.tone} ${sceneIndex % 2 === 1 ? "scene-reverse" : ""}`} id={scene.id}>
              <DecorativeGrid className="section-grid" />
              <div className="scene-light-wash" aria-hidden="true" />
              <div className="scene-top-meta" aria-hidden="true">
                <span>{scene.index}</span><i /><span>2026 / 2027</span>
              </div>
              <div className="story-layout">
                <div className="story-copy" data-reveal>
                  <p className="scene-index">{scene.index}<span />{content.year}</p>
                  <h2>{scene.title}</h2>
                  <div className="scene-paragraphs">
                    {scene.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                  <span className="copy-ornament" aria-hidden="true"><i /><EightPointStar /><i /></span>
                </div>
                <div className={`story-media story-media-${scene.photos.length}`}>
                  {scene.photos.map((photoIndex, imageIndex) => (
                    <figure className={`story-photo story-photo-${imageIndex + 1}`} key={`${scene.id}-${photoIndex}`} data-reveal data-parallax>
                      <img src={photos[photoIndex].src} alt={photos[photoIndex].alt} width="720" height="960" loading="lazy" decoding="async" />
                      <span className="photo-frame-lines" aria-hidden="true" />
                      <span className="photo-frame-glow" aria-hidden="true" />
                    </figure>
                  ))}
                </div>
              </div>
              <div className="scene-bottom-meta" aria-hidden="true"><i /><span>{scene.index} / 05</span><i /></div>
            </section>
          ))}
        </section>

        <MemoryCards items={moments} />

        <section className="gallery-scene tone-gallery" id="recuerdos">
          <DecorativeGrid className="section-grid" />
          <div className="gallery-light scene-light-wash" aria-hidden="true" />
          <div className="gallery-head" data-reveal>
            <span className="gallery-date">{content.date}</span>
            <h2>{content.galleryTitle}<br /><em>{content.year}</em></h2>
            <span className="gallery-head-rule" aria-hidden="true"><i /><EightPointStar /><i /></span>
          </div>
          <PhotoGallery />
          <div className="gallery-bottom-ornament" aria-hidden="true"><span /><i /><span /></div>
        </section>

        <section className="film-scene" id="video" aria-label="Video de recuerdos">
          <DecorativeGrid className="section-grid" />
          <div className="film-halo" aria-hidden="true" />
          <div className="film-frame" data-reveal>
            <FilmPerforation className="film-perforation-top" />
            <video className="memory-video" src={content.videoSrc} poster={content.videoPoster} controls playsInline preload="none" width="1024" height="576" aria-label="Video personal de recuerdos">
              Tu navegador no puede reproducir este video.
            </video>
            <FilmPerforation className="film-perforation-bottom" />
            <span className="film-corner film-corner-a" aria-hidden="true" />
            <span className="film-corner film-corner-b" aria-hidden="true" />
          </div>
        </section>

        <section className="closing-scene tone-closing" id="cierre">
          <DecorativeGrid className="section-grid" />
          <AtmosphereCanvas className="closing-atmosphere" intensity="low" seed={2027} />
          <div className="closing-glow scene-light-wash" aria-hidden="true" />
          <div className="closing-geometry" aria-hidden="true"><OrbitLines /><EightPointStar /></div>
          <div className="closing-copy" data-reveal>
            <span className="closing-date">31 · XII · 2026 <i /> 01 · I · 2027</span>
            <h2>{content.closingTitle}</h2>
            <span className="closing-year">{content.year}</span>
            <p>{content.closingNote}</p>
            <PostcardButton />
          </div>
          <div className="closing-bottom" aria-hidden="true"><GridSeal /><i /><GridSeal /></div>
        </section>
      </main>
    </div>
  );
}

export default App;
