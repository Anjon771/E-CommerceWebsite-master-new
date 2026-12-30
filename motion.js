// All the movement on the page. Everything still works with animations turned off.
{
  const $ = (id) => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = $("hero"), top = document.querySelector(".top"), make = $("make");
  const clamp = (n) => Math.min(1, Math.max(0, n)), part = (p, a, b) => clamp((p - a) / (b - a));

  // Things that rise into view
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.15 });
  const watch = () => document.querySelectorAll(".rise,.item,.word").forEach((el) => {
    if (el.classList.contains("item")) el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 3);
    seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  const steps = [...document.querySelectorAll("#steps li")]; let step = -1;
  // Closed wrong, one side hangs lower, open, closed right, and a button leaves
  const bt = [...$("bs").children], YB = [228, 304, 380, 456, 532];
  function scene(p) {
    const n1 = part(p, 0.03, 0.25), un = part(p, 0.52, 0.66), n2 = part(p, 0.68, 0.84), low = part(p, 0.01, 0.06) * (1 - part(p, 0.62, 0.68)), cl = Math.max(n1 * (1 - un), n2), gap = 1 - cl, fall = part(p, 0.89, 1);
    $("hR").setAttribute("transform", `translate(${gap * 74} ${low * 76}) rotate(${gap * -3} 420 600)`); $("hL").setAttribute("transform", `translate(${gap * -74} 0) rotate(${gap * 3} 180 600)`); $("ho").style.opacity = gap;
    bt.forEach((b, i) => { const k = i / 5, on = n2 > 0 ? n2 > k + 0.1 : n1 * 5 > i + 0.5 && un * 5 < 5 - i; let x = 284 - gap * 74 * (1 - i * 0.02), y = YB[i], r = 0, s = on || (n1 >= 1 && low > 0.9 && i === 4 && un === 0) ? 1 : 0.86; if (i === 2 && fall > 0) { const f = Math.min(1, fall / 0.45), g = Math.max(0, (fall - 0.45) / 0.55); y += f * f * (572 - YB[2]) - Math.abs(Math.sin(g * 9)) * 30 * (1 - g); x += f * 40 + g * 330; r = (f * 40 + g * 330) * 2; }
      b.setAttribute("transform", `translate(${x} ${y}) rotate(${r}) scale(${s})`); b.firstChild.setAttribute("fill", low > 0.9 && i === 4 && p > 0.26 && un === 0 ? "#e8553a" : i === 2 && fall > 0 ? "#e8553a" : "#fff"); });
    const o = p > 0.27 && p < 0.52 ? 1 : p > 0.84 ? 1 : 0; $("q").style.opacity = o; $("qt").textContent = p > 0.93 ? "!" : p > 0.84 ? "✓" : "?";
  }
  const AT = [0, 0.27, 0.5, 0.76]; // where each step starts, from 0 to 1
  function play(p) {
    scene(p);
    const n = AT.filter((a) => p >= a).length - 1;
    if (n !== step) { step = n; steps.forEach((s, i) => s.classList.toggle("on", i === n)); make.dataset.step = n; }
  }
  function scrolled() {
    if (!still) hero.style.setProperty("--p", clamp(scrollY / (hero.offsetHeight - innerHeight > 9 ? hero.offsetHeight - innerHeight : innerHeight)).toFixed(3));
    top.classList.toggle("solid", scrollY > hero.offsetHeight - 80);
    const r = make.getBoundingClientRect(); play(clamp(-r.top / (r.height - innerHeight)));
  }
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); scrolled();

  // Small things follow the pointer a little
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // The product flies to the order
  document.addEventListener("added", ({ detail: img }) => {
    const open = $("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
