/* Un gesto, una parada. Marcá cada escena con data-parada (con un número: cuántos ms tarda en llegar).
   Si una escena no entra en la pantalla, tiene además una parada en su final: nunca se saltea una parte.
   Las muy largas (un formulario, una lista) se recorren con scroll común entre su comienzo y su final.
   Con el dedo lo resuelve el navegador (scroll-snap, en el CSS). Con ratón, trackpad o teclado, esto. */
type Punto = { y: number; ms: number; hasta: number };

export function paradas(): () => void {
  const html = document.documentElement;
  const escenas = Array.from(document.querySelectorAll<HTMLElement>("[data-parada]"));
  if (!escenas.length) return () => {};
  const calma = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dedo = !window.matchMedia("(hover: hover)").matches;
  /* marcas invisibles en el final de cada escena más alta que la pantalla */
  const marcas = document.createElement("div");
  marcas.className = "marcas-parada";
  marcas.setAttribute("aria-hidden", "true");
  document.body.appendChild(marcas);
  let puntos: Punto[] = [];
  let puestas = "";
  const alto = () => window.innerHeight;
  const tope = () => html.scrollHeight - alto();

  function medir() {
    puntos = [];
    const finales: number[] = [];
    /* la pantalla con la barra del navegador escondida: esa diferencia no cuenta como contenido */
    const pantalla = Math.max(alto(), marcas.offsetHeight);
    const pone = (y: number, ms: number) => {
      const p = Math.round(Math.min(y, tope()));
      const u = puntos[puntos.length - 1];
      if (!u || p - u.y > 8) puntos.push({ y: p, ms, hasta: p });
    };
    for (const el of escenas) {
      const b = el.getBoundingClientRect();
      if (!b.height) continue;
      const y = b.top + window.scrollY;
      const ms = Number(el.dataset.parada) || 850;
      pone(y, ms);
      /* lo que sobra hasta ahí es margen, no contenido */
      if (b.height <= pantalla * 1.12) continue;
      const fin = Math.min(Math.round(y + b.height - alto()), tope());
      finales.push(Math.round(y + b.height));
      if (fin - y > alto() * 0.55) puntos[puntos.length - 1]!.hasta = fin;
      pone(fin, ms);
    }
    pone(tope(), 850);
    if (dedo && puestas !== finales.join()) {
      puestas = finales.join();
      marcas.replaceChildren(
        ...finales.map((y) => {
          const m = document.createElement("i");
          m.style.top = `${y}px`;
          return m;
        }),
      );
    }
  }
  const talla = new ResizeObserver(medir);
  talla.observe(document.body);
  medir();
  html.classList.add("paradas");
  window.addEventListener("resize", medir);
  const soltar = () => {
    html.classList.remove("paradas");
    marcas.remove();
    talla.disconnect();
    window.removeEventListener("resize", medir);
  };
  if (dedo) return soltar;

  let anim = 0;
  let libre = false;
  let destino = 0;
  let quieto = 0;
  let ultima = 0;
  let fuerza = 0;
  let pico = 0;
  let llegada = 0;
  let cuadro = 0;
  let junta = 0;
  let paseando = false;
  let previo = window.scrollY;
  let rumbo = 0;
  const pone = (y: number) => window.scrollTo({ top: y, behavior: "instant" });
  const frenar = () => {
    cancelAnimationFrame(anim);
    anim = 0;
    libre = false;
  };

  function ir(i: number) {
    const p = puntos[i];
    if (!p) return;
    frenar();
    const desde = window.scrollY;
    /* de vuelta, el mismo tramo tarda lo mismo */
    const ms = calma ? 0 : p.y < desde ? (puntos[i + 1] ?? p).ms : p.ms;
    let t0 = 0;
    let antes = 0;
    cuadro = 0;
    const paso = (n: number) => {
      t0 ||= n;
      if (antes && n - antes > 34) cuadro = Math.max(cuadro, n - antes);
      antes = n;
      const k = ms ? Math.min(1, (n - t0) / ms) : 1;
      const f = k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2;
      pone(desde + (p.y - desde) * f);
      anim = k < 1 ? requestAnimationFrame(paso) : 0;
      if (!anim) llegada = performance.now();
    };
    anim = requestAnimationFrame(paso);
  }
  /** Lleva a la parada que sigue. */
  function mover(d: number): boolean {
    const y = window.scrollY;
    let i = puntos.findIndex((p) => (d > 0 ? p.y > y + 2 : p.y >= y - 2));
    if (d < 0) i = (i < 0 ? puntos.length : i) - 1;
    if (i < 0 || !puntos[i]) return false;
    ir(i);
    return true;
  }
  /** Dentro de una escena muy larga avanza d píxeles, sin pasarse de su comienzo ni de su final. */
  function pasear(d: number): boolean {
    const y = libre ? destino : window.scrollY;
    const p = puntos.find((q) => q.hasta > q.y && (d > 0 ? y >= q.y - 2 && y < q.hasta - 2 : y > q.y + 2 && y <= q.hasta + 2));
    if (!p) return libre;
    destino = Math.min(p.hasta, Math.max(p.y, y + d));
    if (libre) return true;
    frenar();
    libre = true;
    let antes = 0;
    const paso = (n: number) => {
      const dt = antes ? Math.min(0.1, (n - antes) / 1000) : 0.016;
      antes = n;
      const falta = destino - window.scrollY;
      const cerca = calma || Math.abs(falta) < 1.5;
      const da = falta * (1 - Math.exp(-dt * 16));
      pone(cerca ? destino : window.scrollY + (Math.abs(da) < 1 ? Math.sign(falta) : da));
      if (!cerca) return void (anim = requestAnimationFrame(paso));
      frenar();
      if (destino === p.y || destino === p.hasta) llegada = performance.now();
    };
    anim = requestAnimationFrame(paso);
    return true;
  }
  const rueda = (e: WheelEvent) => {
    if (e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    /* un cuadro de texto con su propio scroll se maneja solo */
    const caja = (e.target as HTMLElement).closest?.("textarea");
    if (caja && caja.scrollHeight > caja.clientHeight + 2) return;
    const d = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? alto() : 1);
    if (!d) return;
    e.preventDefault();
    const ahora = e.timeStamp;
    const pasaron = ahora - ultima;
    /* en un equipo lento los avisos llegan espaciados: ahí se espera más para creer que hubo una pausa */
    const corte = pasaron > 160 + Math.min(500, cuadro * 2);
    /* El trackpad sigue mandando impulso después de soltarlo, y eso no es otro gesto: el ritmo solo baja.
       Si vuelve a subir, o son dientes parejos de una ruedita, sí. */
    const ritmo = Math.abs(d) / Math.max(12, pasaron);
    const diente = Math.abs(d) >= 80 && Math.abs(d) === fuerza && pasaron > 24;
    const nuevo = corte || (ahora - llegada > 120 && (ritmo > pico * 1.6 + 0.3 || diente));
    pico = corte || nuevo ? ritmo : Math.max(ritmo, pico * 0.93);
    ultima = ahora;
    fuerza = Math.abs(d);
    if (anim && !libre) return;
    if (corte || junta * d < 0) junta = 0;
    /* el impulso que trajo hasta acá no arranca el paseo, pero una vez en marcha lo sigue */
    if (libre || nuevo || paseando) {
      if (nuevo) paseando = false;
      if (pasear(d)) return void (paseando = true);
    }
    if (!nuevo && !junta) return;
    paseando = false;
    junta += d;
    if (Math.abs(junta) < 12) return;
    junta = 0;
    mover(d);
  };
  const tecla = (e: KeyboardEvent) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    const el = e.target as HTMLElement;
    if (el.closest?.("input, textarea, select, [contenteditable]") || (e.key === " " && el.closest?.("a, button, summary"))) return;
    const flecha = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    const pagina = e.key === "PageDown" || (e.key === " " && !e.shiftKey) ? 1 : e.key === "PageUp" || e.key === " " ? -1 : 0;
    if (!flecha && !pagina) return;
    e.preventDefault();
    if ((!anim || libre) && !pasear(flecha * 90 + pagina * alto() * 0.85)) mover(flecha + pagina);
  };
  /* si igual quedó a mitad de camino (barra de scroll, pantalla táctil de una notebook), termina el viaje */
  const asentar = () => {
    if (anim) return;
    const y = window.scrollY;
    if (puntos.some((p) => y >= p.y - 2 && y <= p.hasta + 2)) return;
    const i = puntos.findIndex((p) => p.y > y);
    if (i < 1) return;
    const a = puntos[i - 1]!.y;
    ir((y - a) / (puntos[i]!.y - a) > (rumbo > 0 ? 0.15 : 0.85) ? i : i - 1);
  };
  const soporta = "onscrollend" in window;
  const alMover = () => {
    const y = window.scrollY;
    if (y !== previo) rumbo = y - previo;
    previo = y;
    if (soporta || anim) return;
    window.clearTimeout(quieto);
    quieto = window.setTimeout(asentar, 180);
  };
  window.addEventListener("wheel", rueda, { passive: false });
  window.addEventListener("keydown", tecla);
  window.addEventListener("scroll", alMover, { passive: true });
  if (soporta) window.addEventListener("scrollend", asentar);
  window.addEventListener("touchstart", frenar, { passive: true });
  /* un enlace del menú manda sobre la animación en curso */
  document.addEventListener("click", frenar, true);
  return () => {
    soltar();
    frenar();
    window.clearTimeout(quieto);
    window.removeEventListener("wheel", rueda);
    window.removeEventListener("keydown", tecla);
    window.removeEventListener("scroll", alMover);
    window.removeEventListener("scrollend", asentar);
    window.removeEventListener("touchstart", frenar);
    document.removeEventListener("click", frenar, true);
  };
}
