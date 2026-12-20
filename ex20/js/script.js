const previewImage = document.getElementById("preview-image");
const controlButtons = document.querySelectorAll(".effect-controls button");

controlButtons.forEach((button) => {
  button.addEventListener("click", () => {
    controlButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    previewImage.dataset.effect = button.dataset.effect;
  });
});
