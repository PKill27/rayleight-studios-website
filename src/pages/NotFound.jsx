import { Link } from 'react-router-dom';
import { GAMES } from '../data/games';

export default function NotFound() {
  return (
    <div className="container not-found">
      <h1 className="game-title">Page not found</h1>
      <p className="game-pitch">
        That address doesn't lead anywhere on this site. These do:
      </p>
      <ul className="not-found-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        {GAMES.map((game) => (
          <li key={game.slug}>
            <Link to={game.path}>{game.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
