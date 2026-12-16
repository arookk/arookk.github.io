// Add your real details here before publishing.
const profile = {
  email: "marookrahman@gmail.com",
  github: "https://github.com/arookk",
  linkedin: "https://www.linkedin.com/in/muhammed-arook-rahman-060705335",
  resume: "Arook_CV.pdf",
};
const clock = document.querySelector("#clock");
function updateClock() {
  clock.textContent =
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Dubai",
    }).format(new Date()) + " GST";
}
updateClock();
setInterval(updateClock, 1000);
document.querySelector("#year").textContent = new Date().getFullYear();
const nav = [...document.querySelectorAll("nav a")];
function highlight() {
  let current = "home";
  for (const section of document.querySelectorAll("main section")) {
    if (section.getBoundingClientRect().top < 160) current = section.id;
  }
  if (
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 5
  )
    current = "contact";
  nav.forEach((a) => {
    const active = a.hash === "#" + current;
    a.classList.toggle("active", active);
    if (active) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", highlight, { passive: true });
highlight();
document.querySelectorAll("[data-filter]").forEach((button) =>
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach((b) => {
      b.classList.toggle("selected", b === button);
      b.setAttribute("aria-pressed", String(b === button));
    });
    document
      .querySelectorAll("[data-category]")
      .forEach(
        (card) =>
          (card.hidden =
            button.dataset.filter !== "all" &&
            card.dataset.category !== button.dataset.filter),
      );
  }),
);
const links = document.querySelector("#contactLinks");
links.replaceChildren();
for (const [label, url] of [
  ["Email me", profile.email ? "mailto:" + profile.email : ""],
  ["GitHub", profile.github],
  ["LinkedIn", profile.linkedin],
]) {
  if (!url) continue;
  const a = document.createElement("a");
  a.className = label === "Email me" ? "primary" : "secondary";
  a.href = url;
  a.textContent = label + " ↗";
  links.append(a);
}
if (links.children.length) document.querySelector("#contactNote").hidden = true;
if (profile.resume) {
  const a = document.querySelector("#resumeLink");
  a.href = profile.resume;
  a.textContent = "Download CV ↓";
  document.querySelector("#resumeNote").hidden = true;
}
if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observer.unobserve(e.target);
        }
      }),
    { threshold: 0.08 },
  );
  document
    .querySelectorAll(
      ".project,.skillgrid article,.sectionhead,.proof>div,.name-strip,.aboutgrid,.resume",
    )
    .forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
}

(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // scroll progress
  const bar = document.querySelector(".progress");
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  // hero letters
  const h1 = document.querySelector(".masthead h1");
  let i = 0;
  if (h1 && !calm) {
    [...h1.childNodes].forEach((n) => {
      if (n.nodeType !== 3) return;
      const f = document.createDocumentFragment();
      for (const c of n.textContent) {
        const s = document.createElement("span");
        s.className = "ch";
        s.style.setProperty("--i", i++);
        s.textContent = c;
        f.append(s);
      }
      n.replaceWith(f);
    });
  }
  // counters
  const fmt = (n) => n.toLocaleString("en-GB");
  const counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && !calm) {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          const el = e.target,
            to = +el.dataset.count,
            t0 = performance.now(),
            d = 1600;
          const step = (t) => {
            const p = Math.min(1, (t - t0) / d),
              v = Math.round(to * (1 - Math.pow(1 - p, 4)));
            el.textContent = fmt(v);
            if (p < 1) requestAnimationFrame(step);
          };
          el.textContent = "0";
          requestAnimationFrame(step);
        }),
      { threshold: 0.6 },
    );
    counters.forEach((c) => io.observe(c));
    const lit = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("lit");
            lit.unobserve(e.target);
          }
        }),
      { threshold: 0.15 },
    );
    document
      .querySelectorAll("section[data-ghost]")
      .forEach((s) => lit.observe(s));
  } else
    document
      .querySelectorAll("section[data-ghost]")
      .forEach((s) => s.classList.add("lit"));
  if (calm) return;
  const fine = matchMedia("(pointer:fine)").matches;
  // tilt cards
  if (fine)
    document.querySelectorAll(".project").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width - 0.5,
          y = (e.clientY - r.top) / r.height - 0.5;
        card.classList.add("tilting");
        card.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.classList.remove("tilting");
        card.style.transform = "";
      });
    });
  // magnetic buttons
  if (fine)
    document.querySelectorAll(".primary,.secondary").forEach((b) => {
      b.addEventListener("mousemove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      b.addEventListener("mouseleave", () => (b.style.transform = ""));
    });
  // custom cursor
  if (fine) {
    const dot = document.querySelector(".cursor-dot"),
      ring = document.querySelector(".cursor-ring");
    document.body.classList.add("has-cursor");
    let mx = -100,
      my = -100,
      rx = mx,
      ry = my;
    addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px,${my}px)`;
      const hot = e.target.closest("a,button,summary,.project,.skill-logos b");
      ring.classList.toggle("hot", !!hot);
    });
    addEventListener("mousedown", () => ring.classList.add("down"));
    addEventListener("mouseup", () => ring.classList.remove("down"));
    document.addEventListener("mouseleave", () => {
      dot.style.opacity = ring.style.opacity = 0;
    });
    document.addEventListener("mouseenter", () => {
      dot.style.opacity = ring.style.opacity = 1;
    });
    (function loop() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
      requestAnimationFrame(loop);
    })();
  }
})();
