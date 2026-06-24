/**
 * Project card expand / collapse
 */
(function () {
  const cards = document.querySelectorAll("[data-project]");

  cards.forEach((card) => {
    const btn = card.querySelector(".project-card__toggle");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const isOpen = card.classList.contains("is-expanded");

      card.classList.toggle("is-expanded", !isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
      btn.setAttribute(
        "aria-label",
        isOpen ? "Show project details" : "Hide project details"
      );
    });
  });
})();
