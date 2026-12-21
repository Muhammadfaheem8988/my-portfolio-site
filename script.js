const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");
const moreMenu = document.querySelector(".nav-more");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("is-open", !isOpen);
  if (isOpen) moreMenu.open = false;
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
    moreMenu.open = false;
  }
});

document.addEventListener("click", (event) => {
  if (!moreMenu.contains(event.target)) moreMenu.open = false;
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (moreMenu.open) {
      moreMenu.open = false;
      moreMenu.querySelector("summary").focus();
    } else if (menuButton.getAttribute("aria-expanded") === "true") {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
      menuButton.focus();
    }
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
