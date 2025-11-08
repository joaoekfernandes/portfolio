const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

const observer = new IntersectionObserver(
  (entries) => {
    // pega todas as sections visíveis
    let visible = entries.filter((entry) => entry.isIntersecting);

    if (visible.length > 0) {
      // escolhe a section mais visível
      let mostVisible = visible.reduce((max, entry) => (entry.intersectionRatio > max.intersectionRatio ? entry : max));

      // reseta todos os links
      navLinks.forEach((link) =>
        link.classList.remove(
          "text-cyan-400",
          "relative",
          "after:content-['']",
          "after:absolute",
          "after:-bottom-2",
          "after:left-0",
          "after:w-full",
          "after:h-0.5",
          "after:bg-gradient-to-r",
          "after:from-cyan-400",
          "after:to-violet-400"
        )
      );

      // aplica destaque no link ativo
      const activeLink = document.querySelector(`.nav-link[href="#${mostVisible.target.id}"]`);
      if (activeLink) {
        activeLink.classList.add(
          "text-cyan-400",
          "relative",
          "after:content-['']",
          "after:absolute",
          "after:-bottom-2",
          "after:left-0",
          "after:w-full",
          "after:h-0.5",
          "after:bg-gradient-to-r",
          "after:from-cyan-400",
          "after:to-violet-400"
        );
      }
    }
  },
  { threshold: [0.25, 0.5, 0.75] } // ativa quando 25–75% da section aparece
);

// observar todas as sections
sections.forEach((section) => observer.observe(section));

// Resetar sempre para "Home" no reload
window.addEventListener("load", () => {
  if (window.location.hash) {
    window.history.replaceState(null, null, window.location.pathname);
    window.scrollTo(0, 0);
  }
});
