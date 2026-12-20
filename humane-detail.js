
const humaneProject = window.PORTFOLIO_PROJECTS.find(
  (project) => project.id === "humane"
);

if (!humaneProject) {
  throw new Error("HUMANE project data is missing.");
}

document.title = `${humaneProject.englishTitle} — SUGYEONG.`;

// 프로젝트 정보

document.querySelector("#hm-title").textContent =
  humaneProject.englishTitle;

document.querySelector("#hm-intention").textContent =
  humaneProject.intention;

document.querySelector("#hm-team-size").textContent =
  `${humaneProject.teamSize}명`;

const humaneCover = document.querySelector("#hm-cover");

humaneCover.src = humaneProject.image;
humaneCover.alt = "HUMANE 공익광고 대표 이미지";

// 담당 역할 및 기여도

const contributionContainer =
  document.querySelector("#hm-contributions");

humaneProject.contributions.forEach((contribution, index) => {
  const card = document.createElement("article");
  card.className = "hm-contribution";

  const number = document.createElement("p");
  number.className = "hm-index";
  number.textContent =
    `CONTRIBUTION / ${String(index + 1).padStart(2, "0")}`;

  const title = document.createElement("h3");
  title.textContent = contribution.title;

  const role = document.createElement("p");
  role.className = "hm-contribution-role";
  role.textContent = contribution.role;

  const list = document.createElement("ul");

  contribution.items.forEach((text) => {
    const item = document.createElement("li");
    item.textContent = text;
    list.append(item);
  });

  card.append(number, title, role, list);
  contributionContainer.append(card);
});

// 최종 영상

const videoContainer = document.querySelector("#hm-videos");

humaneProject.videos.forEach((videoData) => {
  const card = document.createElement("article");
  card.className = "hm-video-card";

  if (videoData.aspectRatio === "9:16") {
    card.classList.add("hm-short");
  }

  const frame = document.createElement("div");
  frame.className = "hm-video-frame";

  frame.style.aspectRatio =
    videoData.aspectRatio.replace(":", " / ");

  const video = document.createElement("video");

  video.src = videoData.src;
  video.controls = true;
  video.preload = "metadata";
  video.playsInline = true;

  if (videoData.aspectRatio === "16:9") {
    video.poster = humaneProject.image;
  }

  video.setAttribute(
    "aria-label",
    `HUMANE ${videoData.title} 영상`
  );

  video.addEventListener("play", () => {
    document.querySelectorAll(".hm-video-frame video")
      .forEach((otherVideo) => {
        if (otherVideo !== video) {
          otherVideo.pause();
        }
      });
  });

  video.addEventListener("error", () => {
    const message = document.createElement("p");
    message.className = "hm-video-error";
    message.textContent =
      "영상을 불러오지 못했습니다. 영상 파일 경로를 확인해 주세요.";

    frame.replaceChildren(message);
  });

  frame.append(video);

  const copy = document.createElement("div");
  copy.className = "hm-video-copy";

  const title = document.createElement("h3");

  title.textContent =
    videoData.aspectRatio === "9:16"
      ? "SHORT FORM · 숏폼"
      : "MAIN FILM · 본편";

  const info = document.createElement("p");

  info.textContent =
    `${videoData.resolution} · ${videoData.aspectRatio} · ${videoData.duration}`;

  copy.append(title, info);
  card.append(frame, copy);
  videoContainer.append(card);
});

// 4층 제작 이미지

const humaneDialog = document.querySelector("#hm-dialog");

const humaneDialogImage =
  document.querySelector("#hm-dialog-image");

document.querySelectorAll(".hm-scene-image").forEach((frame) => {
  const imagePath = frame.dataset.image;

  const image = new Image();

  const title = frame
    .closest(".hm-scene-card")
    .querySelector("h3")
    .textContent;

  image.alt = title;

  image.onload = () => {
    const button = document.createElement("button");
    button.type = "button";

    button.setAttribute(
      "aria-label",
      `${title} 이미지 크게 보기`
    );

    const zoom = document.createElement("span");
    zoom.className = "hm-zoom";
    zoom.textContent = "↗";
    zoom.setAttribute("aria-hidden", "true");

    button.append(image, zoom);
    frame.append(button);

    button.addEventListener("click", () => {
      humaneDialogImage.src = image.src;
      humaneDialogImage.alt = image.alt;
      humaneDialog.showModal();
    });
  };

  image.onerror = () => {
    frame.replaceChildren();
  };

  image.src = imagePath;
});

humaneDialog.addEventListener("click", (event) => {
  if (event.target === humaneDialog) {
    humaneDialog.close();
  }
});

humaneDialog.addEventListener("close", () => {
  humaneDialogImage.removeAttribute("src");
});

// 페이지 내부 이동

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(
      link.getAttribute("href")
    );

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth"
      });
    }
  });
});
