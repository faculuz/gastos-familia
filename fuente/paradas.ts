/* Un gesto, una parada. Marcá en el HTML:
   data-parada   cada escena donde el scroll tiene que frenar (con un número: cuántos ms tarda en llegar)
   data-libre    lo que viene después, que se lee con scroll común
   Con el dedo lo resuelve el navegador (scroll-snap, en el CSS). Con ratón, trackpad o teclado, esto. */
export function paradas(): () => void {
  const html = document.documentElement;
  const escenas = Array.from(document.querySelectorAll<HTMLElement>("[data-parada]"));
  const libre = document.querySelector<HTMLElement>("[data-libre]");
  if (!escenas.length) return () => {};
  html.classList.add("paradas");
  if (!window.matchMedia("(hover: hover)").matches) return () => html.classList.remove("paradas");

  const calma = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let puntos: { y: number; ms: number }[] = [];
  let fin = 0;
  let anim = 0;
  let quieto = 0;
  let ultima = 0;
  let fuerza = 0;
  let pico = 0;
  let llegada = 0;
  let cuadro = 0;
  let junta = 0;
  let previo = window.scrollY;
  let rumbo = 0;
  const alto = () => window.innerHeight;
  const tope = () => html.scrollHeight - alto();

  function medir() {
    puntos = [];
    const pone = (y: number, ms: number) => {
      const p = Math.round(Math.min(y, tope()));
      if (!puntos.length || p - puntos[puntos.length - 1]!.y > 40) puntos.push({ y: p, ms });
    };
    for (const el of escenas) {
      const b = el.getBoundingClientRect();
      const y = b.top + window.scrollY;
      const ms = Number(el.dataset.parada) || 850;
      if (!b.height) continue;
      pone(y, ms);
      /* si a la escena le falta bastante para entrar entera, tiene otra parada que muestra el final */
      if (b.height > alto() * 1.18) pone(y + b.height - alto(), ms);
    }
    if (libre) pone(libre.getBoundingClientRect().top + window.scrollY, 850);
    fin = puntos[puntos.length - 1]!.y;
  }
  function ir(i: number) {
    const p = puntos[i];
    if (!p) return;
    cancelAnimationFrame(anim);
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
      window.scrollTo({ top: desde + (p.y - desde) * f, behavior: "instant" });
      anim = k < 1 ? requestAnimationFrame(paso) : 0;
      if (!anim) llegada = performance.now();
    };
    anim = requestAnimationFrame(paso);
  }
  /** Lleva a la parada que sigue. false: ya no hay, que siga el scroll común. */
  function mover(d: number): boolean {
    const y = window.scrollY;
    if (d > 0 ? y >= fin - 2 : y > fin + 2) return false;
    let i = puntos.findIndex((p) => (d > 0 ? p.y > y + 2 : p.y >= y - 2));
    if (d < 0) i = (i < 0 ? puntos.length : i) - 1;
    if (i < 0) return false;
    ir(i);
    return true;
  }
  const rueda = (e: WheelEvent) => {
    if (e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const d = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? alto() : 1);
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
    if (anim) return e.preventDefault();
    const y = window.scrollY;
    if (d > 0 ? y >= fin - 2 : y > fin + 2) {
      junta = 0;
      /* al llegar a la parte de lectura, el impulso que sobra no te pasa de largo */
      if (!nuevo && Math.abs(y - fin) <= 2) e.preventDefault();
      return;
    }
    e.preventDefault();
    if (corte || junta * d < 0) junta = 0;
    if (!nuevo && !junta) return;
    junta += d;
    if (Math.abs(junta) < 12) return;
    junta = 0;
    mover(d);
  };
  const tecla = (e: KeyboardEvent) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    const el = e.target as HTMLElement;
    if (el.closest?.("input, textarea, select, [contenteditable]") || (e.key === " " && el.closest?.("a, button, summary"))) return;
    const d = ["ArrowDown", "PageDown"].includes(e.key) || (e.key === " " && !e.shiftKey) ? 1 : ["ArrowUp", "PageUp"].includes(e.key) || e.key === " " ? -1 : 0;
    if (!d) return;
    if (anim || mover(d)) e.preventDefault();
  };
  /* si igual quedó a mitad de camino (barra de scroll, pantalla táctil de una notebook), termina el viaje */
  const asentar = () => {
    if (anim) return;
    const y = window.scrollY;
    if (y >= fin - 2) return;
    const i = puntos.findIndex((p) => p.y > y);
    if (i < 1) return;
    const a = puntos[i - 1]!.y;
    const f = (y - a) / (puntos[i]!.y - a);
    if (Math.abs(y - a) <= 2) return;
    ir(f > (rumbo > 0 ? 0.15 : 0.85) ? i : i - 1);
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
  const frenar = () => {
    cancelAnimationFrame(anim);
    anim = 0;
  };
  const talla = new ResizeObserver(medir);
  talla.observe(document.body);
  medir();
  window.addEventListener("resize", medir);
  window.addEventListener("wheel", rueda, { passive: false });
  window.addEventListener("keydown", tecla);
  window.addEventListener("scroll", alMover, { passive: true });
  if (soporta) window.addEventListener("scrollend", asentar);
  window.addEventListener("touchstart", frenar, { passive: true });
  /* un enlace del menú manda sobre la animación en curso */
  document.addEventListener("click", frenar, true);
  return () => {
    html.classList.remove("paradas");
    frenar();
    window.clearTimeout(quieto);
    talla.disconnect();
    window.removeEventListener("resize", medir);
    window.removeEventListener("wheel", rueda);
    window.removeEventListener("keydown", tecla);
    window.removeEventListener("scroll", alMover);
    window.removeEventListener("scrollend", asentar);
    window.removeEventListener("touchstart", frenar);
    document.removeEventListener("click", frenar, true);
  };
}
