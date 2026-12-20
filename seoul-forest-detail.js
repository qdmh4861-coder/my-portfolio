const forestProject = window.PORTFOLIO_PROJECTS.find(({ id }) => id === "seoul-forest");
const forestVideo = document.querySelector("#film video");

document.querySelector(".intro img").src = forestProject.image;
forestVideo.poster = forestProject.image;
forestVideo.src = forestProject.videos[0].src;
