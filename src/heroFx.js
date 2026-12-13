// Hero effects for the landing screen, written without React so they stay small and self-contained.
//
// initCodeField: a narrow band of green code (at most 3 lines) appears at the pointer, only inside
//   the hero backdrop, never left of the name ([data-fx-left]) and never behind elements marked
//   with [data-fx-clear] (name, text, buttons).

const CODE = `routing.SetArcCostEvaluatorOfAllVehicles(transit_cb)  params.first_solution_strategy = PATH_CHEAPEST_ARC  solution = routing.SolveWithParameters(params)  for stop in tour.stops: eta += drive_time(prev, stop)  if logger.temp_c > 8.0: raise_excursion(shipment)  hold_budget_min -= leg.duration_min  const util = (occupied / capacity) * 100  status = util > 85 ? "red" : util > 70 ? "amber" : "green"  call_off.qty_delta = forecast.qty - previous.qty  await fetch("/api/orders?date=" + today)  SELECT part_no, SUM(qty) FROM call_offs GROUP BY part_no;  vehicles.sort((a, b) => a.load - b.load)  takt_s = shift_s / planned_units  bottleneck = max(stations, key=lambda s: s.queue)  `;
const GLITCH = "{}[]()<>=+-*/_;:.#$01";

export function initCodeField(backdrop, canvas) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!finePointer) return () => {};

  const ctx = canvas.getContext("2d");
  const FONT_PX = 12;
  const LINE = 16;
  const RADIUS = 190;     // horizontal reach of the band
  const BAND_ROWS = 1;    // rows above and below the pointer row -> 3 lines max
  let cw = 7.2, cols = 0, rows = 0, w = 0, h = 0, dpr = 1;
  let px = -9999, py = -9999, inside = false, strength = 0, raf = 0;
  let clear = [];
  let minX = 0;
  const glitched = new Map(); // cell index -> frames left

  function resize() {
    const r = backdrop.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = `${FONT_PX}px "JetBrains Mono", ui-monospace, monospace`;
    ctx.textBaseline = "top";
    cw = ctx.measureText("M").width || 7.2;
    cols = Math.ceil(w / cw);
    rows = Math.ceil(h / LINE);
  }

  function measureClear() {
    const b = backdrop.getBoundingClientRect();
    const left = backdrop.parentElement.querySelector("[data-fx-left]");
    minX = left ? left.getBoundingClientRect().left - b.left : 0;
    clear = [...backdrop.parentElement.querySelectorAll("[data-fx-clear]")].map((el) => {
      const r = el.getBoundingClientRect();
      const pad = 12;
      return [r.left - b.left - pad, r.top - b.top - pad, r.right - b.left + pad, r.bottom - b.top + pad];
    });
  }

  const blocked = (x, y) => clear.some(([l, t, r, btm]) => x + cw > l && x < r && y + LINE > t && y < btm);

  function frame() {
    raf = 0;
    strength += ((inside ? 1 : 0) - strength) * 0.12;
    ctx.clearRect(0, 0, w, h);
    if (strength < 0.01 && !inside) { strength = 0; return; }

    const c0 = Math.max(0, Math.ceil(minX / cw), Math.floor((px - RADIUS) / cw));
    const c1 = Math.min(cols, Math.ceil((px + RADIUS) / cw));
    const pr = Math.floor(py / LINE);
    const r0 = Math.max(0, pr - BAND_ROWS);
    const r1 = Math.min(rows, pr + BAND_ROWS + 1);

    for (let r = r0; r < r1; r++) {
      for (let c = c0; c < c1; c++) {
        const x = c * cw, y = r * LINE;
        const d = Math.abs(x + cw / 2 - px);
        if (d > RADIUS || blocked(x, y)) continue;
        const idx = r * cols + c;
        let ch = CODE[idx % CODE.length];
        if (!reduce && Math.random() < 0.004) glitched.set(idx, 6 + (Math.random() * 6) | 0);
        if (glitched.has(idx)) ch = GLITCH[(Math.random() * GLITCH.length) | 0];
        if (ch === " ") continue;
        const a = Math.pow(1 - d / RADIUS, 1.5) * (r === pr ? 0.75 : 0.4) * strength;
        ctx.fillStyle = `rgba(74, 222, 128, ${a.toFixed(3)})`;
        ctx.fillText(ch, x, y);
      }
    }
    for (const [k, v] of glitched) {
      if (v <= 1) glitched.delete(k);
      else glitched.set(k, v - 1);
    }
    raf = requestAnimationFrame(frame);
  }

  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

  function onMove(e) {
    const b = backdrop.getBoundingClientRect();
    px = e.clientX - b.left; py = e.clientY - b.top;
    const was = inside;
    inside = px >= 0 && py >= 0 && px <= b.width && py <= b.height;
    if (inside) { if (!was) measureClear(); kick(); }
    else if (was) kick();
  }
  const onLeave = () => { inside = false; kick(); };
  const onResize = () => { resize(); measureClear(); };

  resize();
  measureClear();
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerleave", onLeave);
  window.addEventListener("resize", onResize);
  window.addEventListener("scroll", measureClear, { passive: true });
  document.fonts?.ready.then(onResize);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerleave", onLeave);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("scroll", measureClear);
  };
}
