import FloatingCarousel from "./FloatingCarousel.jsx";

export default function Hero() {
  return (
    <section style={{paddingTop:"64px",paddingBottom:"64px", 
      display:"grid",
      gridTemplateColumns: "1fr min(420px, 40%)",
      gap:"32px",
      alignItems:"center",
      padding:"48px 24px",
    }}>
      <div>
        <h2 style={{paddingTop:"64px",paddingBottom:"64px", color:"#60a5fa",margin:"0 0 8px"}}>Bienvenido a JobApp</h2>
        <h1 style={{paddingTop:"64px",paddingBottom:"64px", fontSize:"clamp(28px,5vw,56px)",lineHeight:1.1,margin:"0 0 16px"}}>
          Encuentra <span style={{paddingTop:"64px",paddingBottom:"64px", color:"#38bdf8"}}>trabajos</span><br/>cerca de ti
        </h1>
        <p style={{paddingTop:"64px",paddingBottom:"64px", opacity:.9,maxWidth:"56ch"}}>
          Explora oportunidades laborales en tu ciudad y personaliza tu perfil para recibir las mejores ofertas.
        </p>
        <div style={{paddingTop:"64px",paddingBottom:"64px", marginTop:"24px"}}>
          <button style={{paddingTop:"64px",paddingBottom:"64px", 
            background:"#38bdf8",border:"none",color:"#04101f",
            padding:"12px 24px",borderRadius:12,cursor:"pointer",fontWeight:700
          }}>Comenzar</button>
        </div>
      </div>

      {/* carrusel en el lugar de la imagen */}
      <div style={{paddingTop:"64px",paddingBottom:"64px", justifySelf:"center",width:"100%"}}>
        <FloatingCarousel height={360} autoplay interval={2500} />
      </div>
    </section>
  );
}


