import flyerImage from './assets/MORTECH.png';
import flyerVideo from './assets/140002144153756279-7ebe8e0632e74a53b6b50c6e24bb1cb9.mp4';

function App() {
  return (
    <div className="flyer-page">
      <div className="flyer-card">
        <div className="flyer-topbar">
          <div className="topbar-text">Flyer Mortech</div>
        </div>

        <main className="flyer-preview">
          <img src={flyerImage} alt="Flyer Mortech" />
          <div className="flyer-video-shell">
            <video className="flyer-video" controls playsInline>
              <source src={flyerVideo} type="video/mp4" />
              Votre navigateur ne supporte pas la vidéo.
            </video>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
