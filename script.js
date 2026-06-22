document.addEventListener("DOMContentLoaded", () => {
    const burgerBtn = document.querySelector("#burgerBtn");
    const nav = document.querySelector("#mainNav");
    const navLinks = document.querySelectorAll('a[href^="#"]');
    const header = document.querySelector(".header");
    const primaryButtons = document.querySelectorAll(".btn-primary");
    const animatedElements = document.querySelectorAll("[data-animate]");
  
    function openMenu() {
      burgerBtn.classList.add("is-active");
      nav.classList.add("is-open");
      document.body.classList.add("menu-open");
  
      burgerBtn.setAttribute("aria-expanded", "true");
      burgerBtn.setAttribute("aria-label", "Закрыть меню");
    }
  
    function closeMenu() {
      burgerBtn.classList.remove("is-active");
      nav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
  
      burgerBtn.setAttribute("aria-expanded", "false");
      burgerBtn.setAttribute("aria-label", "Открыть меню");
    }
  
    function toggleMenu() {
      const isOpen = nav.classList.contains("is-open");
  
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    }
  
    burgerBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleMenu();
    });
  
    nav.addEventListener("click", (event) => {
      event.stopPropagation();
    });
  
    document.addEventListener("click", () => {
      if (nav.classList.contains("is-open")) {
        closeMenu();
      }
    });
  
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeMenu();
      }
    });
  
    navLinks.forEach((link) => {
      link.addEventListener("click", function (event) {
        const href = this.getAttribute("href");
  
        if (!href) {
          return;
        }
  
        if (href === "#") {
          event.preventDefault();
          closeMenu();
  
          window.scrollTo({
            top: 0,
            behavior: "smooth"
          });
  
          return;
        }
  
        const target = document.querySelector(href);
  
        if (target) {
          event.preventDefault();
          closeMenu();
  
          target.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
      });
    });
  
    primaryButtons.forEach((button) => {
      button.addEventListener("click", () => {
        alert("Функция запуска анализа навыков будет добавлена позже.");
      });
    });
  
    function checkHeaderScroll() {
      if (window.scrollY > 10) {
        header.classList.add("header--scrolled");
      } else {
        header.classList.remove("header--scrolled");
      }
    }
  
    checkHeaderScroll();
  
    window.addEventListener("scroll", checkHeaderScroll);
  
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries, observerInstance) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observerInstance.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.15
        }
      );
  
      animatedElements.forEach((element) => {
        observer.observe(element);
      });
    } else {
      animatedElements.forEach((element) => {
        element.classList.add("is-visible");
      });
    }
  });
  