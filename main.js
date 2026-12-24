const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector(".primary-navigation");

function setNavigationOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
  primaryNavigation.classList.toggle("is-open", isOpen);
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setNavigationOpen(!isOpen);
});

primaryNavigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setNavigationOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setNavigationOpen(false);
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 600) {
    setNavigationOpen(false);
  }
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const homeWordmark = document.querySelector(".wordmark");
const navLinks = document.querySelectorAll(".nav-link");

function setCurrentSection(sectionId) {
  navLinks.forEach((link) => {
    const isCurrent = link.hash === `#${sectionId}`;
    link.classList.toggle("is-current", isCurrent);
    if (isCurrent) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  const isHome = sectionId === "home";
  if (isHome) {
    homeWordmark.setAttribute("aria-current", "page");
  } else {
    homeWordmark.removeAttribute("aria-current");
  }
}

if ("IntersectionObserver" in window) {
  const observedSections = ["home", "about", "work", "skills", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const currentEntry = entries
        .filter((entry) => entry.isIntersecting)
        .sort(
          (first, second) =>
            Math.abs(first.boundingClientRect.top) -
            Math.abs(second.boundingClientRect.top),
        )[0];

      if (currentEntry) {
        setCurrentSection(currentEntry.target.id);
      }
    },
    { rootMargin: "-18% 0px -62% 0px", threshold: 0 },
  );
  observedSections.forEach((section) => sectionObserver.observe(section));

  if (!reducedMotion) {
    const revealTargets = document.querySelectorAll(
      ".about-heading, .about-profile, .about-story, .about-subsection-heading, .about-strength-card, .about-experience-item, .work-heading, .work-toolbar, .skills-heading, .skill-card, .contact-content",
    );
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    revealTargets.forEach((target) => {
      target.classList.add("has-scroll-reveal");
      revealObserver.observe(target);
    });
  }
} else {
  setCurrentSection("home");
}

if (!reducedMotion) {
  document.body.classList.add("motion-ready");
}

const projectGrid = document.querySelector("#project-grid");
const emptyProjects = document.querySelector("#empty-projects");
const projectCount = document.querySelector("#project-count");
const filterButtons = document.querySelectorAll(".filter-button");

function createProjectCard(project) {
  const card = document.createElement(project.url || project.detailPage || project.websiteUrl ? "a" : "article");
  card.className = "project-card";
  if (project.id === "night-bite") card.classList.add("project-card--night-bite");
  card.dataset.category = project.category;

  if (project.url) {
    card.href = project.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
  } else if (project.detailPage) {
    card.href = project.detailPage;
  } else if (project.websiteUrl) {
    card.href = project.websiteUrl;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
  }

  const artwork = document.createElement("div");
  artwork.className = `project-art project-art--${project.id}`;

  if (project.image) {
    artwork.classList.add("project-art--image");
    const image = document.createElement("img");
    image.src = project.image;
    image.alt = `${project.title} 프로젝트 대표 이미지`;
    if (project.id === "night-bite") {
      image.addEventListener("error", () => {
        artwork.classList.remove("project-art--image");
        artwork.setAttribute("aria-hidden", "true");
        const shape = document.createElement("span");
        shape.className = "project-art__shape";
        const wordmark = document.createElement("span");
        wordmark.className = "project-art__wordmark";
        wordmark.textContent = project.englishTitle || project.title;
        artwork.replaceChildren(shape, wordmark);
      }, { once: true });
    }
    artwork.append(image);
  } else if (project.videoPreview) {
    artwork.classList.add("project-art--video");
    artwork.setAttribute("aria-hidden", "true");

    const preview = document.createElement("video");
    preview.className = "project-art__video";
    preview.src = project.videoPreview;
    preview.preload = "metadata";
    preview.muted = true;
    preview.playsInline = true;
    preview.tabIndex = -1;
    artwork.append(preview);
  } else {
    artwork.setAttribute("aria-hidden", "true");

    const artworkShape = document.createElement("span");
    artworkShape.className = "project-art__shape";
    artwork.append(artworkShape);

    const artworkWordmark = document.createElement("span");
    artworkWordmark.className = "project-art__wordmark";
    artworkWordmark.textContent = project.englishTitle || project.title;
    artwork.append(artworkWordmark);
  }

  const details = document.createElement("div");
  details.className = "project-details";

  const titleGroup = document.createElement("div");
  titleGroup.className = "project-title-group";

  const title = document.createElement("h3");
  title.className = "project-title";
  title.textContent = project.title;
  titleGroup.append(title);

  if (project.description) {
    const description = document.createElement("p");
    description.className = "project-description";
    description.textContent = project.description;
    titleGroup.append(description);

    const websiteLabel = document.createElement("span");
    websiteLabel.className = "project-website-label";
    websiteLabel.textContent = "VISIT WEBSITE";
    titleGroup.append(websiteLabel);
  }

  const metadata = document.createElement("div");
  metadata.className = "project-meta";

  if (project.type && !project.description) {
    const type = document.createElement("span");
    type.className = "project-type";
    type.textContent = project.type;
    metadata.append(type);
  }

  if (!project.description) {
    const category = document.createElement("span");
    category.className = "project-category";
    category.textContent = project.category;
    metadata.append(category);
  }

  details.append(titleGroup);
  if (!project.description) details.append(metadata);
  card.append(artwork, details);
  return card;
}

const projectCards = window.PORTFOLIO_PROJECTS.map(createProjectCard);
projectGrid.append(...projectCards);
projectCount.textContent = `— ${String(projectCards.length).padStart(2, "0")}`;

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isSelected = filterButton === button;
      filterButton.classList.toggle("is-active", isSelected);
      filterButton.setAttribute("aria-pressed", String(isSelected));
    });

    let visibleProjects = 0;
    const enteringCards = [];
    projectCards.forEach((card) => {
      const isVisible = selectedFilter === "ALL" || card.dataset.category === selectedFilter;
      if (isVisible) {
        if (card.hidden) {
          card.hidden = false;
          enteringCards.push(card);
        }
        visibleProjects += 1;
      } else {
        card.hidden = true;
      }
    });

    enteringCards.forEach((card) => {
      card.classList.add("is-filter-entering");
      requestAnimationFrame(() => card.classList.remove("is-filter-entering"));
    });

    emptyProjects.hidden = visibleProjects > 0;
  });
});
