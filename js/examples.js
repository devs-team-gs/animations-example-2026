function restartAnimationContainer(container) {
  if (!container) return;

  container.classList.remove("is-running");

  // Forzar reflow para que el navegador reinicie la animación.
  void container.offsetWidth;

  container.classList.add("is-running");
}

export function initExamples() {
  const timingList = document.querySelector(".timing-list");
  const timingButton = document.querySelector("[data-run-timing]");

  timingButton?.addEventListener("click", () => {
    restartAnimationContainer(timingList);
  });

  const restartButton = document.querySelector("[data-restart-animations]");
  const playground = document.querySelector(".animations-playground");

  restartButton?.addEventListener("click", () => {
    playground?.classList.remove("animations-playground");

    // Forzar reflow.
    void playground?.offsetWidth;

    playground?.classList.add("animations-playground");
  });

  const staggerDemo = document.querySelector("[data-stagger-demo]");
  const staggerButton = document.querySelector("[data-run-stagger]");

  staggerButton?.addEventListener("click", () => {
    restartAnimationContainer(staggerDemo);
  });

  initTiltCard();
  initScrollReveal();
  initTransitionPlayground();

  // Estado inicial para que timing y stagger se vean apenas carga.
  restartAnimationContainer(timingList);
  restartAnimationContainer(staggerDemo);
}

function initTiltCard() {
  const card = document.querySelector("[data-tilt-card]");
  if (!card) return;

  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 18;
    const rotateX = ((y / rect.height) - 0.5) * -18;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal-on-scroll");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-visible", entry.isIntersecting);
      });
    },
    { threshold: 0.25 }
  );

  elements.forEach((element) => observer.observe(element));
}

function initTransitionPlayground() {
  const object = document.querySelector("[data-playground-object]");
  const toggleButton = document.querySelector("[data-toggle-playground]");
  const controls = document.querySelectorAll("[data-control]");

  if (!object || !toggleButton) return;

  const state = {
    duration: 400,
    delay: 0,
    easing: "ease",
    transform: "translateX(180px)"
  };

  function applySettings() {
    object.style.transitionDuration = `${state.duration}ms`;
    object.style.transitionDelay = `${state.delay}ms`;
    object.style.transitionTimingFunction = state.easing;

    if (object.classList.contains("is-active")) {
      object.style.transform = state.transform;
    } else {
      object.style.transform = "none";
    }

    document.querySelector("[data-output='duration']").textContent = `${state.duration}ms`;
    document.querySelector("[data-output='delay']").textContent = `${state.delay}ms`;
  }

  controls.forEach((control) => {
    control.addEventListener("input", () => {
      state[control.dataset.control] = control.value;
      applySettings();
    });
  });

  toggleButton.addEventListener("click", () => {
    object.classList.toggle("is-active");
    applySettings();
  });

  applySettings();
}
