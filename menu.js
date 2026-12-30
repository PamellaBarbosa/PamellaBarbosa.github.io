(() => {
  const header = document.querySelector(".header");
  const nav = header && header.querySelector("nav");
  if (!nav) return;

  const style = document.createElement("style");
  style.textContent = `
    .menu-toggle { display: none; }
    @media (max-width: 1000px) {
      header.header { position: relative; }
      header.header .menu-toggle {
        display: flex; flex-direction: column; justify-content: center; align-items: center;
        gap: 5px; width: 44px; height: 44px; padding: 0; background: none; border: 0; cursor: pointer;
      }
      .menu-toggle span { width: 24px; height: 2px; background: #f2f2ef; transition: transform .2s, opacity .2s; }
      .menu-toggle[aria-expanded="true"] span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
      .menu-toggle[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
      .menu-toggle[aria-expanded="true"] span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
      header.header nav {
        display: none; position: absolute; top: 100%; left: 0; right: 0; z-index: 20;
        flex-direction: column; gap: 0; padding: 8px 20px; font-size: 16px;
        background: #292a27; border: 1px solid #474943; border-radius: 0 0 18px 18px;
      }
      header.header nav.open { display: flex; }
      header.header nav a { padding: 12px 0; }
    }
  `;
  document.head.appendChild(style);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "menu-toggle";
  button.innerHTML = "<span></span><span></span><span></span>";
  header.insertBefore(button, nav);

  const set = (open) => {
    nav.classList.toggle("open", open);
    button.setAttribute("aria-expanded", open);
    button.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  };
  set(false);

  button.addEventListener("click", () => set(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
})();
