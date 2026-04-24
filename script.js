const menuButton = document.querySelector(".menu-button");
const sideMenu = document.querySelector(".side-menu");
const menuOverlay = document.querySelector(".menu-overlay");

if (menuButton && sideMenu && menuOverlay) {
  const setMenuState = (isOpen) => {
    sideMenu.classList.toggle("open", isOpen);
    menuOverlay.classList.toggle("is-visible", isOpen);
    menuButton.classList.toggle("is-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
  };

  menuButton.addEventListener("click", () => {
    const isOpen = !sideMenu.classList.contains("open");
    setMenuState(isOpen);
  });

  menuOverlay.addEventListener("click", () => {
    setMenuState(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuState(false);
    }
  });
}

const assignmentLinks = document.querySelectorAll(".assignment-link");
const sourcePreview = document.getElementById("source-preview");

const parseSources = (rawSources) => {
  if (!rawSources) {
    return null;
  }

  try {
    const parsed = JSON.parse(rawSources);
    if (Array.isArray(parsed)) {
      return parsed.filter((source) => source && (source.name || source.text));
    }
  } catch {
    const matches = [...rawSources.matchAll(/([^,\n]+?)\s*[–-]\s*(https?:\/\/[^\s,]+)/g)];
    if (matches.length) {
      return matches.map((match) => ({
        name: match[1].trim(),
        link: match[2].trim(),
      }));
    }
  }

  return null;
};

const renderSources = (rawSources) => {
  if (!sourcePreview || !rawSources) {
    return;
  }

  const parsedSources = parseSources(rawSources);
  sourcePreview.innerHTML = "";

  if (parsedSources && parsedSources.length) {
    parsedSources.forEach((source) => {
      const item = source.link ? document.createElement("a") : document.createElement("div");
      item.className = "source-item";
      item.textContent = source.name || source.text;

      if (source.link) {
        item.href = source.link;
        item.target = "_blank";
        item.rel = "noopener noreferrer";
      }

      sourcePreview.appendChild(item);
    });
    return;
  }

  sourcePreview.textContent = rawSources;
};

if (assignmentLinks.length && sourcePreview) {
  assignmentLinks.forEach((link) => {
    const showSources = () => {
      renderSources(link.dataset.sources);
    };

    link.addEventListener("mouseenter", showSources);
    link.addEventListener("focus", showSources);
    link.addEventListener("click", showSources);
  });
}

