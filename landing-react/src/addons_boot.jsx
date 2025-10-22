console.log("addons_boot loaded");

/* Reveal automático para section, .card e imágenes */
const targets = () => document.querySelectorAll("section, .card, img");
const io = new IntersectionObserver((entries, obs)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add("in");
      obs.unobserve(e.target);
    }
  });
},{ rootMargin:"-10% 0px -10% 0px", threshold:0.1 });

const attach = () => targets().forEach(el=>{
  if(!el.classList.contains("reveal")) el.classList.add("reveal");
  io.observe(el);
});
attach();
document.addEventListener("vite:afterUpdate", attach);
