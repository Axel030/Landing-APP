import React, { useEffect, useState, useRef } from "react";

const mods = import.meta.glob(
  "../assets/CARRUSEL/**/*.{png,jpg,jpeg,webp,gif,svg,PNG,JPG,JPEG,WEBP,GIF,SVG}",
  { eager: true, import: "default" }
);
const images = Object.keys(mods).sort().map(k => mods[k]);

export default function FloatingCarousel({ height = "100%", interval = 2500, autoplay = true }) {
  const [i, setI] = useState(0);
  const n = images.length;
  const wrapRef = useRef(null);
  const imgRefs = useRef([]);

  useEffect(() => {
    if (!autoplay || n < 2) return;
    const id = setInterval(() => setI(v => (v + 1) % n), interval);
    return () => clearInterval(id);
  }, [autoplay, interval, n]);

  // calcula el rectángulo visible del bitmap dentro del contenedor (object-fit: contain)
  useEffect(() => {
    const wrap = wrapRef.current; if (!wrap) return;

    const compute = () => {
      const img = imgRefs.current[i]; if (!img) return;

      const W = wrap.clientWidth;
      const H = wrap.clientHeight;

      const nW = img.naturalWidth  || W;
      const nH = img.naturalHeight || H;

      const scale = Math.min(W / nW, H / nH);
      const cW = Math.round(nW * scale);
      const cH = Math.round(nH * scale);

      const left   = Math.max(0, (W - cW) / 2);
      const top    = Math.max(0, (H - cH) / 2);
      const right  = Math.max(0, W - cW - left);
      const bottom = Math.max(0, H - cH - top);

      const S = Math.max(W, H);
      const tube   = Math.max(4,  Math.round(S * 0.012)); // ~1.2% grosor
      const spread = Math.max(36, Math.round(S * 0.12));  // halo

      wrap.style.setProperty("--inset-l", `${left}px`);
      wrap.style.setProperty("--inset-t", `${top}px`);
      wrap.style.setProperty("--inset-r", `${right}px`);
      wrap.style.setProperty("--inset-b", `${bottom}px`);
      wrap.style.setProperty("--tube",   `${tube}px`);
      wrap.style.setProperty("--spread", `${spread}px`);
    };

    // asegura medidas tras la carga de la imagen
    const img = imgRefs.current[i];
    if (img && !img.complete) img.addEventListener("load", compute, { once: true });

    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(wrap);
    window.addEventListener("resize", compute);
    return () => { ro.disconnect(); window.removeEventListener("resize", compute); };
  }, [i]);

  if (n === 0) return null;

  const wrap = {
    position:"relative", width:"100%",
    height: typeof height === "number" ? `${height}px` : height,
    overflow:"visible", borderRadius:"16px", background:"transparent", pointerEvents:"none"
  };
  const slide = idx => ({ position:"absolute", inset:0, display:"grid", placeItems:"center",
    opacity: idx===i ? 1 : 0, transition:"opacity .6s ease" });
  const imgS = { width:"100%", height:"100%", objectFit:"contain", borderRadius:"inherit" };

  return (
    <div ref={wrapRef} className="neon-glow float-y" style={wrap}>
      {images.map((src, idx) => (
        <div key={idx} style={slide(idx)}>
          <img ref={el => (imgRefs.current[idx] = el)} src={src} alt={`slide ${idx+1}`} style={imgS} />
        </div>
      ))}
      <div className="neon-frame" aria-hidden="true" />
    </div>
  );
}
