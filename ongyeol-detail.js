const imageDialog = document.querySelector("#ongyeol-image-dialog");
const dialogImage = document.querySelector("#ongyeol-dialog-image");

document.querySelectorAll("[data-ongyeol-image]").forEach((button) => {
  button.addEventListener("click", () => {
    dialogImage.src = button.dataset.ongyeolImage;
    dialogImage.alt = button.dataset.ongyeolImageAlt;
    imageDialog.showModal();
  });
});

imageDialog.addEventListener("click", (event) => {
  if (event.target === imageDialog) {
    imageDialog.close();
  }
});