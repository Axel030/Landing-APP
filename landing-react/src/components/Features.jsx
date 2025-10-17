import React from "react";

export default function Features() {
  const features = [
    {
      id: "icon-caja",
      title: "Mapa Interactivo",
      text: "Visualiza las oportunidades laborales en tu área en tiempo real.",
    },
    {
      id: "icon-libro",
      title: "Ofertas Actualizadas",
      text: "Desliza entre las últimas vacantes publicadas según tus habilidades.",
    },
    {
      id: "icon-user",
      title: "Perfil Personalizado",
      text: "Administra tu perfil y habilidades para encontrar mejores oportunidades.",
    },
  ];

  return (
    <section className="features">
      {features.map((f) => (
        <div className="feature" key={f.id}>
          <svg className="feature-icon">
            <use xlinkHref={`/assets/iconos.svg#${f.id}`} />
          </svg>
          <h3>{f.title}</h3>
          <p>{f.text}</p>
        </div>
      ))}
    </section>
  );
}
