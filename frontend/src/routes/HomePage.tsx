import { AccessibilityPreferences } from '../components/accessibility/AccessibilityPreferences'
import { Link } from '../app/router'

export function HomePage() {
  return (
    <div className="page home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <div>
          <p className="eyebrow">PWA de turismo inclusivo</p>
          <h1 id="home-title">RUTAIDEMO</h1>
          <p className="hero-subtitle">
            Ruta sensorial accesible para turismo sin barreras
          </p>
          <p>
            Acompañamiento con mapa accesible, audio guía, recurso táctil,
            seguridad contextual y asistencia guiada.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary button-large" to="/map">
              Iniciar recorrido accesible
            </Link>
            <Link className="button button-secondary button-large" to="/map#mapa">
              Ir al mapa accesible
            </Link>
          </div>
        </div>
      </section>

      <section className="content-section" aria-labelledby="how-title">
        <div className="section-heading">
          <h2 id="how-title">Cómo funciona</h2>
        </div>
        <ol className="steps-list">
          <li>Activa o selecciona un punto de la ruta.</li>
          <li>Recibe orientación accesible.</li>
          <li>Explora audio, guía escrita y recurso táctil.</li>
          <li>
            Avanza al siguiente punto o reporta una barrera si aparece.
          </li>
        </ol>
      </section>

      <AccessibilityPreferences />

      <section className="manager-access" aria-labelledby="manager-access-title">
        <div>
          <h2 id="manager-access-title">Acceso para gestores</h2>
          <p>Uso interno para revisar reportes de accesibilidad de la ruta.</p>
        </div>
        <Link className="text-link" to="/manager">
          Abrir vista administrativa
        </Link>
      </section>
    </div>
  )
}
