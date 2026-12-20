
const cineProject = window.PORTFOLIO_PROJECTS.find(
  (project) => project.id === "cine-mood"
);

if (!cineProject) {
  throw new Error("CINÉ MOOD project data is missing.");
}

document.title = `${cineProject.englishTitle} — SUGYEONG.`;

const setCineText = (id, value) => {
  const element = document.getElementById(id);

  if (element) {
    element.textContent = value;
  }
};

setCineText("cine-title", cineProject.englishTitle);
setCineText("cine-subject", cineProject.subject);
setCineText("cine-category", cineProject.category);
setCineText("cine-type", cineProject.type);
setCineText("cine-scope", cineProject.scope);
setCineText("cine-tools", cineProject.tools.join(" · "));
setCineText("cine-concept", cineProject.concept);
setCineText("cine-direction", cineProject.designDirection);

// 대표 이미지

const cineCover = document.querySelector("#cine-cover");

cineCover.src = cineProject.image;
cineCover.alt = `${cineProject.title} 대표 디자인 이미지`;

// 컬러 시스템

const cinePalette = document.querySelector("#cine-palette");

cineProject.palette.forEach((color) => {
  const item = document.createElement("div");
  item.className = "cine-color";

  const swatch = document.createElement("span");
  swatch.className = "cine-swatch";
  swatch.style.backgroundColor = color.hex;
  swatch.setAttribute("aria-label", `${color.name} ${color.hex}`);

  const name = document.createElement("span");
  name.className = "cine-color-name";
  name.textContent = color.name;

  const value = document.createElement("span");
  value.className = "cine-color-value";
  value.textContent = color.hex;

  item.append(swatch, name, value);
  cinePalette.append(item);
});

// 타이포그래피

const cineTypography = document.querySelector("#cine-typography");

cineProject.typography.forEach((style) => {
  const item = document.createElement("div");
  item.className = "cine-type-item";

  const title = document.createElement("h4");
  title.textContent = style.name;

  const description = document.createElement("p");
  description.textContent = style.style;

  item.append(title, description);
  cineTypography.append(item);
});

// 영화 예매 흐름

const cineFlow = document.querySelector("#cine-flow");

cineProject.bookingFlow.forEach((step, index) => {
  const item = document.createElement("li");

  const number = document.createElement("span");
  number.className = "cine-flow-number";
  number.textContent = String(index + 1).padStart(2, "0");

  const label = document.createElement("span");
  label.className = "cine-flow-label";
  label.textContent = step;

  item.append(number, label);
  cineFlow.append(item);
});

// 디자인 결과물

const cineEnglishTitles = [
  "HOME",
  "MOVIE",
  "BOOKING",
  "SEAT",
  "PAYMENT",
  "COMPLETE",
  "EVENT"
];

const cineResults = document.querySelector("#cine-results");

const cineDialog = document.querySelector("#cine-image-dialog");

const cineDialogImage = document.querySelector("#cine-dialog-image");

cineProject.designScreens.forEach((screen, index) => {
  const item = document.createElement("li");
  item.className = "cine-result";

  const imageButton = document.createElement("button");
  imageButton.className = "cine-image-button";
  imageButton.type = "button";

  imageButton.setAttribute(
    "aria-label",
    `${screen.title} 화면 크게 보기`
  );

  const image = document.createElement("img");
  image.src = screen.image;
  image.alt = `${screen.title} 디자인 화면`;
  image.loading = "lazy";
  image.decoding = "async";

  const zoom = document.createElement("span");
  zoom.className = "cine-zoom";
  zoom.textContent = "↗";
  zoom.setAttribute("aria-hidden", "true");

  imageButton.append(image, zoom);

  const copy = document.createElement("div");
  copy.className = "cine-result-copy";

  const number = document.createElement("p");
  number.className = "cine-result-number";
  number.textContent =
    `SCREEN / ${String(index + 1).padStart(2, "0")}`;

  const title = document.createElement("h3");
  title.textContent = cineEnglishTitles[index] || screen.title;

  const korean = document.createElement("span");
  korean.textContent = screen.title;

  title.append(korean);

  const purpose = document.createElement("p");
  purpose.className = "cine-result-purpose";
  purpose.textContent = screen.purpose;

  copy.append(number, title, purpose);

  item.append(imageButton, copy);

  cineResults.append(item);

  // 이미지 확대

  imageButton.addEventListener("click", () => {
    cineDialogImage.src = image.src;
    cineDialogImage.alt = image.alt;

    cineDialog.showModal();
  });
});

// 확대 화면 바깥 클릭 시 닫기

cineDialog.addEventListener("click", (event) => {
  if (event.target === cineDialog) {
    cineDialog.close();
  }
});

cineDialog.addEventListener("close", () => {
  cineDialogImage.removeAttribute("src");
});

// 페이지 내부 부드러운 이동

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(
      link.getAttribute("href")
    );

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth"
      });
    }
  });
});
