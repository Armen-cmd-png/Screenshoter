const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  nav.classList.toggle("active");
  burger.querySelector("i").classList.toggle("fa-bars");
  burger.querySelector("i").classList.toggle("fa-times");
});

const navLinks = document.querySelectorAll("nav a");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
    burger.querySelector("i").classList.add("fa-bars");
    burger.querySelector("i").classList.remove("fa-times");
  });
});

document.addEventListener("click", (e) => {
  if (!nav.contains(e.target) && !burger.contains(e.target)) {
    nav.classList.remove("active");
    burger.querySelector("i").classList.add("fa-bars");
    burger.querySelector("i").classList.remove("fa-times");
  }
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 70,
        behavior: "smooth",
      });
    }
  });
});

// Back to Top button
const backToTop = document.createElement("button");
backToTop.innerHTML = "↑";
backToTop.className = "back-to-top";
backToTop.style.cssText = `
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #7421b0, #8b2dd8);
  color: white;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  font-size: 20px;
  display: none;
  justify-content: center;
  align-items: center;
  z-index: 999;
  box-shadow: 0 5px 20px rgba(116, 33, 176, 0.3);
  transition: all 0.3s ease;
`;

document.body.appendChild(backToTop);

backToTop.addEventListener("mouseenter", () => {
  backToTop.style.transform = "scale(1.1)";
  backToTop.style.boxShadow = "0 8px 25px rgba(116, 33, 176, 0.4)";
});

backToTop.addEventListener("mouseleave", () => {
  backToTop.style.transform = "scale(1)";
  backToTop.style.boxShadow = "0 5px 20px rgba(116, 33, 176, 0.3)";
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 500) {
    backToTop.style.display = "flex";
  } else {
    backToTop.style.display = "none";
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(
    ".functions .card, .tools .card, .benefits-section .card",
  );

  cards.forEach((card) => {
    card.addEventListener("click", function () {
      const modalId = this.getAttribute("data-modal");

      if (modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
          modal.classList.add("active");
          document.body.style.overflow = "hidden";
        }
      }
    });
  });

  const closeButtons = document.querySelectorAll(".modal-close");
  closeButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const modal = this.closest(".modal-overlay");
      modal.classList.remove("active");
      document.body.style.overflow = "auto";
    });
  });

  const modals = document.querySelectorAll(".modal-overlay");
  modals.forEach((modal) => {
    modal.addEventListener("click", function (e) {
      if (e.target === this) {
        this.classList.remove("active");
        document.body.style.overflow = "auto";
      }
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      modals.forEach((modal) => {
        if (modal.classList.contains("active")) {
          modal.classList.remove("active");
          document.body.style.overflow = "auto";
        }
      });
    }
  });
});
