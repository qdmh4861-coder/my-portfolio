const humaneProject = window.PORTFOLIO_PROJECTS.find(
  (project) => project.id === "humane",
);

if (!humaneProject) {
  throw new Error("HUMANE project data is missing from projects.js.");
}

document.title = `${humaneProject.title} — SUGYEONG.`;
const coverImage = document.createElement("img");
coverImage.src = humaneProject.image;
coverImage.alt = `${humaneProject.title} 대표 이미지`;
document.querySelector("#humane-cover").append(coverImage);

document.querySelector("#humane-title").textContent =
  humaneProject.englishTitle || humaneProject.title;
document.querySelector("#humane-korean-name").textContent =
  humaneProject.koreanName || humaneProject.title;
document.querySelector("#humane-category").textContent = humaneProject.category;
document.querySelector("#humane-type").textContent = humaneProject.type;
document.querySelector("#humane-fact-category").textContent = humaneProject.category;
document.querySelector("#humane-fact-type").textContent = humaneProject.type;
document.querySelector("#humane-fact-genre").textContent = humaneProject.genre;
document.querySelector("#humane-fact-team").textContent =
  `${humaneProject.teamSize}명`;
document.querySelector("#humane-intention").textContent =
  humaneProject.intention;

const contributionList = document.querySelector("#humane-contributions");

humaneProject.contributions.forEach((contribution) => {
  const article = document.createElement("article");
  article.className = "humane-contribution";

  const heading = document.createElement("header");
  heading.className = "humane-contribution-heading";

  const title = document.createElement("p");
  title.className = "humane-contribution-title";
  title.textContent = contribution.title;

  const role = document.createElement("h3");
  role.textContent = contribution.role;
  heading.append(title, role);

  const items = document.createElement("ul");
  contribution.items.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    items.append(listItem);
  });

  article.append(heading, items);
  contributionList.append(article);
});

const videoList = document.querySelector("#humane-video-list");

humaneProject.videos.forEach((result) => {
  const figure = document.createElement("figure");
  figure.className = "humane-video-item";

  const frame = document.createElement("div");
  frame.className = "humane-video-frame";
  if (result.aspectRatio === "9:16") {
    frame.classList.add("humane-video-frame--portrait");
  }

  const video = document.createElement("video");
  video.controls = true;
  video.preload = "none";
  video.playsInline = true;
  video.setAttribute("aria-label", `${humaneProject.title} ${result.title} 영상`);

  const source = document.createElement("source");
  source.src = result.src;
  source.type = "video/mp4";
  video.append(source);
  frame.append(video);

  const caption = document.createElement("figcaption");
  caption.className = "humane-video-caption";

  const title = document.createElement("h3");
  title.textContent = result.title;

  const metadata = document.createElement("p");
  metadata.textContent =
    `${result.resolution} · ${result.aspectRatio} · ${result.duration}`;

  caption.append(title, metadata);
  figure.append(frame, caption);
  videoList.append(figure);
});
