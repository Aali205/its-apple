/* ==========================================================================
   intro.js — opening splash: the name and the logo
   Plays on every page load / refresh, before the site shows.
   1. The 7 paper layers of the real logo slide in from their own side of the
      apple and stack into the logo; the blue base pops first, the leaf drops
      in last.
   2. "it's Apple" rises letter by letter, then the 4-colour paper strip and
      the tagline.
   3. The paper lifts off the top of the screen with orange, pink and blue
      sheets trailing behind it, uncovering the site.
   Tap, click or any key skips it. Waits up to 2.5 s for the logo images; on a
   slower connection it skips itself, so nobody stares at a blank page.
   Library standards (Ali's design library): transform/opacity only, entrance
   longer than exit, total letter stagger under 500 ms, reduced-motion = no
   movement, just a short hold and fade.
   ========================================================================== */
(function () {
  const root = document.documentElement;
  const el = document.getElementById("intro");
  if (!el || !root.classList.contains("intro-on")) { el && el.remove(); return; }

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const raw = (() => { try { return localStorage.getItem("itsapple.lang") || ""; } catch (e) { return ""; } })();
  const en = raw.includes("en");

  const paper = el.querySelector(".intro-paper");
  const mark = el.querySelector(".intro-mark");
  const logo = el.querySelector(".intro-logo");
  const imgs = [...el.querySelectorAll(".intro-logo img")];
  const shadow = el.querySelector(".intro-shadow");
  const word = el.querySelector(".intro-word");
  const bar = el.querySelector(".intro-bar");
  const tag = el.querySelector(".intro-tag");
  const skip = el.querySelector(".intro-skip");
  const sheets = [...el.querySelectorAll(".intro-sheet:not(.intro-paper)")].reverse();   // orange, pink, blue (top → bottom)

  tag.textContent = en ? "Genuine electronics · Shaalan, Damascus" : "إلكترونيات أصلية · الشعلان، دمشق";
  skip.textContent = en ? "Skip" : "تخطي";
  // split the wordmark into letters (Latin, so splitting is safe)
  const text = word.textContent;
  word.setAttribute("aria-label", text);
  word.innerHTML = [...text].map((ch) => `<span aria-hidden="true">${ch === " " ? "&nbsp;" : ch}</span>`).join("");
  const chars = [...word.children];

  // where each layer sits in the logo (% centre, from paper.js LOGO_LAYERS)
  const C = [[50, 52], [67, 82], [50, 54], [38, 72], [62, 46], [29, 84], [46, 52]];
  const EASE_LAND = "cubic-bezier(.22, 1.25, .36, 1)";   // lands with a small paper settle
  const EASE_OUT = "cubic-bezier(.2, .8, .2, 1)";
  const EASE_LIFT = "cubic-bezier(.76, 0, .24, 1)";      // ≈ power4.inOut

  let done = false, leaving = false, timer = 0;
  const anims = [];
  const play = (node, frames, opts) => { const a = node.animate(frames, { fill: "both", ...opts }); anims.push(a); return a; };

  function start() {
    if (done) return;
    if (reduce) {
      [...imgs, shadow, ...chars, tag, skip].forEach((n) => (n.style.opacity = 1));
      bar.style.transform = "none";
      timer = setTimeout(leave, 1300);
      return;
    }

    // 1 · logo assembles
    imgs.forEach((img, i) => {
      let from;
      if (i === 0) from = "scale(.55) rotate(-10deg)";                         // the blue base pops in first
      else if (i === 6) from = "translateY(-115%) rotate(-28deg)";            // the leaf drops in last
      else {
        let dx = (C[i][0] - 50), dy = (C[i][1] - 52);
        const m = Math.hypot(dx, dy) || 1; dx /= m; dy /= m;
        from = `translate(${dx * 62}%, ${dy * 62}%) rotate(${i % 2 ? 14 : -14}deg) scale(1.06)`;
      }
      const delay = i === 0 ? 0 : i === 6 ? 720 : 170 + (i - 1) * 95;
      play(img, [
        { transform: from, opacity: 0 },
        { opacity: 1, offset: .3 },
        { transform: "none", opacity: 1 }
      ], { duration: i === 6 ? 620 : 700, delay, easing: i === 0 ? EASE_LAND : EASE_LAND });
    });
    play(shadow, [{ opacity: 0, transform: "scaleX(.6)" }, { opacity: 1, transform: "none" }], { duration: 700, delay: 350, easing: EASE_OUT });
    // a little "press" as the last sheet lands, like pressing paper flat
    play(logo, [{ transform: "none" }, { transform: "scale(.965)", offset: .4 }, { transform: "none" }], { duration: 420, delay: 1230, easing: "ease-in-out", fill: "none" });

    // 2 · the name
    chars.forEach((c, i) => play(c, [
      { transform: "translateY(.5em) rotate(-8deg)", opacity: 0 },
      { transform: "none", opacity: 1 }
    ], { duration: 520, delay: 1080 + i * 42, easing: EASE_LAND }));
    play(bar, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 520, delay: 1480, easing: EASE_OUT });
    play(tag, [{ transform: "translateY(8px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 480, delay: 1620, easing: EASE_OUT });
    play(skip, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 700 });

    timer = setTimeout(leave, 2750);
  }

  // 3 · the paper lifts off, uncovering the site
  function leave() {
    if (leaving) return;
    leaving = true; clearTimeout(timer);
    el.classList.add("leaving");
    root.classList.remove("intro-on");                 // unlocks scrolling and wakes the hero behind
    el.style.pointerEvents = "none";
    if (reduce) {
      el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: "both" }).onfinish = finish;
      return;
    }
    anims.forEach((a) => a.finish());                  // a skip jumps everything to its end state first
    const D = 820;
    play(mark, [{ transform: "none", opacity: 1 }, { transform: "translateY(-14vh)", opacity: 0 }], { duration: D * .7, easing: "cubic-bezier(.5, 0, .75, 0)" });
    play(skip, [{ opacity: 1 }, { opacity: 0 }], { duration: 150 });
    play(paper, [{ transform: "none" }, { transform: "translateY(-100%)" }], { duration: D, easing: EASE_LIFT });
    sheets.forEach((s, i) => play(s, [{ transform: "none" }, { transform: "translateY(-100%)" }], { duration: D, delay: 70 * (i + 1), easing: EASE_LIFT }));
    setTimeout(finish, D + 70 * sheets.length + 40);
  }
  function finish() {
    done = true;
    el.remove();
  }

  el.addEventListener("pointerdown", leave);
  addEventListener("keydown", function k() { removeEventListener("keydown", k); leave(); });

  // wait for the logo layers (and the display font) before starting
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const ready = Promise.all([
    ...imgs.map((i) => (i.decode ? i.decode() : Promise.resolve()).catch(() => {})),
    document.fonts ? document.fonts.load('800 1em "Baloo Bhaijaan 2"').catch(() => {}) : null
  ]).then(() => "ok");
  Promise.race([ready, sleep(2500).then(() => "slow")]).then((r) => {
    if (leaving) return;
    if (r === "slow") { leaving = true; root.classList.remove("intro-on"); finish(); return; }   // slow connection: just show the site
    requestAnimationFrame(start);
  });
})();
