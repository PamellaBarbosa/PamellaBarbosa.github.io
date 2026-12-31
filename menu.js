(() => {
  const header = document.querySelector(".header");
  const nav = header && header.querySelector("nav");
  if (!nav) return;

  const style = document.createElement("style");
  style.textContent = `
    body { padding-top: 69px; }
    [id] { scroll-margin-top: 69px; }
    header.header {
      position: fixed; top: 0; left: 0; right: 0; width: auto; margin: 0; z-index: 30;
      padding: 12px max(20px, calc((100% - 1240px) / 2)); background: var(--bg);
    }
    header.header .menu-toggle {
      display: grid; place-content: center; gap: 4px; width: 36px; height: 36px; padding: 0;
      background: none; border: 1px solid var(--line); border-radius: 50%; cursor: pointer;
    }
    .menu-toggle span { display: block; width: 15px; height: 2px; background: var(--text); transition: transform .2s, opacity .2s; }
    .menu-toggle[aria-expanded="true"] span:nth-child(1) { transform: translateY(6px) rotate(45deg); }
    .menu-toggle[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
    .menu-toggle[aria-expanded="true"] span:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }
    header.header nav {
      display: none; position: absolute; top: 100%; right: max(20px, calc((100% - 1240px) / 2));
      min-width: 240px; flex-direction: column; gap: 0; padding: 8px 24px; font-size: 16px;
      background: var(--black); border: 1px solid var(--line); border-radius: 18px;
    }
    header.header nav.open { display: flex; }
    header.header nav a { padding: 12px 0; }
    footer.site-foot {
      width: auto; margin: 0; padding: 32px max(20px, calc((100% - 1240px) / 2));
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px 40px;
      background: var(--black); border-top: 1px solid var(--line); color: var(--muted); font-size: 14px;
    }
    .site-foot p { margin: 0; line-height: 1.8; }
    .site-foot strong { color: var(--text); }
    .site-foot .logo { font-size: 28px; }
    .site-foot .links { display: flex; gap: 24px; }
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

  /* Rodapé igual ao do site de serviços, em todas as páginas com o menu */
  const footer = document.querySelector("footer");
  if (footer) {
    footer.className = "site-foot";
    footer.innerHTML = `
      <a class="logo" href="index.html">PB<span>.</span></a>
      <p><strong>Pâmella Barbosa</strong><br>Dados &amp; Digital</p>
      <p>Fortaleza/CE</p>
      <p class="links"><a href="index.html#contato">Contato</a><a href="https://pamellabarbosa.github.io/dados-digital/">Serviços</a></p>`;
  }
})();
