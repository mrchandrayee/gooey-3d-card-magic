(() => {
  const cards = document.querySelectorAll("[data-tilt]");
  cards.forEach(card => {
    card.addEventListener("pointermove", event => {
      if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - .5) * 9;
      const rotateX = (.5 - y) * 8;
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-7px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });

  document.querySelectorAll(".card-action").forEach(button => {
    button.addEventListener("click", () => {
      const card = button.closest(".card, .comment-card");
      const heading = card.querySelector("h2, h3")?.textContent || "Gooey Card";
      button.textContent = button.dataset.open === "true" ? (heading === "Gooey Card" ? "Explore" : "View More") : "Selected";
      button.dataset.open = button.dataset.open === "true" ? "false" : "true";
      card.classList.toggle("is-selected");
    });
  });
})();
