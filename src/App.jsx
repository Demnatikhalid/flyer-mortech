import logoImage from './assets/mortech-logo-cropped.png';
import heroVideo from './assets/140002144153756279-7ebe8e0632e74a53b6b50c6e24bb1cb9.mp4';
import networkPhoto from './assets/reseau-informatique-w3pr4.jpeg';
import cameraPhoto from './assets/OIP (4).jpg';
import installPhoto from './assets/R.jpg';

function App() {
  return (
    <div className="flyer-page">
      <div className="flyer-card">
        <header className="flyer-topbar">
          <div className="topbar-logo">
            <img src={logoImage} alt="Mortech Solutions" />
          </div>
          <div className="topbar-text">Solutions réseau & sécurité informatique</div>
        </header>

        <section className="flyer-hero">
          <div className="hero-copy">
            <span className="hero-eyebrow">Prestations en informatique</span>
            <h1>La solution complète pour votre réseau, votre sécurité et vos installations</h1>
            <p>
              Mortech Solutions résout vos réclamations techniques, vend du matériel réseau et installe 
              des caméras, systèmes incendie, détecteurs de mouvement et solutions de pointage.
            </p>

            <div className="hero-badges">
              <div>Maintenance matériel et logiciel</div>
              <div>Installation caméras IP/analogues</div>
              <div>Systèmes incendie et contrôle d’accès</div>
            </div>

            <div className="hero-contact">
              <div className="contact-card">
                <strong>+212 88933073</strong>
                <span>Contact direct</span>
              </div>
              <div className="contact-card contact-secondary">
                <strong>mortech-solution@gamil.com</strong>
                <span>Email professionnel</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="video-card">
              <video className="hero-video" controls muted loop playsInline>
                <source src={heroVideo} type="video/mp4" />
                Votre navigateur ne supporte pas la vidéo.
              </video>
            </div>
            <div className="media-grid">
              <div className="media-card">
                <img src={networkPhoto} alt="Réseau informatique" />
                <span>Réseau</span>
              </div>
              <div className="media-card">
                <img src={cameraPhoto} alt="Installation caméra" />
                <span>Caméra</span>
              </div>
              <div className="media-card">
                <img src={installPhoto} alt="Installation système" />
                <span>Installation</span>
              </div>
            </div>
          </div>
        </section>

        <section className="services-block">
          <div className="services-header">
            <span>Nos services</span>
            <p>Une équipe prête à répondre à tous vos besoins en réseau et sécurité.</p>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <h3>Maintenance & support</h3>
              <p>Réparation du matériel, mise à jour logicielle et gestion des réclamations.</p>
            </div>
            <div className="service-card">
              <h3>Équipements réseau</h3>
              <p>Vente et installation de routeurs, switches, câbles et infrastructures réseau.</p>
            </div>
            <div className="service-card">
              <h3>Vidéosurveillance</h3>
              <p>Caméras IP et analogiques, supervision en temps réel et sécurité vidéo.</p>
            </div>
            <div className="service-card">
              <h3>Pointage & accès</h3>
              <p>Solutions de gestion des flux, pointage des employés et contrôle d’accès.</p>
            </div>
          </div>
        </section>

        <footer className="flyer-footer">
          <div>
            <strong>Contactez-nous</strong>
            <p>+212 88933073</p>
            <p>mortech-solution@gamil.com</p>
          </div>
          <div className="footer-note">
            <p>Installation complète de réseau, sécurité incendie et systèmes de surveillance.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
