export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        {/* Header superior */}
        <header className="hero-header">
          <h2>Bienvenido a JobApp</h2>
          <p>Explora oportunidades laborales en tu ciudad y personaliza tu perfil.</p>
        </header>

        {/* Título principal */}
        <h1>
          Encuentra <span>trabajos cerca de ti</span>
        </h1>
        <p>
          Explora oportunidades laborales en tu ciudad y personaliza tu perfil para recibir las mejores ofertas.
        </p>
        <button className="cta">Comenzar</button>
      </div>

      <div className="hero-image">
        <img src="/assets/mockup.png" alt="Mockup App" />
      </div>
    </section>
  );
}
