// Reinicia una animación CSS controlada por data-state: oculta, fuerza un
// reflow para que el navegador registre el estado inicial y la reproduce.
export function replay(element: HTMLElement) {
  element.dataset.state = "hidden";
  void element.offsetWidth;
  element.dataset.state = "play";
}

// Reproduce la primera vez que el elemento entra en pantalla.
export function playOnce(element: HTMLElement) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      replay(element);
      observer.disconnect();
    },
    { threshold: 0.5 },
  );
  observer.observe(element);
  return () => observer.disconnect();
}
