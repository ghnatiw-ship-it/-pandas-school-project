const currentPage = document.body.dataset.page;
const nextPage = document.body.dataset.next;
const prevPage = document.body.dataset.prev;

document.body.classList.add("js-ready");

document.querySelectorAll("[data-page-link]").forEach((link) => {
  if (link.dataset.pageLink === currentPage) {
    link.classList.add("active");
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

document.querySelectorAll("[data-width]").forEach((bar) => {
  bar.style.width = `${bar.dataset.width}%`;
});

document.querySelectorAll(".quiz-option").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.target);
    const correct = button.dataset.correct === "true";
    const message = button.dataset.message;
    target.textContent = `${correct ? "Correct!" : "Nice try!"} ${message}`;
  });
});

document.addEventListener("keydown", (event) => {
  const tag = document.activeElement?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "BUTTON") {
    return;
  }

  if (event.key === "ArrowRight" && nextPage) {
    window.location.href = nextPage;
  }

  if (event.key === "ArrowLeft" && prevPage) {
    window.location.href = prevPage;
  }
});

const topbar = document.querySelector(".topbar");
const navLinks = document.querySelector(".nav-links");
if (topbar) {
  const actions = document.createElement("div");
  actions.className = "topbar-actions";

  if (navLinks) {
    const navToggle = document.createElement("button");
    navToggle.className = "control-button nav-toggle";
    navToggle.type = "button";
    navToggle.textContent = "Menu";
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-controls", "site-nav");
    navLinks.id = "site-nav";

    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.textContent = isOpen ? "Close" : "Menu";
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 980) {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.textContent = "Menu";
      }
    });

    actions.append(navToggle);
  }

  const fullscreenButton = document.createElement("button");
  fullscreenButton.className = "control-button";
  fullscreenButton.type = "button";
  fullscreenButton.textContent = "Fullscreen";
  fullscreenButton.addEventListener("click", async () => {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
      fullscreenButton.textContent = "Exit Fullscreen";
    } else {
      await document.exitFullscreen();
      fullscreenButton.textContent = "Fullscreen";
    }
  });

  document.addEventListener("fullscreenchange", () => {
    fullscreenButton.textContent = document.fullscreenElement ? "Exit Fullscreen" : "Fullscreen";
  });

  const printLink = document.createElement("a");
  printLink.className = "control-button";
  printLink.href = "print.html";
  printLink.textContent = "Print Version";
  printLink.style.textDecoration = "none";

  actions.append(fullscreenButton, printLink);
  topbar.append(actions);
}
