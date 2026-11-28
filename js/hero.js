/* ==========================================================================
   hero.js — "The Paper Stack" scroll hero
   Adapted from Ali's design library:
     daily-originals/2026-11-03_2105_scroll-contour-stack-headline (Ṭabaqāt)
   Kept from the original: sticky stage in a tall track, progress lerped every
   frame (0.12), phase mapping with seg(), sheets as real CSS‑3D planes,
   billboarded tabs (inverse of the model's rotation), copy panels crossfading
   by data-from / data-to, reduced‑motion still state.
   Changed for It's Apple: the sheets are the REAL logo cut into its 7 paper
   layers (assets/img/logo-layers). At rest the gap is 0, so the stack *is*
   the logo; scrolling tilts it, lifts the layers apart with a clickable
   department label on each, then presses them back into the logo.
   Only transform/opacity animate → smooth at 60 fps.
   ========================================================================== */
(function () {
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));            // 0→1 inside [a,b]
  const ease = (t) => 1 - Math.pow(1 - t, 3);                     // easeOutCubic
  const easeIO = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const lerp = (a, b, t) => a + (b - a) * t;

  window.mountHero = function (root, opts) {
    const { t, catName, catShort } = opts;
    const layers = window.LOGO_LAYERS;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    root.innerHTML = `
    <section class="hero ${reduce ? "is-still" : ""}" aria-label="It's Apple">
      <div class="hero-track">
        <div class="hero-stage">
          <div class="hero-bg" aria-hidden="true"><span class="hb hb1"></span><span class="hb hb2"></span><span class="hb hb3"></span></div>
          <div class="hero-copy">
            <div class="hc" data-from="0" data-to=".2">
              <p class="eyebrow">${t("heroEyebrow")}</p>
              <h1 class="hero-title">${t("heroTitle")}</h1>
              <p class="hero-sub">${t("heroSub")}</p>
              <div class="hero-cta"><a class="btn btn-primary" href="#/shop">${t("shopNow")}</a><a class="btn btn-ghost" href="#/offers">${t("seeOffers")}</a></div>
            </div>
            <div class="hc" data-from=".23" data-to=".44">
              <p class="eyebrow">${t("heroEyebrow2")}</p>
              <h2 class="hero-title sm">${t("heroTitle2")}</h2>
              <p class="hero-sub">${t("heroSub2")}</p>
            </div>
            <div class="hc" data-from=".48" data-to=".78">
              <p class="eyebrow">${t("heroEyebrow3")}</p>
              <h2 class="hero-title sm">${t("heroTitle3")}</h2>
              <p class="hero-sub">${t("heroSub3")}</p>
            </div>
            <div class="hc" data-from=".82" data-to="1.01">
              <p class="eyebrow">${t("heroEyebrow4")}</p>
              <h2 class="hero-title sm">${t("heroTitle4")}</h2>
              <div class="hero-cta"><a class="btn btn-primary" href="#/shop">${t("startShopping")}</a><a class="btn btn-ghost" href="#/scooter-finder">${t("findScooter")}</a></div>
            </div>
          </div>
          <div class="hero-scene">
            <div class="model">
              ${layers.map((s, i) => `<div class="sheet" data-i="${i}"><img class="sheet-sh" src="${s.img}" alt="" aria-hidden="true"><img class="sheet-img" src="${s.img}" alt="" ${i ? 'aria-hidden="true"' : 'alt="It\'s Apple"'}></div>`).join("")}
              ${layers.map((s, i) => `<a class="tab side-${s.side} sm-${s.sideSm || s.side}" data-i="${i}" href="#/c/${s.cat}" style="left:${s.at[0]}%;top:${s.at[1]}%;--c:${s.color}"><span class="full">${catName(s.cat)}</span><span class="short">${catShort(s.cat)}</span></a>`).join("")}
            </div>
          </div>
          <div class="hero-meter" aria-hidden="true">${layers.map((s) => `<i style="--c:${s.color}"></i>`).join("")}</div>
          <div class="scroll-hint" aria-hidden="true"><span></span>${t("scroll")}</div>
        </div>
      </div>
    </section>`;

    const track = root.querySelector(".hero-track");
    const model = root.querySelector(".model");
    const sheetEls = [...root.querySelectorAll(".sheet")];
    const shadowEls = [...root.querySelectorAll(".sheet-sh")];
    const tabEls = [...root.querySelectorAll(".tab")];
    const panels = [...root.querySelectorAll(".hc")];
    const meter = [...root.querySelectorAll(".hero-meter i")];
    const hint = root.querySelector(".scroll-hint");

    let target = 0, p = reduce ? .6 : 0, raf = 0, alive = true, intro = reduce ? 1 : 0, t0 = 0, held = false;
    let ox = 0, oy = 0, tox = 0, toy = 0;           // pointer orbit (a few degrees)

    function measure() {
      if (reduce) return;
      const r = track.getBoundingClientRect();
      const span = track.offsetHeight - innerHeight;
      target = clamp(-r.top / Math.max(1, span));
    }
    function onMove(e) {
      tox = (e.clientX / innerWidth - .5) * 6;
      toy = (e.clientY / innerHeight - .5) * -4;
    }

    function render() {
      const small = innerWidth < 860;
      // phases: logo (rest) → tilt & turn → lift apart with labels → press back into the logo
      const tiltT = easeIO(seg(p, .18, .4)) * (1 - easeIO(seg(p, .8, .94)));
      const lift = easeIO(seg(p, .42, .6)) * (1 - easeIO(seg(p, .76, .9)));
      const tilt = (small ? 34 : 44) * tiltT, spin = (small ? -12 : -18) * tiltT;
      // gap is exactly 0 at rest so the stacked layers are pixel-identical to the logo
      const gap = 4 * tiltT + (small ? 18 : 40) * lift;
      // layers also fan outward from the centre (a lot on phones) so every label gets its own space
      const fan = model.offsetWidth * (small ? .62 : .38) * lift;
      const sc = 1 - .12 * tiltT;
      model.style.transform = `rotateX(${tilt + oy}deg) rotateZ(${spin + ox}deg) scale3d(${sc},${sc},${sc})`;

      sheetEls.forEach((el, i) => {
        const a = i * .09, d = reduce ? 1 : seg(intro, a, a + .32);   // intro: layers fall into the logo once on load
        const fall = (1 - ease(d)) * 700;
        const z = i * gap + fall;
        const fx = (layers[i].c[0] - 50) / 50 * fan, fy = (layers[i].c[1] - 52) / 50 * fan;
        el.style.transform = `translate3d(${fx}px, ${fy}px, ${z}px) rotate(${(1 - ease(d)) * (i % 2 ? 8 : -8)}deg)`;
        el.style.visibility = d > 0 ? "visible" : "hidden";
        shadowEls[i].style.opacity = i ? Math.max(lift, (1 - ease(d)) * .8) : 0;   // soft shadow only while lifted
        meter[i].classList.toggle("on", d >= 1);
        const tab = tabEls[i];
        const tv = reduce ? 1 : seg(p, .5, .58) * (1 - seg(p, .74, .79));
        tab.style.opacity = tv;
        tab.style.pointerEvents = tv > .6 ? "auto" : "none";
        // billboard: inverse of the model rotation; scale3d on the model keeps this exact
        tab.style.transform = `translate3d(calc(var(--tx) + ${fx}px), calc(-50% + ${fy}px), ${Math.max(z + 2, (layers.length - 1) * gap + 14 * lift)}px) rotateZ(${-spin - ox}deg) rotateX(${-tilt - oy}deg) scale(${.85 + .15 * tv})`;
      });

      panels.forEach((el) => {
        const f = +el.dataset.from, to = +el.dataset.to;
        const vin = f === 0 ? 1 : seg(p, f, f + .04), vout = 1 - seg(p, to - .04, to);
        const v = reduce ? (f === 0 ? 1 : 0) : Math.min(vin, vout);
        el.style.opacity = v;
        el.style.transform = `translateY(${(1 - v) * 18}px)`;
        el.style.pointerEvents = v > .5 ? "auto" : "none";
        el.setAttribute("aria-hidden", v > .5 ? "false" : "true");
      });
      hint.style.opacity = 1 - seg(p, .02, .08);
    }

    function frame(now) {
      if (!alive) return;
      // while the intro splash covers the page, hold still; the logo is then already assembled when it lifts
      if (document.documentElement.classList.contains("intro-on")) { held = true; raf = requestAnimationFrame(frame); return; }
      if (!t0) t0 = held ? now - 1700 : now; intro = Math.min(1, (now - t0) / 1700);
      p += (target - p) * .12;          // lerped progress (from the library piece)
      ox += (tox - ox) * .06; oy += (toy - oy) * .06;
      render();
      raf = requestAnimationFrame(frame);
    }

    if (reduce) { render(); }
    else {
      addEventListener("scroll", measure, { passive: true });
      addEventListener("resize", measure);
      if (matchMedia("(pointer:fine)").matches) addEventListener("pointermove", onMove, { passive: true });
      measure(); p = target; raf = requestAnimationFrame(frame);
    }
    return function destroy() {
      alive = false; cancelAnimationFrame(raf);
      removeEventListener("scroll", measure); removeEventListener("resize", measure); removeEventListener("pointermove", onMove);
    };
  };
})();
