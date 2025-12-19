const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");

function closeMobile() {
  if (!mobileMenu || !burger) return;
  mobileMenu.hidden = true;
  burger.setAttribute("aria-expanded", "false");
}

function toggleMobile() {
  if (!mobileMenu || !burger) return;
  const isOpen = !mobileMenu.hidden;
  mobileMenu.hidden = isOpen;
  burger.setAttribute("aria-expanded", String(!isOpen));
}

if (burger) burger.addEventListener("click", toggleMobile);
if (mobileMenu) {
  mobileMenu.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (link) closeMobile();
  });
}

const form = document.getElementById("leadForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const name = (data.get("name") || "").toString().trim();
    const contact = (data.get("contact") || "").toString().trim();
    const service = (data.get("service") || "").toString().trim();
    const comment = (data.get("comment") || "").toString().trim();

    const subject = encodeURIComponent(`Заявка: ${service}`);
    const body = encodeURIComponent(
`Имя: ${name}
Контакт: ${contact}
Услуга: ${service}

Комментарий:
${comment}`
    );

    // Замените email на свой
    window.location.href = `mailto:hello@yourstudio.ru?subject=${subject}&body=${body}`;
  });
}
