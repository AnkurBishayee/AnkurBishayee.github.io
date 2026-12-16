(() => {
  const panels = [...document.querySelectorAll(".panel")];
  const links = [...document.querySelectorAll(".nav-link")];
  const nav = document.querySelector(".primary-nav");
  const toggle = document.querySelector(".menu-toggle");

  function activate(id, updateHistory = true) {
    const targetId = panels.some(panel => panel.id === id) ? id : "home";
    panels.forEach(panel => {
      const active = panel.id === targetId;
      panel.hidden = !active;
      if (active) panel.setAttribute("tabindex", "-1");
    });
    links.forEach(link => {
      const active = link.getAttribute("href") === `#${targetId}`;
      link.classList.toggle("active", active);
      link.setAttribute("aria-selected", String(active));
      link.setAttribute("tabindex", active ? "0" : "-1");
    });
    if (updateHistory && location.hash !== `#${targetId}`) {
      history.pushState(null, "", `#${targetId}`);
    }
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  links.forEach(link => link.addEventListener("click", event => {
    event.preventDefault();
    activate(link.getAttribute("href").slice(1));
  }));

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  window.addEventListener("popstate", () => activate(location.hash.slice(1), false));
  window.addEventListener("hashchange", () => activate(location.hash.slice(1), false));
  document.getElementById("year").textContent = new Date().getFullYear();
  activate(location.hash.slice(1) || "home", false);
})();