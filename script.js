function rolarParaTeses() {
  const secaoTeses = document.getElementById("teses");
  secaoTeses.scrollIntoView({ behavior: "smooth", block: "start" });
}

const opcoesObservador = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.style.animationPlayState = "running";
    }
  });
}, opcoesObservador);

document.addEventListener("DOMContentLoaded", () => {
  const teses = document.querySelectorAll(".tese");
  teses.forEach((tese, indice) => {
    tese.style.animationDelay = `${indice * 0.02}s`;
    observador.observe(tese);
  });

  window.addEventListener("scroll", () => {
    const rolagem = window.pageYOffset;
    const ornamentos = document.querySelectorAll(
      ".ornamento-topo, .ornamento-base"
    );
    ornamentos.forEach((ornamento) => {
      ornamento.style.transform = `translateY(${rolagem * 0.3}px)`;
    });
  });
});
