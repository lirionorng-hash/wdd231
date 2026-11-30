import { carregarAulas, renderCards } from "./comum.js";
const target = document.querySelector("#destaques");
if (target) {
  let destaques = [];
  function desenhar(focoId) {
    renderCards(target, destaques, desenhar, focoId);
  }
  carregarAulas()
    .then((aulas) => {
      destaques = aulas.filter((aula) => aula.nivel === "Iniciante").slice(0, 3);
      desenhar();
    })
    .catch((erro) => {
      target.textContent = erro.message;
    });
}
