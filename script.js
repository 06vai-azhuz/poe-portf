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
