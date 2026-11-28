const projects = {
  faer: {
    title: "FAER",
    kicker: "IMMERSIVE LANDING",
    lead: "Ночь, которая загорается.",
    image: "assets/project-faer.webp",
    alt: "Главный экран сайта FAER с фаер-шоу",
    description: "Атмосферный лендинг для коктейль-бара с фаер-шоу. Кинематографичная фотография, выразительная типографика и тёплый свет создают нужное настроение, а интерактивные элементы помогают изучить меню, атмосферу и забронировать вечер.",
    role: "Дизайн и разработка",
    format: "Лендинг / Brand experience",
    focus: "Атмосфера, motion, конверсия",
    features: ["Кинематографичный первый экран", "Интерактивная галерея", "Пошаговая форма бронирования", "Адаптивная мобильная версия"],
    url: "https://arthur404-max.github.io/Terstik_faer_bar/"
  },
  "it-english": {
    title: "IT English Lab",
    kicker: "EDTECH WEB APP",
    lead: "Учёба без скучных интерфейсов.",
    image: "assets/project-it-english.webp",
    alt: "Главный экран образовательной платформы IT English Lab",
    description: "Образовательная платформа для изучения английского в IT-сфере. Курс объединяет материалы, тренажёры, экзамены, аналитику прогресса и мобильную навигацию, чтобы обучение было последовательным и визуально понятным.",
    role: "UI/UX и frontend",
    format: "Веб-приложение / EdTech",
    focus: "Обучение, прогресс, удобство",
    features: ["15 структурированных юнитов", "Тренажёры и экзаменационные задания", "Аналитика учебного прогресса", "Удобная мобильная навигация"],
    url: "https://arthur404-max.github.io/IT_ENGLISH_EXAM/"
  },
  "1c-ai": {
    title: "1C AI Assistant",
    kicker: "AI INTERFACE",
    lead: "Сложные данные. Простые ответы.",
    image: "assets/project-1c.webp",
    alt: "Интерфейс AI-помощника по данным 1С",
    description: "Техническое демо AI-помощника по данным 1С:УАТ. Интерфейс переводит вопросы на язык бизнеса, показывает ключевые показатели в формате диалога и демонстрирует разграничение доступа для разных пользовательских ролей.",
    role: "Прототип интерфейса и frontend",
    format: "AI-продукт / Демо",
    focus: "Понятность, доверие, роли",
    features: ["Диалог с AI-помощником", "Ключевые бизнес-показатели", "Ролевая модель доступа", "Read-only режим и аудит"],
    url: "https://arthur404-max.github.io/test-1c-demo/"
  },
  "buton-flowers": {
    title: "Бутон",
    kicker: "FLORAL LANDING",
    lead: "Чувства, которые можно заказать.",
    image: "assets/project-boutique.webp",
    alt: "Главный экран сайта цветочной мастерской Бутон",
    description: "Сайт цветочной мастерской с editorial-подачей и тёплой визуальной системой. Каталог помогает выбрать настроение букета, галерея показывает характер работ, а форма заказа собирает повод, дату, бюджет и пожелания в один понятный сценарий.",
    role: "Дизайн и разработка",
    format: "Лендинг / Цветочная мастерская",
    focus: "Эстетика, каталог, заявка",
    features: ["Каталог букетов с фильтрами", "Галерея работ мастерской", "Информация о доставке", "Форма заказа цветов"],
    url: "https://arthur404-max.github.io/buton-flowers/"
  }
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;
const header = document.querySelector(".site-header");
const progressBar = document.querySelector(".scroll-progress span");
const backToTop = document.querySelector(".back-to-top");
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const dialog = document.querySelector("#project-dialog");
const dialogContent = document.querySelector("#dialog-content");
const inertRegions = [document.querySelector("main"), document.querySelector(".site-footer")];

function updateScrollState() {
  const scrollTop = window.scrollY;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? scrollTop / scrollable : 0;

  header.classList.toggle("is-scrolled", scrollTop > 20);
  progressBar.style.transform = `scaleX(${progress})`;
  backToTop.hidden = scrollTop < 650;
  backToTop.classList.toggle("is-visible", scrollTop >= 650);
}

let scrollTicking = false;
window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(() => {
      updateScrollState();
      scrollTicking = false;
    });
    scrollTicking = true;
  }
}, { passive: true });

updateScrollState();

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
});

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  mobileMenu.hidden = !open;
  document.body.style.overflow = open ? "hidden" : "";
  inertRegions.forEach(region => { region.inert = open; });

  if (open) {
    mobileMenu.querySelector("a").focus();
    window.requestAnimationFrame(() => mobileMenu.classList.add("is-open"));
  } else {
    mobileMenu.classList.remove("is-open");
  }
}

menuToggle.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

mobileMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", event => {
  const menuOpen = menuToggle.getAttribute("aria-expanded") === "true";

  if (event.key === "Escape" && menuOpen) {
    setMenu(false);
    menuToggle.focus();
  }

  if (event.key === "Tab" && menuOpen) {
    const focusable = [menuToggle, ...mobileMenu.querySelectorAll("a")];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

window.matchMedia("(min-width: 761px)").addEventListener("change", event => {
  if (event.matches && menuToggle.getAttribute("aria-expanded") === "true") setMenu(false);
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px" });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll("[data-nav]").forEach(link => {
      link.classList.toggle("is-active", link.dataset.nav === entry.target.id);
    });
  });
}, { rootMargin: "-25% 0px -60% 0px", threshold: 0 });

document.querySelectorAll("#projects, #about, #services, #process").forEach(section => {
  sectionObserver.observe(section);
});

const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll("[data-project-card]");
const projectCount = document.querySelector("#project-count");
const projectsGrid = document.querySelector("#projects-grid");

function projectWord(count) {
  if (count === 1) return "проект";
  if (count >= 2 && count <= 4) return "проекта";
  return "проектов";
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    projectCards.forEach(card => {
      const visible = filter === "all" || card.dataset.category === filter;
      card.hidden = !visible;
      if (visible) {
        visibleCount += 1;
        card.classList.add("is-visible");
      }
    });

    projectsGrid.classList.toggle("is-filtered", filter !== "all");
    projectCount.textContent = `${String(visibleCount).padStart(2, "0")} ${projectWord(visibleCount)}`;
  });
});

function openProject(key) {
  const project = projects[key];
  if (!project || typeof dialog.showModal !== "function") return;

  dialogContent.innerHTML = `
    <div class="dialog-hero">
      <img src="${project.image}" alt="${project.alt}" width="1440" height="1000">
    </div>
    <div class="dialog-body">
      <p class="dialog-kicker">${project.kicker}</p>
      <h2 id="dialog-title">${project.title}</h2>
      <p class="dialog-lead">${project.lead}</p>
      <p class="dialog-description">${project.description}</p>
      <dl class="dialog-meta">
        <div><dt>РОЛЬ</dt><dd>${project.role}</dd></div>
        <div><dt>ФОРМАТ</dt><dd>${project.format}</dd></div>
        <div><dt>ФОКУС</dt><dd>${project.focus}</dd></div>
      </dl>
      <div class="dialog-features">
        ${project.features.map((feature, index) => `<div class="dialog-feature"><span>0${index + 1}</span>${feature}</div>`).join("")}
      </div>
      <div class="dialog-actions">
        <a class="button button--primary" href="${project.url}" target="_blank" rel="noopener noreferrer">Открыть проект <span aria-hidden="true">↗</span></a>
        <button class="button button--ghost" type="button" data-close-dialog>Вернуться к работам</button>
      </div>
    </div>
  `;

  dialog.showModal();
  document.body.classList.add("modal-open");
}

document.addEventListener("click", event => {
  const projectTrigger = event.target.closest("[data-project]");
  if (projectTrigger) openProject(projectTrigger.dataset.project);

  if (event.target.closest("[data-close-dialog]")) dialog.close();
});

dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) dialog.close();
  }
});
dialog.addEventListener("close", () => document.body.classList.remove("modal-open"));

if (finePointer && !reducedMotion) {
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorRing = document.querySelector(".cursor-ring");
  const stage = document.querySelector(".visual-stage");
  let cursorX = -100;
  let cursorY = -100;
  let ringX = -100;
  let ringY = -100;

  window.addEventListener("pointermove", event => {
    cursorX = event.clientX;
    cursorY = event.clientY;
    cursorDot.style.opacity = "1";
    cursorRing.style.opacity = "1";
    cursorDot.style.transform = `translate(${cursorX - 2.5}px, ${cursorY - 2.5}px)`;
  }, { passive: true });

  document.addEventListener("pointerover", event => {
    cursorRing.classList.toggle("is-hovering", Boolean(event.target.closest("a, button, [data-project]")));
  });

  function animateCursor() {
    ringX += (cursorX - ringX) * 0.14;
    ringY += (cursorY - ringY) * 0.14;
    const size = cursorRing.classList.contains("is-hovering") ? 52 : 30;
    cursorRing.style.transform = `translate(${ringX - size / 2}px, ${ringY - size / 2}px)`;
    window.requestAnimationFrame(animateCursor);
  }

  animateCursor();

  if (stage) {
    const heroVisual = document.querySelector(".hero-visual");
    heroVisual.addEventListener("pointermove", event => {
      const rect = heroVisual.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      stage.style.setProperty("--rx", `${-y * 5}deg`);
      stage.style.setProperty("--ry", `${x * 7}deg`);
    });

    heroVisual.addEventListener("pointerleave", () => {
      stage.style.setProperty("--rx", "0deg");
      stage.style.setProperty("--ry", "0deg");
    });
  }
}

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
