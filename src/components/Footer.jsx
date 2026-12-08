import { steamLink } from '../data/games';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <div className="col-md-6 mb-4 mb-md-0">
            <h5>Rayleigh Studios</h5>
            <p>Creating immersive gaming experiences since 2025</p>
          </div>
          <div className="col-md-6 text-md-end">
            <div className="social-links">
              <a
                href="https://www.youtube.com/@Rayleigh-Studios"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rayleigh Studios on YouTube"
                title="YouTube"
              >
                <i className="bi bi-youtube" aria-hidden="true" />
              </a>
              <a
                href="https://discord.gg/D3CtudAedZ"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rayleigh Studios on Discord"
                title="Discord"
              >
                <i className="bi bi-discord" aria-hidden="true" />
              </a>
              <a
                href={steamLink('dont-crack')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Don't Crack! on Steam"
                title="Don't Crack! on Steam"
              >
                <i className="bi bi-steam" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-3 mb-0">&copy; 2025 Rayleigh Studios. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
