import { Link } from 'react-router-dom';
import PressAssetItem from '../components/press/PressAssetItem';
import useDocumentTitle from '../hooks/useDocumentTitle';

const MEDIA_ASSETS = [
  {
    label: 'Game logo',
    links: [
      { href: '/images/BowlBig/BowlBigCapsules/09-logo.png', text: 'Game Logo (PNG)' },
    ],
  },
  {
    label: 'Key art / hero image',
    links: [
      { href: '/images/BowlBig/BowlBigCapsules/08-main-art.png', text: 'Main Art' },
      { href: '/images/BowlBig/BowlBigCapsules/07-page-background.png', text: 'Page Background' },
      { href: '/images/BowlBig/BowlBigCapsules/06-library-hero.png', text: 'Library Hero' },
    ],
  },
  {
    label: 'Capsules & headers',
    links: [
      { href: '/images/BowlBig/BowlBigCapsules/02-main-capsule.png', text: 'Main Capsule' },
      { href: '/images/BowlBig/BowlBigCapsules/04-vertical-capsule.png', text: 'Vertical Capsule' },
      { href: '/images/BowlBig/BowlBigCapsules/05-library-capsule.png', text: 'Library Capsule' },
      {
        href: '/images/BowlBig/BowlBigCapsules/01-library-header.png',
        text: 'Library Header / Header Capsule',
      },
    ],
  },
  {
    label: 'Announcement trailer',
    links: [
      { href: '/images/BowlBig/GIFS/trailer.mp4', text: 'Announcement Trailer (MP4)' },
    ],
  },
  {
    label: 'Studio logo',
    links: [
      { href: '/images/RayleighStudiosImage.png', text: 'Studio Logo' },
    ],
  },
];

export default function BowlBigPressRelease() {
  useDocumentTitle('Bowl Big Announcement Trailer | Rayleigh Studios');

  return (
    <div className="container press-release">
      <div className="press-header">
        <div className="press-logo">Bowl Big Announcement Trailer</div>
        <div className="press-date-location">
          <strong>FOR IMMEDIATE RELEASE</strong>
          <br />
          Costa Mesa, CA — August 3, 2026
        </div>
        <h1 className="press-headline">
          This is Not Your Parents Bowling: Announcing an Exponential-Scaling Incremental Sports Title on Steam
        </h1>
        <p className="press-subheadline">
          Bowl Big flips traditional bowling on its head, turning a classic pastime into an exponential-scaling incremental game where numbers go sky-high.
        </p>
      </div>

      <div className="press-gameplay-gif" style={{
        margin: '3rem 0',
        textAlign: 'center',
        maxWidth: '100%'
      }}>
        <video
          src="/images/BowlBig/GIFS/HeaderGif.mp4"
          autoPlay
          loop
          muted
          playsInline
          style={{
            maxWidth: '100%',
            height: 'auto',
            borderRadius: '8px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
          }}
        >
          Your browser does not support the video tag.
        </video>
      </div>

      <div className="press-boilerplate" style={{ marginTop: 0, marginBottom: '2rem' }}>
        <h3>Fact Sheet</h3>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '1rem' }}>
          <strong>Announcement Date:</strong> August 3, 2026<br />
          <strong>Release Date:</strong> Late 2026<br />
          <strong>Platforms:</strong> PC (Steam)<br />
          <strong>Player Modes:</strong> Single-player<br />
          <strong>Age Rating:</strong> Not rated<br />
          <strong>Languages:</strong> English
        </p>
      </div>

      <div className="press-body">
        <p>
          <strong>COSTA MESA, CA — August 3, 2026</strong> — Rayleigh Studios has officially announced that one of the oldest sports in the world is getting a massive, chaotic upgrade. Bowl Big is an upcoming casual, indie sports title that flips traditional bowling on its head, turning a classic pastime into an exponential-scaling incremental game where numbers go sky-high.
        </p>

        <p>
          Unlike standard ten-pin bowling, Bowl Big introduces a frenetic incremental gameplay loop. Players start small but quickly scale up, unlocking a deep tech tree to fully upgrade every aspect of their bowling experience. Watch as a single pin multiplies into hundreds, transforming the lane into a highly satisfying, physics-defying cascade of destruction.
        </p>

        <h2 className="press-section-title">Key Features Include:</h2>
        <ul style={{ color: 'var(--text-light)', lineHeight: 2, marginBottom: '2rem' }}>
          <li>
            <strong>Topple Hundreds of Pins at Once:</strong> Start with one then break past the classic ten-pin limit and trigger massive chain reactions of falling pins.
          </li>
          <li>
            <strong>Deep Tech Tree Upgrades:</strong> Unlock powerful upgrades to continuously scale your ball abilities, pin count, and score multipliers.
          </li>
          <li>
            <strong>Tactical Pin Synergies &amp; Ball Power Presets:</strong> Deploy game-changing pin synergies to compound your point values, and swap custom ball presets to adapt to lane changes.
          </li>
          <li>
            <strong>High-Risk Multipliers:</strong> Choose higher difficulty levels that add obstacles to the lane, exchanging a greater challenge for outrageous score multipliers.
          </li>
        </ul>

        <p>
          Gamers ready to watch their scores explode can check out the game and{' '}
          <a
            href="https://store.steampowered.com/app/4691240/Bowl_Big/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--accent-blue)' }}
          >
            add it to their wishlists today
          </a>
          .
        </p>

        <p>
          Coming in late 2026. Download the announce trailer{' '}
          <a
            href="/images/BowlBig/GIFS/trailer.mp4"
            download
            style={{ color: 'var(--accent-blue)' }}
          >
            here
          </a>
          .
        </p>

        <div className="press-boilerplate">
          <h3>About Rayleigh Studios</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, margin: 0 }}>
            Rayleigh Studios is an independent game development studio based in Costa Mesa, California led by solo developer, Porter Killian. Founded on the principle of Rayleigh scattering and the idea of creating light and opening up a world of visual fun, the studio focuses on creating challenging, engaging, and highly satisfying indie titles that make classic concepts better. For more information, visit{' '}
            <Link to="/" style={{ color: 'var(--accent-blue)' }}>
              www.rayleighstudios.com
            </Link>
            .
          </p>
        </div>

        <div className="press-boilerplate" style={{ marginTop: '2rem' }}>
          <h3>Media Contacts</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, margin: 0 }}>
            <strong>Steam Page:</strong>{' '}
            <a
              href="https://store.steampowered.com/app/4691240/Bowl_Big/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--accent-blue)' }}
            >
              store.steampowered.com/app/4691240/Bowl_Big
            </a>
            <br />
            <strong>Press Kit:</strong>{' '}
            <Link to="/bowl-big-press-release" style={{ color: 'var(--accent-blue)' }}>
              rayleighstudios.com/bowl-big-press-release
            </Link>
            <br />
            <strong>Email:</strong>{' '}
            <a href="mailto:press@rayleighstudios.com" style={{ color: 'var(--accent-blue)' }}>
              press@rayleighstudios.com
            </a>
            <br />
            <strong>YouTube:</strong>{' '}
            <a
              href="https://www.youtube.com/@Rayleigh-Studios"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--accent-blue)' }}
            >
              @Rayleigh-Studios
            </a>
          </p>
        </div>

        <div className="press-media-assets">
          <h3>Media Assets Available</h3>
          <div className="press-asset-list">
            {MEDIA_ASSETS.map((asset) => (
              <PressAssetItem key={asset.label} label={asset.label} links={asset.links} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
