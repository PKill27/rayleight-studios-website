import { Link } from 'react-router-dom';
import { steamLink } from '../data/games';

export default function GamePage({ game }) {
  return (
    <article className="container game-page">
      <header className="game-hero">
        <img
          className="game-hero-art"
          src={game.capsule.src}
          srcSet={game.capsule.srcSet}
          sizes="(min-width: 992px) 560px, 100vw"
          width="1232"
          height="706"
          alt={game.capsule.alt}
        />
        <div className="game-hero-copy">
          <h1 className="game-title">{game.name}</h1>
          <p className="game-pitch">{game.pitch}</p>
          <div className="game-actions">
            <a
              href={steamLink(game.slug)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <i className="bi bi-steam" aria-hidden="true" />
              {game.steamLabel}
            </a>
            <Link to={game.pressKitPath} className="btn btn-outline-light">
              Press Kit
            </Link>
          </div>
        </div>
      </header>

      <section className="game-section">
        <h2 className="game-section-title">Trailer</h2>
        {/* preload="none": the trailer is tens of MB, so nothing loads until Play. */}
        <video
          className="game-trailer"
          src={game.trailer.src}
          poster={game.trailer.poster}
          aria-label={game.trailer.label}
          controls
          preload="none"
          playsInline
        />
      </section>

      <section className="game-section game-about">
        <h2 className="game-section-title">{game.about.heading}</h2>
        {game.about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section className="game-section">
        <h2 className="game-section-title">Key features</h2>
        <ul className="game-features">
          {game.features.map((feature) => (
            <li key={feature.title}>
              <strong>{feature.title}</strong>
              <span>{feature.text}</span>
            </li>
          ))}
        </ul>
      </section>

      {game.gallery.length > 0 && (
        <section className="game-section">
          <h2 className="game-section-title">Screenshots</h2>
          <ul className="game-gallery">
            {game.gallery.map((shot) => (
              <li key={shot.src}>
                <img src={shot.src} alt={shot.alt} width="1920" height="1080" loading="lazy" />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="game-section">
        <h2 className="game-section-title">Details</h2>
        <dl className="game-facts">
          {game.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  );
}
