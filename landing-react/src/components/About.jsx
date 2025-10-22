import React from "react";

export default function About() {
  return (
    <section className="about">
      <div className="about-text">
        <h2>Sobre JobApp</h2>
        <p>
          Encuentra trabajos cercanos y recibe notificaciones de nuevas oportunidades segÃºn tus habilidades.
        </p>
      </div>
      <div className="about-image">
        <img src="/assets/map.jpg" alt="Mapa de trabajos" />
      </div>
    </section>
  );
}

