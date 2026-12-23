const escapeProject = window.PORTFOLIO_PROJECTS.find(
  (project) => project.id === "escape-field",
);

if (!escapeProject) {
  throw new Error("ESCAPE FIELD project data is missing.");
}

const cover = document.querySelector("#escape-cover-image");
cover.src = escapeProject.image;

const finalVideo = escapeProject.videos[0];
const videoContainer = document.querySelector("#escape-videos");
const videoCard = document.createElement("article");
videoCard.className = "hm-video-card";

const videoFrame = document.createElement("div");
videoFrame.className = "hm-video-frame";

const player = document.createElement("video");
player.controls = true;
player.playsInline = true;
player.preload = "metadata";
player.poster = escapeProject.image;
player.setAttribute("aria-label", "ESCAPE FIELD 최종 영상");

const source = document.createElement("source");
source.src = finalVideo.src;
source.type = "video/mp4";
player.append(source);

player.addEventListener("error", () => {
  const message = document.createElement("p");
  message.className = "hm-video-error";
  message.setAttribute("role", "alert");
  message.textContent = "영상을 불러오지 못했습니다. 영상 파일 경로를 확인해 주세요.";
  videoFrame.append(message);
});

videoFrame.append(player);

const videoCopy = document.createElement("div");
videoCopy.className = "hm-video-copy";

const videoTitle = document.createElement("h3");
videoTitle.textContent = "FINAL FILM · AI ESCAPE ROOM PROMO";

const videoMetadata = document.createElement("p");
videoMetadata.textContent =
  `${finalVideo.resolution} · ${finalVideo.aspectRatio} · 약 27초`;

videoCopy.append(videoTitle, videoMetadata);
videoCard.append(videoFrame, videoCopy);
videoContainer.append(videoCard);
