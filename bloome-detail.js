const bloomeProject = window.PORTFOLIO_PROJECTS.find(
  (project) => project.id === "bloome",
);

if (!bloomeProject) {
  throw new Error("BLOOMÉ project data is missing from projects.js.");
}

document.title = `${bloomeProject.englishTitle} — SUGYEONG.`;
document.querySelector("#bloome-title").textContent = bloomeProject.englishTitle;
document.querySelector("#bloome-korean-name").textContent =
  bloomeProject.koreanName;
document.querySelector("#bloome-subject").textContent = bloomeProject.subject;
document.querySelector("#bloome-category").textContent = bloomeProject.category;
document.querySelector("#bloome-type").textContent = bloomeProject.type;
document.querySelector("#bloome-scope").textContent = bloomeProject.scope;
document.querySelector("#bloome-tools").textContent =
  bloomeProject.tools.join(" · ");

const cover = document.querySelector("#bloome-cover");
cover.src = bloomeProject.image;
cover.alt = `${bloomeProject.title} 대표 디자인 이미지`;

document.querySelector("#bloome-concept").textContent = bloomeProject.concept;
document.querySelector("#bloome-design-direction").textContent =
  bloomeProject.designDirection;

const palette = document.querySelector("#bloome-palette");
bloomeProject.palette.forEach((color) => {
  const item = document.createElement("div");
  item.className = "bloome-color";

  const swatch = document.createElement("span");
  swatch.className = "bloome-color-swatch";
  swatch.style.backgroundColor = color.hex;
  swatch.setAttribute("aria-label", `${color.name} ${color.hex}`);

  const name = document.createElement("span");
  name.className = "bloome-color-name";
  name.textContent = color.name;

  const value = document.createElement("span");
  value.className = "bloome-color-value";
  value.textContent = color.hex;

  item.append(swatch, name, value);
  palette.append(item);
});

const typography = document.querySelector("#bloome-typography");
bloomeProject.typography.forEach((style) => {
  const item = document.createElement("div");
  item.className = "bloome-type-item";

  const name = document.createElement("h4");
  name.textContent = style.name;

  const description = document.createElement("p");
  description.textContent = style.style;

  item.append(name, description);
  typography.append(item);
});

const flow = document.querySelector("#bloome-flow");
bloomeProject.purchaseFlow.forEach((step, index) => {
  const item = document.createElement("li");
  item.className = "bloome-flow-step";

  const number = document.createElement("span");
  number.className = "bloome-flow-number";
  number.textContent = String(index + 1).padStart(2, "0");

  const label = document.createElement("span");
  label.className = "bloome-flow-label";
  label.textContent = step;

  item.append(number, label);
  flow.append(item);
});

const results = document.querySelector("#bloome-results");
const resultImages = [
  "assets/home.png",
  "assets/shop.png",
  "assets/detail.png",
  "assets/cart.png",
  "assets/checkout.png",
  "assets/complete.png",
];
const resultPurposes = [
  "서비스의 분위기와 주요 메뉴를 소개합니다.",
  "꽃다발을 살펴보고 원하는 상품을 찾을 수 있습니다.",
  "선택한 꽃다발의 구성과 정보를 확인합니다.",
  "선택한 상품을 확인하고 주문을 준비합니다.",
  "배송 및 결제 정보를 입력해 주문을 진행합니다.",
  "주문 완료 내용을 확인합니다.",
];
const imageDialog = document.querySelector("#bloome-image-dialog");
const dialogImage = document.querySelector("#bloome-dialog-image");

bloomeProject.purchaseFlow.forEach((screen, index) => {
  const item = document.createElement("li");
  item.className = `bloome-result${index === 0 ? " bloome-result-featured" : ""}`;

  const number = document.createElement("span");
  number.className = "bloome-result-number";
  number.textContent = String(index + 1).padStart(2, "0");

  const imageButton = document.createElement("button");
  imageButton.className = "bloome-result-image-button";
  imageButton.type = "button";
  imageButton.setAttribute("aria-label", `${screen} 화면 크게 보기`);

  const image = document.createElement("img");
  image.src = resultImages[index];
  image.alt = `${screen} 화면 디자인`;
  image.loading = "lazy";
  image.decoding = "async";
  imageButton.append(image);

  const title = document.createElement("h3");
  title.textContent = screen;

  const purpose = document.createElement("p");
  purpose.className = "bloome-result-purpose";
  purpose.textContent = resultPurposes[index];

  imageButton.addEventListener("click", () => {
    dialogImage.src = image.src;
    dialogImage.alt = image.alt;
    imageDialog.showModal();
  });

  item.append(imageButton, number, title, purpose);
  results.append(item);
});

imageDialog.addEventListener("click", (event) => {
  if (event.target === imageDialog) {
    imageDialog.close();
  }
});
