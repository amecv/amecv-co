//Custom cursor
document.addEventListener("DOMContentLoaded", () => {
  startCustomCursor("button, a[href]");

  const clamp = (value, min = 0, max = 1) => {
    if (min > max) {
      [min, max] = [max, min];
    }

    return Math.max(min, Math.min(max, value));
  };

  const normalize = (
    value,
    currentScaleMin,
    currentScaleMax,
    newScaleMin = 0,
    newScaleMax = 1,
  ) => {
    const standardNormalization =
      (value - currentScaleMin) / (currentScaleMax - currentScaleMin);

    return (newScaleMax - newScaleMin) * standardNormalization + newScaleMin;
  };

  const clampedNormalize = (
    value,
    currentScaleMin,
    currentScaleMax,
    newScaleMin = 0,
    newScaleMax = 1,
  ) => {
    return clamp(
      normalize(
        value,
        currentScaleMin,
        currentScaleMax,
        newScaleMin,
        newScaleMax,
      ),
      newScaleMin,
      newScaleMax,
    );
  };

  //TODO: Animate hero graphic
  const heroGraphic = document.getElementById("hero-graphic");
  const heroContainer = document.querySelector(".hero.container");
  const heroContainerRect = heroContainer.getBoundingClientRect();
  heroContainer.onmousemove = (e) => {
    xDeg = clampedNormalize(
      e.clientY,
      heroContainerRect.top,
      heroContainerRect.bottom,
      4,
      -12,
    );
    yDeg = clampedNormalize(
      e.clientX,
      heroContainerRect.left,
      heroContainerRect.right,
      -24,
      8,
    );
    window.requestAnimationFrame(() => {
      heroGraphic.style.transform = `rotateX(${xDeg}deg) rotateY(${yDeg}deg)`;
    });
  };

  let heroBGScaleX =
    window.innerWidth / document.getElementById("hero-bg").offsetWidth;
  let heroBGScaleY =
    window.innerHeight / document.getElementById("hero-bg").offsetHeight + 0.5;

  document.querySelectorAll(".mobile-menu a").forEach((mobileLink) => {
    mobileLink.onclick = (e) => document.getElementById("menu-toggle").click();
  });

  // Animations with GSAP

  gsap.to("nav", {
    scale: 0.95,
    ease: Power2.easeOut,
    scrollTrigger: {
      trigger: ".hero",
      start: "top 50px",
      end: "top top",
      scrub: 0.3,
    },
  });

  gsap.to("#hero-bg", {
    scaleX: heroBGScaleX,
    scaleY: heroBGScaleY,
    ease: SlowMo.ease.config(0.5, 0.4, false),
    scrollTrigger: {
      trigger: ".hero",
      start: "top 64px",
      end: "bottom 70%",
      scrub: 0.3,
    },
  });

  const sectionTitles = gsap.utils.toArray(".section__title");
  sectionTitles.forEach((st) => {
    const section = st.parentElement;
    gsap.to(st, {
      scale: 2.5,
      x: "-10%",
      opacity: 0.1,
      ease: Power2.easeInOut,
      scrollTrigger: {
        trigger: section,
        start: "top center-=32px",
        end: "top top",
        scrub: 0.3,
      },
    });
  });
});
