const nightBiteProject = window.PORTFOLIO_PROJECTS.find((project) => project.id === "night-bite");
if (!nightBiteProject) throw new Error("NIGHT BITE project data is missing.");

document.title = `${nightBiteProject.title} — SUGYEONG.`;
document.querySelector("#nb-description").textContent = nightBiteProject.description;
document.querySelector("#nb-concept").textContent = nightBiteProject.concept;
document.querySelectorAll("#nb-website, #nb-website-bottom").forEach((link) => {
  link.href = nightBiteProject.websiteUrl;
});

const featureGrid = document.querySelector("#nb-features");
nightBiteProject.features.forEach((feature, index) => {
  const item = document.createElement("article");
  item.className = "nb-feature";
  const number = document.createElement("span");
  number.textContent = String(index + 1).padStart(2, "0");
  const title = document.createElement("h3");
  title.textContent = feature;
  item.append(number, title);
  featureGrid.append(item);
});

const palette = document.querySelector("#nb-palette");
nightBiteProject.palette.forEach((color) => {
  const item = document.createElement("div");
  item.className = "nb-color";
  const swatch = document.createElement("span");
  swatch.style.backgroundColor = color.hex;
  const label = document.createElement("span");
  label.innerHTML = `${color.name}<small>${color.hex}</small>`;
  item.append(swatch, label);
  palette.append(item);
});

const screens = document.querySelector("#nb-screens");
nightBiteProject.screens.forEach((screen) => {
  const item = document.createElement("figure");
  item.className = "nb-screen";
  const image = document.createElement("img");
  image.src = screen.image;
  image.alt = `${screen.title} 화면`;
  image.onerror = () => {
    item.classList.add("is-placeholder");
    const placeholder = document.createElement("span");
    placeholder.textContent = `${screen.title} · IMAGE TO BE ADDED`;
    item.replaceChildren(placeholder);
  };
  const caption = document.createElement("figcaption");
  caption.textContent = screen.title;
  item.append(image, caption);
  screens.append(item);
});

document.querySelector("#nb-cover").addEventListener("error", (event) => {
  event.currentTarget.hidden = true;
  event.currentTarget.closest(".nb-cover").classList.add("is-placeholder");
});
