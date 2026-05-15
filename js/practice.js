export function initPractice() {
  initModalChallenge();
}

function initModalChallenge() {
  const modal = document.querySelector("[data-modal]");
  const openButton = document.querySelector("[data-open-modal]");
  const closeButtons = document.querySelectorAll("[data-close-modal]");

  if (!modal || !openButton) return;

  function openModal() {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  openButton.addEventListener("click", openModal);

  closeButtons.forEach((button) => {
    button.addEventListener("click", closeModal);
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });
}
