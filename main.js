/* =========================================================
   DANIALLO PERFUME — interactions
   =========================================================
   ✏️  عدّل بياناتك من هنا وبس:
   ========================================================= */
const BRAND = {
  // رقم الواتس بالكود الدولي، بدون + وبدون مسافات (مثال: 201012345678)
  whatsappNumber: "201551904433",
  // الرقم زي ما يظهر في الموقع
  whatsappDisplay: "+20 155 190 4433",
  // صفحة الفيسبوك
  facebook: "https://www.facebook.com/profile.php?id=61592992385073",
  // رابط قناة الواتساب
  whatsappChannel: "https://whatsapp.com/channel/0029VbDagBiKAwEsei9uqM3Q",
  // عنوان إنستاباي (يوزر أو رقم موبايل)
  instapayHandle: "boladanial2008@instapay",
  // رابط فتح إنستاباي (لو معاك لينك دفع مباشر حطه هنا)
  instapayLink: "https://ipn.eg/S/boladanial2008/instapay/82ZjUd"
};

const generalMessage = "أهلاً دانيالو، عايز أستفسر عن العطور وأعرف الأسعار.";
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Links ---------- */
function waLink(message) {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function applyBrandLinks() {
  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = waLink(generalMessage);
    a.target = "_blank";
    a.rel = "noopener";
  });

  document.querySelectorAll("[data-wa-product]").forEach((a) => {
    const product = a.dataset.waProduct;
    a.href = waLink(`أهلاً دانيالو، عايز أطلب عطر ${product} وأعرف تفاصيله.`);
    a.target = "_blank";
    a.rel = "noopener";
  });

  document.querySelectorAll("[data-wa-number]").forEach((el) => {
    el.textContent = BRAND.whatsappDisplay;
  });

  document.querySelectorAll("[data-fb]").forEach((a) => {
    a.href = BRAND.facebook;
    a.target = "_blank";
    a.rel = "noopener";
  });

  document.querySelectorAll("[data-channel]").forEach((a) => {
    a.href = BRAND.whatsappChannel;
    a.target = "_blank";
    a.rel = "noopener";
  });

  const ipayHandle = document.getElementById("instapayHandle");
  if (ipayHandle) ipayHandle.textContent = BRAND.instapayHandle;

  const openIpay = document.getElementById("openIpay");
  if (openIpay) openIpay.href = BRAND.instapayLink;
}

/* ---------- Loader + intro ---------- */
function hideLoader() {
  const loader = document.getElementById("loader");
  document.body.classList.remove("is-loading");
  if (loader) {
    loader.classList.add("is-done");
    window.setTimeout(() => loader.remove(), 900);
  }
  window.setTimeout(initReveal, 260);
  initParticles();
}

function bootLoader() {
  const minDelay = new Promise((resolve) => window.setTimeout(resolve, 900));
  const pageLoad = new Promise((resolve) => {
    if (document.readyState === "complete") resolve();
    else window.addEventListener("load", resolve, { once: true });
  });
  const safety = new Promise((resolve) => window.setTimeout(resolve, 4000));

  Promise.race([Promise.all([minDelay, pageLoad]), safety]).then(hideLoader);
}

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  const items = document.querySelectorAll("[data-reveal]");

  if (reducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -7% 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/* ---------- Header, parallax, scroll spy ---------- */
let scrollTicking = false;

function updateOnScroll() {
  scrollTicking = false;

  const header = document.getElementById("header");
  const y = window.scrollY;
  if (header) header.classList.toggle("is-scrolled", y > 24);

  if (!reducedMotion) {
    const hero = document.getElementById("home");
    const heroBg = document.querySelector(".hero__bg");
    if (hero && heroBg && y < hero.offsetHeight) {
      heroBg.style.transform = `translate3d(0, ${y * 0.22}px, 0) scale(1.07)`;
    }
  }

  const sections = document.querySelectorAll("main section[id]");
  const links = document.querySelectorAll(".nav__link");
  if (!sections.length || !links.length) return;

  const line = window.innerHeight * 0.38;
  let activeId = sections[0].id;
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= line) activeId = section.id;
  });

  links.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`);
  });
}

function onScroll() {
  if (scrollTicking) return;
  scrollTicking = true;
  window.requestAnimationFrame(updateOnScroll);
}

/* ---------- Mobile menu ---------- */
function initMenu() {
  const burger = document.getElementById("burger");
  const menu = document.getElementById("mobileMenu");
  if (!burger || !menu) return;

  const close = () => {
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "فتح القائمة");
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const open = () => {
    burger.classList.add("is-open");
    burger.setAttribute("aria-expanded", "true");
    burger.setAttribute("aria-label", "إغلاق القائمة");
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  burger.addEventListener("click", () => {
    if (menu.classList.contains("is-open")) close();
    else open();
  });

  menu.querySelectorAll("a[href^='#']").forEach((a) => a.addEventListener("click", close));
  menu.addEventListener("click", (event) => {
    if (event.target === menu) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) close();
  });
}

/* ---------- Hero particles ---------- */
function initParticles() {
  const canvas = document.getElementById("particles");
  if (!canvas || reducedMotion) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let frameId = 0;

  const spawn = () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.7 + 0.4,
    vy: -(Math.random() * 0.26 + 0.07),
    vx: (Math.random() - 0.5) * 0.12,
    alpha: Math.random() * 0.55 + 0.15,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.018 + 0.004
  });

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = width < 700 ? 26 : 52;
    particles = Array.from({ length: count }, spawn);
  }

  function frame() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
      p.y += p.vy;
      p.x += p.vx;
      p.phase += p.speed;

      if (p.y < -12) {
        p.y = height + 12;
        p.x = Math.random() * width;
      }
      if (p.x < -12) p.x = width + 12;
      if (p.x > width + 12) p.x = -12;

      const twinkle = 0.55 + 0.45 * Math.sin(p.phase);

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(232, 205, 138, ${p.alpha * twinkle * 0.12})`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(246, 227, 168, ${p.alpha * twinkle})`;
      ctx.fill();
    });

    frameId = window.requestAnimationFrame(frame);
  }

  resize();
  frameId = window.requestAnimationFrame(frame);

  window.addEventListener("resize", resize);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      window.cancelAnimationFrame(frameId);
    } else {
      frameId = window.requestAnimationFrame(frame);
    }
  });
}

/* ---------- Product tilt ---------- */
function initTilt() {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!canHover || reducedMotion) return;

  document.querySelectorAll(".product").forEach((card) => {
    const inner = card.querySelector("[data-tilt]");
    if (!inner) return;

    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      inner.style.transform = `perspective(1100px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-6px)`;
    });

    card.addEventListener("mouseleave", () => {
      inner.style.transform = "";
    });
  });
}

/* ---------- Copy InstaPay ---------- */
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    try {
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const ok = document.execCommand("copy");
      field.remove();
      return ok;
    } catch (fallbackError) {
      return false;
    }
  }
}

function initCopy() {
  const button = document.getElementById("copyIpay");
  const status = document.getElementById("copyStatus");
  if (!button) return;

  button.addEventListener("click", async () => {
    const ok = await copyToClipboard(BRAND.instapayHandle);
    if (ok) {
      button.textContent = "تم النسخ ✓";
      if (status) status.textContent = "تم نسخ عنوان إنستاباي";
    } else {
      button.textContent = "تعذّر النسخ";
      if (status) status.textContent = "تعذّر نسخ العنوان، جرّب تنسخه يدويًا";
    }
    window.setTimeout(() => {
      button.textContent = "انسخ العنوان";
    }, 2200);
  });
}

/* ---------- Circular stamp text ---------- */
function initStamp() {
  document.querySelectorAll("[data-ring]").forEach((ring) => {
    if (ring.childElementCount) return;
    const chars = Array.from(ring.dataset.ring || "");
    const step = 360 / chars.length;
    const fragment = document.createDocumentFragment();

    chars.forEach((char, index) => {
      const span = document.createElement("span");
      span.textContent = char;
      span.style.setProperty("--a", `${(index * step).toFixed(2)}deg`);
      fragment.appendChild(span);
    });

    ring.appendChild(fragment);
  });
}

/* ---------- Year ---------- */
function setYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
}

/* ---------- Start ---------- */
applyBrandLinks();
initMenu();
initTilt();
initCopy();
initStamp();
setYear();

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
updateOnScroll();

bootLoader();
