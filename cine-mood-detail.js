const cineMoodProject = window.PORTFOLIO_PROJECTS.find(
  (project) => project.id === "cine-mood",
);

if (!cineMoodProject) {
  throw new Error("CINÉ MOOD project data is missing from projects.js.");
}

document.title = `${cineMoodProject.englishTitle} — SUGYEONG.`;
document.querySelector("#cine-mood-title").textContent =
  cineMoodProject.englishTitle;
document.querySelector("#cine-mood-subject").textContent =
  cineMoodProject.subject;
document.querySelector("#cine-mood-category").textContent =
  cineMoodProject.category;
document.querySelector("#cine-mood-type").textContent = cineMoodProject.type;
document.querySelector("#cine-mood-scope").textContent = cineMoodProject.scope;
document.querySelector("#cine-mood-tools").textContent =
  cineMoodProject.tools.join(" · ");

const cover = document.querySelector("#cine-mood-cover");
cover.src = cineMoodProject.image;
cover.alt = `${cineMoodProject.title} 대표 디자인 이미지`;

document.querySelector("#cine-mood-concept").textContent =
  cineMoodProject.concept;
document.querySelector("#cine-mood-direction-copy").textContent =
  cineMoodProject.designDirection;

const palette = document.querySelector("#cine-mood-palette");
cineMoodProject.palette.forEach((color) => {
  const item = document.createElement("div");
  item.className = "cine-mood-color";

  const swatch = document.createElement("span");
  swatch.className = "cine-mood-color-swatch";
  swatch.style.backgroundColor = color.hex;
  swatch.setAttribute("aria-label", `${color.name} ${color.hex}`);

  const name = document.createElement("span");
  name.className = "cine-mood-color-name";
  name.textContent = color.name;

  const value = document.createElement("span");
  value.className = "cine-mood-color-value";
  value.textContent = color.hex;

  item.append(swatch, name, value);
  palette.append(item);
});

const typography = document.querySelector("#cine-mood-typography");
cineMoodProject.typography.forEach((style) => {
  const item = document.createElement("div");
  item.className = "cine-mood-type-item";

  const name = document.createElement("h4");
  name.textContent = style.name;

  const description = document.createElement("p");
  description.textContent = style.style;

  item.append(name, description);
  typography.append(item);
});

const flow = document.querySelector("#cine-mood-flow");
cineMoodProject.bookingFlow.forEach((step, index) => {
  const item = document.createElement("li");
  item.className = "cine-mood-flow-step";

  const number = document.createElement("span");
  number.className = "cine-mood-number";
  number.textContent = String(index + 1).padStart(2, "0");

  const label = document.createElement("span");
  label.className = "cine-mood-flow-label";
  label.textContent = step;

  item.append(number, label);
  flow.append(item);
});

const results = document.querySelector("#cine-mood-results");
const imageDialog = document.querySelector("#cine-mood-image-dialog");
const dialogImage = document.querySelector("#cine-mood-dialog-image");
cineMoodProject.designScreens.forEach((screen, index) => {
  const resultItem = document.createElement("li");
  resultItem.className = `cine-mood-result${index === 0 ? " cine-mood-result-featured" : ""}`;

  const imageButton = document.createElement("button");
  imageButton.className = "cine-mood-result-image-button";
  imageButton.type = "button";
  imageButton.setAttribute("aria-label", `${screen.title} 화면 크게 보기`);

  const image = document.createElement("img");
  image.className = "cine-mood-result-image";
  image.src = screen.image;
  image.alt = `${screen.title} 디자인 결과물`;
  image.loading = "lazy";
  image.decoding = "async";
  imageButton.append(image);

  const resultNumber = document.createElement("span");
  resultNumber.className = "cine-mood-number";
  resultNumber.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = screen.title;

  const purpose = document.createElement("p");
  purpose.className = "cine-mood-result-purpose";
  purpose.textContent = screen.purpose;

  imageButton.addEventListener("click", () => {
    dialogImage.src = image.src;
    dialogImage.alt = image.alt;
    imageDialog.showModal();
  });

  resultItem.append(imageButton, resultNumber, title, purpose);
  results.append(resultItem);
});

imageDialog.addEventListener("click", (event) => {
  if (event.target === imageDialog) {
    imageDialog.close();
  }
});
