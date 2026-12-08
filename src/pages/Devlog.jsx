import { useEffect, useRef, useState } from 'react';
import devlog from '../data/devlog.json';

// The list is filled in by scripts/fetch-devlog.mjs each time the site is built.
const CHANNEL_URL = 'https://www.youtube.com/@Rayleigh-Studios';

// Fixed locale and time zone, so the built page and the browser print the same date.
const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });

// Shows the thumbnail until Play is pressed, so YouTube's player only loads on request.
function DevlogItem({ video, showSummary }) {
  const [playing, setPlaying] = useState(false);
  const player = useRef(null);

  // The Play button is replaced by the player; keyboard focus follows it.
  useEffect(() => {
    if (playing) player.current?.focus();
  }, [playing]);

  return (
    <li className="devlog-item">
      <div className="devlog-frame">
        {playing ? (
          <iframe
            ref={player}
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="devlog-play"
            aria-label={`Play video: ${video.title}`}
            onClick={() => setPlaying(true)}
          >
            <img src={video.thumbnail} alt="" loading="lazy" />
            <span className="devlog-play-icon" aria-hidden="true">
              <i className="bi bi-play-fill" />
            </span>
          </button>
        )}
      </div>
      <h3 className="devlog-item-title">{video.title}</h3>
      <p className="devlog-item-date">
        <time dateTime={video.published}>{formatDate(video.published)}</time>
      </p>
      {showSummary && video.summary && <p className="devlog-item-summary">{video.summary}</p>}
    </li>
  );
}

export default function Devlog() {
  const { videos, shorts } = devlog;

  return (
    <article className="container devlog-page">
      <header className="devlog-header">
        <h1 className="game-title">Devlog</h1>
        <p className="game-pitch">
          Trailers, devlogs and short updates from our YouTube channel.
        </p>
        <a
          href={CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline-light devlog-subscribe"
        >
          <i className="bi bi-youtube" aria-hidden="true" />
          Subscribe on YouTube
        </a>
      </header>

      {shorts.length > 0 && (
        <section className="game-section">
          <h2 className="game-section-title">Shorts</h2>
          {/* tabIndex: the row scrolls sideways, so it must be reachable by keyboard. */}
          <ul className="devlog-shorts" tabIndex={0} aria-label="Shorts, newest first">
            {shorts.map((video) => (
              <DevlogItem key={video.id} video={video} />
            ))}
          </ul>
        </section>
      )}

      {videos.length > 0 && (
        <section className="game-section">
          <h2 className="game-section-title">Videos</h2>
          <ul className="devlog-videos">
            {videos.map((video) => (
              <DevlogItem key={video.id} video={video} showSummary />
            ))}
          </ul>
        </section>
      )}

      {videos.length + shorts.length === 0 && (
        <p className="game-pitch">
          No videos to show right now. Find them all on{' '}
          <a href={CHANNEL_URL} target="_blank" rel="noopener noreferrer">
            our YouTube channel
          </a>
          .
        </p>
      )}
    </article>
  );
}
