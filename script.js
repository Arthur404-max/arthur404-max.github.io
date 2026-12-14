const projects = {
  posadka: {
    title: "ПОСАДКА",
    kicker: "LANDING STORE & BUILDER",
    lead: "Витрина и конструктор лендингов с живым превью.",
    image: "assets/project-posadka.webp",
    alt: "Главный экран магазина и конструктора лендингов ПОСАДКА",
    description: "Статический магазин авторских лендингов и интерактивный конструктор на чистом HTML/CSS/JS. Пользователь выбирает шаблон, настраивает палитру, типографику, тексты и секции в реальном времени, а затем скачивает готовый бриф. Внутри — 6 полноценных живых превью, включая сайт строительной компании NORD STROY с фильтром объектов и калькулятором сметы.",
    role: "Дизайн, архитектура и разработка",
    format: "Магазин + Конструктор / Web",
    stack: "HTML5, CSS3, Vanilla JS, SVG",
    features: [
      "6 живых дизайн-систем с адаптивным превью",
      "Конструктор с автосохранением и экспортом брифа",
      "Кейс строительной компании NORD STROY с калькулятором сметы",
      "Быстрый поиск (⌘K), светлая/тёмная тема и корзина"
    ],
    url: "https://arthur404-max.github.io/posadka-landing-shop/",
    secondaryUrl: "https://arthur404-max.github.io/posadka-landing-shop/preview.html?template=nord",
    secondaryLabel: "Открыть кейс NORD STROY ↗"
  },
  cvetotishina: {
    title: "ЦветоТишина",
    kicker: "E-COMMERCE & ADMIN PANEL",
    lead: "Интернет-магазин цветов с каталогом и админ-панелью.",
    image: "assets/project-cvetotishina.webp",
    alt: "Главный экран интернет-магазина ЦветоТишина",
    description: "Полнофункциональный интернет-магазин: витрина, каталог с поиском и сортировкой, корзина с пересчётом доставки, оформление и отслеживание статуса заказа, а также рабочая панель администратора для управления товарами, категориями и заказами. В репозитории также реализован полный серверный контур (NestJS, PostgreSQL, Redis, Docker, Nginx, Prometheus/Grafana).",
    role: "Full-stack разработка и UI/UX",
    format: "Интернет-магазин / Full-stack",
    stack: "React 19, TypeScript, Vite, NestJS, Prisma, PostgreSQL",
    features: [
      "Каталог с поиском, фильтрами и сортировкой",
      "Корзина, расчёт доставки и страница статуса заказа",
      "Рабочая админ-панель управления товарами и заказами",
      "Серверная версия в Docker с PostgreSQL и Redis"
    ],
    url: "https://arthur404-max.github.io/Flower_and_Silents/",
    secondaryUrl: "https://arthur404-max.github.io/Flower_and_Silents/#/admin",
    secondaryLabel: "Открыть админ-панель ↗"
  },
  faer: {
    title: "FAER",
    kicker: "BRAND LANDING",
    lead: "Ночь, которая загорается.",
    image: "assets/project-faer.webp",
    alt: "Главный экран сайта FAER с фаер-шоу",
    description: "Атмосферный лендинг для коктейль-бара с фаер-шоу. Выразительная типографика и фотография передают настроение площадки, а понятная навигация помогает изучить меню, расписание шоу и забронировать столик.",
    role: "Дизайн и разработка",
    format: "Лендинг / Brand experience",
    stack: "HTML5, CSS3, JavaScript",
    features: [
      "Выразительный первый экран и подача программы",
      "Интерактивная галерея заведения",
      "Пошаговая форма бронирования столиков",
      "Адаптивная мобильная версия"
    ],
    url: "https://arthur404-max.github.io/Terstik_faer_bar/"
  },
  "it-english": {
    title: "IT English Lab",
    kicker: "EDTECH WEB APP",
    lead: "Учёба без скучных интерфейсов.",
    image: "assets/project-it-english.webp",
    alt: "Главный экран образовательной платформы IT English Lab",
    description: "Образовательная платформа для изучения английского в IT-сфере. Объединяет учебные материалы, интерактивные тренажёры, экзаменационный режим, аналитику прогресса и удобную мобильную навигацию.",
    role: "UI/UX и frontend",
    format: "Веб-приложение / EdTech",
    stack: "HTML5, CSS3, JavaScript, LocalStorage",
    features: [
      "15 структурированных учебных юнитов",
      "Тренажёры терминов и экзаменационные задания",
      "Аналитика учебного прогресса",
      "Адаптивная мобильная навигация"
    ],
    url: "https://arthur404-max.github.io/IT_ENGLISH_EXAM/"
  },
  "1c-ai": {
    title: "1C AI Assistant",
    kicker: "AI INTERFACE",
    lead: "Сложные данные. Простые ответы.",
    image: "assets/project-1c.webp",
    alt: "Интерфейс AI-помощника по данным 1С",
    description: "Демо AI-помощника по данным 1С:УАТ. Интерфейс переводит вопросы на язык бизнеса, показывает ключевые показатели в формате диалога и демонстрирует разграничение доступа для разных пользовательских ролей.",
    role: "Прототип интерфейса и frontend",
    format: "AI-продукт / Бизнес-демо",
    stack: "HTML5, CSS3, JavaScript, Role-based UI",
    features: [
      "Диалог с AI-помощником по показателям компании",
      "Структурированный вывод метрик и ответов",
      "Ролевая модель доступа к данным",
      "Read-only режим и журнал действий"
    ],
    url: "https://arthur404-max.github.io/test-1c-demo/"
  },
  "buton-flowers": {
    title: "Бутон",
    kicker: "FLORAL STUDIO",
    lead: "Чувства, которые можно заказать.",
    image: "assets/project-boutique.webp",
    alt: "Главный экран сайта цветочной мастерской Бутон",
    description: "Сайт цветочной мастерской с editorial-подачей и спокойной визуальной системой. Каталог помогает выбрать сезонный букет, галерея показывает работы мастерской, а форма заказа собирает повод, дату и бюджет в один понятный сценарий.",
    role: "Дизайн и разработка",
    format: "Коммерческий сайт / Каталог",
    stack: "HTML5, CSS3, JavaScript",
    features: [
      "Каталог сезонных букетов с фильтрами",
      "Галерея работ мастерской",
      "Блок условий и сроков доставки",
      "Удобная форма заказа букета"
    ],
    url: "https://arthur404-max.github.io/buton-flowers/"
  }
};

const header = document.querySelector(".site-header");
const progressBar = document.querySelector(".scroll-progress span");
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const themeToggle = document.querySelector("[data-theme-toggle]");
const dialog = document.querySelector("#project-dialog");
const dialogContent = document.querySelector("#dialog-content");
const inertRegions = [document.querySelector("main"), document.querySelector(".site-footer")];

function syncThemeUI() {
  if (!themeToggle) return;
  const isDark = document.documentElement.dataset.theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", isDark ? "Включить светлую тему" : "Включить тёмную тему");
}

function setTheme(next) {
  const theme = next === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === "dark" ? "#09090b" : "#fafaf9";
  try {
    localStorage.setItem("arthur_portfolio_theme", theme);
  } catch {}
  syncThemeUI();
}

themeToggle?.addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

syncThemeUI();

function updateScrollState() {
  const scrollTop = window.scrollY;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? scrollTop / scrollable : 0;

  header.classList.toggle("is-scrolled", scrollTop > 16);
  progressBar.style.transform = `scaleX(${progress})`;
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

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  mobileMenu.hidden = !open;
  document.body.style.overflow = open ? "hidden" : "";
  inertRegions.forEach(region => { region.inert = open; });

  if (open) {
    mobileMenu.querySelector("a")?.focus();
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

function projectWord(count) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return "проект";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "проекта";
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
      if (visible) visibleCount += 1;
    });

    projectCount.textContent = `${visibleCount} ${projectWord(visibleCount)}`;
  });
});

function openProject(key) {
  const project = projects[key];
  if (!project || typeof dialog.showModal !== "function") return;

  const secondaryAction = project.secondaryUrl
    ? `<a class="button button--secondary" href="${project.secondaryUrl}" target="_blank" rel="noopener noreferrer">${project.secondaryLabel}</a>`
    : `<button class="button button--secondary" type="button" data-close-dialog>Закрыть</button>`;

  dialogContent.innerHTML = `
    <div class="dialog-hero">
      <img src="${project.image}" alt="${project.alt}" width="1440" height="1000">
    </div>
    <div class="dialog-body">
      <p class="eyebrow">${project.kicker}</p>
      <h2 id="dialog-title">${project.title}</h2>
      <p class="dialog-lead">${project.lead}</p>
      <p class="dialog-description">${project.description}</p>
      <dl class="dialog-meta">
        <div><dt>Роль</dt><dd>${project.role}</dd></div>
        <div><dt>Формат</dt><dd>${project.format}</dd></div>
        <div><dt>Стек</dt><dd>${project.stack}</dd></div>
      </dl>
      <ul class="dialog-features">
        ${project.features.map(feature => `<li><span aria-hidden="true">—</span>${feature}</li>`).join("")}
      </ul>
      <div class="dialog-actions">
        <a class="button button--primary" href="${project.url}" target="_blank" rel="noopener noreferrer">Открыть проект ↗</a>
        ${secondaryAction}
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

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
