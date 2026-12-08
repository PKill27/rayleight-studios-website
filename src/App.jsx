import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import GamePage from './pages/GamePage';
import PressRelease from './pages/PressRelease';
import BowlBigPressRelease from './pages/BowlBigPressRelease';
import Devlog from './pages/Devlog';
import NotFound from './pages/NotFound';
import usePageMeta from './hooks/usePageMeta';
import { GAMES } from './data/games';

function App() {
  usePageMeta();

  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          {GAMES.map((game) => (
            <Route key={game.slug} path={game.path} element={<GamePage game={game} />} />
          ))}
          <Route path="/devlog" element={<Devlog />} />
          <Route path="/dontcrack-press-release" element={<PressRelease />} />
          <Route path="/bowl-big-press-release" element={<BowlBigPressRelease />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
