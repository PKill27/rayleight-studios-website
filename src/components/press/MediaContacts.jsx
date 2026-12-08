import { Link } from 'react-router-dom';
import { gameBySlug, steamLink } from '../../data/games';

// The same contact block on every press page, so each game's page
// carries its own store link and a way to reach the studio.
export default function MediaContacts({ game, pressKitPath }) {
  // Shown as the plain address; the link itself carries the tracking tags.
  const steamLabel = gameBySlug(game).steamUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <div className="press-boilerplate press-contacts">
      <h3>Media Contacts</h3>
      <p>
        <strong>Steam Page:</strong>{' '}
        <a href={steamLink(game)} target="_blank" rel="noopener noreferrer">
          {steamLabel}
        </a>
        <br />
        <strong>Press Kit:</strong>{' '}
        <Link to={pressKitPath}>rayleighstudios.com{pressKitPath}</Link>
        <br />
        <strong>Email:</strong>{' '}
        <a href="mailto:press@rayleighstudios.com">press@rayleighstudios.com</a>
        <br />
        <strong>YouTube:</strong>{' '}
        <a href="https://www.youtube.com/@Rayleigh-Studios" target="_blank" rel="noopener noreferrer">
          @Rayleigh-Studios
        </a>
      </p>
    </div>
  );
}
